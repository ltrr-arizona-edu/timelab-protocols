// Publishes one protocol version to Zenodo as its own record (each protocol has its own
// concept DOI; each version its own version DOI).
//
//   ZENODO_TOKEN=... node build/zenodo.js <slug> <version> [--sandbox] [--draft]
//
//   --sandbox  use sandbox.zenodo.org (test DOIs) and the "sandbox" record id
//   --draft    upload everything but don't publish (inspect the draft on Zenodo first)
//
// The first release of a protocol creates a new Zenodo record; later releases add a new
// version to it. The latest record id is kept in protocols/<slug>/zenodo.json. The
// release workflow commits zenodo.json back to the repository.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { loadProtocol, buildFiles, CONTACT } = require('./build');

const ROOT = path.join(__dirname, '..');
const AFFILIATION = 'Laboratory of Tree-Ring Research, University of Arizona';
const LICENSE = process.env.ZENODO_LICENSE || 'cc-by-4.0';
const REPO_URL = process.env.REPO_URL || 'https://github.com/ltrr-arizona-edu/timelab-protocols';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function isoDate(text) {
  const m = /^(\d{1,2}) (\w+) (\d{4})$/.exec(text.trim());
  const month = m ? MONTHS.indexOf(m[2]) + 1 : 0;
  if (!month) throw new Error(`Can't read the protocol date "${text}" (expected e.g. "16 February 2026")`);
  return `${m[3]}-${String(month).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

// The protocol text uses **bold**, *italic*, ^sup^ and ~sub~; Zenodo descriptions take HTML
const html = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/\^([^^]+)\^/g, '<sup>$1</sup>').replace(/~([^~]+)~/g, '<sub>$1</sub>');
const plain = (t) => t.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/\^([^^]+)\^/g, '$1').replace(/~([^~]+)~/g, '$1');

function metadata(c, tag) {
  const summary = c.sections.find((s) => s.heading === 'Summary');
  const summaryText = summary ? summary.blocks.filter((b) => b.p).map((b) => `<p>${html(b.p)}</p>`).join('') : '';
  const changes = c.history[c.history.length - 1];
  return {
    title: `TIME Lab Protocol: ${plain(c.title)}`,
    upload_type: 'publication',
    publication_type: 'technicalnote',
    publication_date: isoDate(c.date),
    version: c.version,
    description: summaryText
      + `<p>${html(c.subtitle)}. Applies to: ${html(c.appliesTo)}.</p>`
      + `<p><strong>Version ${c.version}:</strong> ${html(changes[2])}</p>`
      + `<p>TIME Lab, Laboratory of Tree-Ring Research, University of Arizona. Comments and questions: <a href="mailto:${CONTACT}">${CONTACT}</a></p>`,
    creators: c.authors.map((a) => ({ name: a.name, affiliation: a.affiliation || AFFILIATION, ...(a.orcid ? { orcid: a.orcid } : {}) })),
    keywords: ['radiocarbon', '14C', 'sample pretreatment', 'laboratory protocol', 'TIME Lab', c.protocol],
    license: LICENSE,
    access_right: 'open',
    related_identifiers: [{ relation: 'isSupplementTo', identifier: `${REPO_URL}/tree/${tag}`, resource_type: 'other' }],
    ...(c.basedOn ? { notes: `Based on ${plain(c.basedOn)}.` } : {}),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (f) => { const i = args.indexOf(f); if (i >= 0) { args.splice(i, 1); return true; } return false; };
  const sandbox = flag('--sandbox');
  const draftOnly = flag('--draft');
  const [slug, version] = args;
  if (!slug || !version) throw new Error('Usage: node build/zenodo.js <slug> <version> [--sandbox] [--draft]');
  const token = process.env.ZENODO_TOKEN;
  if (!token) throw new Error('Set ZENODO_TOKEN (a Zenodo personal access token with deposit:write and deposit:actions)');

  const c = loadProtocol(slug);
  if (c.version !== version) throw new Error(`protocols/${slug}/protocol.js is version ${c.version}, but the release is for ${version}`);
  const tag = `${slug}-v${version}`;

  const base = sandbox ? 'https://sandbox.zenodo.org/api' : 'https://zenodo.org/api';
  const api = async (method, url, body, raw) => {
    const res = await fetch(url.startsWith('http') ? url : base + url, {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(raw ? { 'Content-Type': 'application/octet-stream' } : body ? { 'Content-Type': 'application/json' } : {}) },
      body: raw ? body : body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${url}: ${res.status} ${text}`);
    return text ? JSON.parse(text) : null;
  };

  const idFile = path.join(ROOT, 'protocols', slug, 'zenodo.json');
  const ids = fs.existsSync(idFile) ? JSON.parse(fs.readFileSync(idFile, 'utf8')) : {};
  const which = sandbox ? 'sandbox' : 'production';

  // 1. A draft with a reserved DOI: a new record, or a new version of the existing one
  let draft;
  if (ids[which]) {
    const prev = await api('POST', `/deposit/depositions/${ids[which]}/actions/newversion`);
    draft = await api('GET', prev.links.latest_draft);
    for (const f of draft.files || []) await api('DELETE', `/deposit/depositions/${draft.id}/files/${f.id}`);
    console.log(`New version draft ${draft.id} of record ${ids[which]}`);
  } else {
    draft = await api('POST', '/deposit/depositions', { metadata: { prereserve_doi: true } });
    console.log(`New record draft ${draft.id}`);
  }
  let doi = draft.metadata && draft.metadata.prereserve_doi && draft.metadata.prereserve_doi.doi;
  if (!doi) {
    draft = await api('PUT', `/deposit/depositions/${draft.id}`, { metadata: { ...metadata(c, tag), prereserve_doi: true } });
    doi = draft.metadata.prereserve_doi.doi;
  }
  console.log(`Reserved DOI ${doi}`);

  // 2. Build with the DOI printed in the title block, and upload
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'protocol-'));
  // Only the PDF is published; the Word file is just the build's intermediate
  const { files: built } = await buildFiles(slug, outDir, doi);
  const files = built.filter((f) => f.endsWith('.pdf'));
  if (files.length === 0) throw new Error('No PDF was built (is LibreOffice installed?)');
  built.filter((f) => !files.includes(f)).forEach((f) => fs.unlinkSync(f));
  for (const f of files) {
    await api('PUT', `${draft.links.bucket}/${encodeURIComponent(path.basename(f))}`, fs.readFileSync(f), true);
    console.log(`Uploaded ${path.basename(f)}`);
  }

  // 3. Metadata, then publish
  await api('PUT', `/deposit/depositions/${draft.id}`, { metadata: { ...metadata(c, tag), prereserve_doi: true } });
  if (draftOnly) {
    console.log(`Draft left unpublished: ${draft.links.html}`);
    return;
  }
  const published = await api('POST', `/deposit/depositions/${draft.id}/actions/publish`);
  console.log(`Published ${published.doi_url || 'https://doi.org/' + published.doi}`);
  console.log(`Concept DOI (all versions): ${published.conceptdoi ? 'https://doi.org/' + published.conceptdoi : '(not reported)'}`);

  // New versions are made from the latest one, so always record the newest record id
  ids[which] = published.id;
  if (published.conceptrecid) ids[which + '_concept'] = published.conceptrecid;
  fs.writeFileSync(idFile, JSON.stringify(ids, null, 2) + '\n');
  console.log(`Updated protocols/${slug}/zenodo.json`);
  // For the GitHub release notes
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `doi=${published.doi}\nconceptdoi=${published.conceptdoi || ''}\nfiles_dir=${outDir}\n`);
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
