// Builds TIME Lab protocol documents (Word, and PDF if LibreOffice is installed) from
// protocols/<slug>/protocol.js.
//
//   node build/build.js                 build every protocol into dist/
//   node build/build.js babab-wood-cellulose [--doi 10.5281/zenodo.123] [--out dist]
const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType,
  ShadingType, BorderStyle, AlignmentType, LevelFormat, Header, Footer, PageNumber,
  PositionalTab, PositionalTabAlignment, PositionalTabRelativeTo, PositionalTabLeader,
  HeadingLevel, TableLayoutType, VerticalAlign, TabStopType,
} = require('docx');

const ROOT = path.join(__dirname, '..');
const PHOTOS = path.join(ROOT, 'assets', 'photos');
const LOGO = path.join(ROOT, 'assets', 'timelab-logo.png');
const NAVY = '0C234B';
const GREY = '5B6770';
const FONT = 'Arial';
const CONTENT_W = 9360; // 6.5in in DXA (Letter, 1in margins)

// ---- inline markup: **bold** *italic* ^sup^ ~sub~ -------------------------------------
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\^[^^]+\^|~[^~]+~)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(...runs(t.slice(2, -2), { ...base, bold: true }));
    else if (t.startsWith('*')) out.push(...runs(t.slice(1, -1), { ...base, italics: true }));
    else if (t.startsWith('^')) out.push(new TextRun({ text: t.slice(1, -1), ...base, superScript: true }));
    else out.push(new TextRun({ text: t.slice(1, -1), ...base, subScript: true }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}

const thin = { style: BorderStyle.SINGLE, size: 4, color: 'BFC5CC' };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const allBorders = (b) => ({ top: b, bottom: b, left: b, right: b, insideHorizontal: b, insideVertical: b });

function cell(text, width, opts = {}) {
  const paras = (Array.isArray(text) ? text : [text]).map((t) => new Paragraph({
    spacing: { before: 40, after: 40 }, keepNext: !!opts.keepNext,
    children: runs(t, opts.bold ? { bold: true } : {}),
  }));
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: opts.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: opts.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 120, right: 120 },
    verticalAlign: opts.vcenter ? VerticalAlign.CENTER : undefined,
    children: paras,
  });
}

function table(head, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const trs = [];
  const together = rows.length <= 12;
  if (head) trs.push(new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, widths[i], { bold: true, fill: 'E3E8EE', keepNext: true })) }));
  rows.forEach((r, ri) => trs.push(new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], { keepNext: together && ri < rows.length - 1 })) })));
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, borders: allBorders(thin), rows: trs });
}

// A shaded box with a coloured bar on the left, for warnings and notes
function callout(kind, text) {
  const colour = kind === 'warn' ? 'B42318' : NAVY;
  const fill = kind === 'warn' ? 'FDECEA' : 'EEF2F7';
  const label = kind === 'warn' ? 'Caution: ' : 'Note: ';
  const paras = (Array.isArray(text) ? text : [text]).map((t, i) => new Paragraph({
    spacing: { before: 40, after: 40 },
    children: [...(i === 0 ? [new TextRun({ text: label, bold: true, color: colour })] : []), ...runs(t)],
  }));
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W],
    borders: { top: none, bottom: none, right: none, insideHorizontal: none, insideVertical: none, left: { style: BorderStyle.SINGLE, size: 24, color: colour } },
    rows: [new TableRow({ cantSplit: true, children: [new TableCell({
      width: { size: CONTENT_W, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, color: 'auto', fill },
      margins: { top: 80, bottom: 80, left: 160, right: 160 },
      children: paras,
    })] })],
  });
}

function imageSize(file) {
  // JPEG/PNG dimensions without extra dependencies
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: 'png', data: b };
  let i = 2;
  while (i < b.length) {
    const marker = b.readUInt16BE(i);
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker)) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7), type: 'jpg', data: b };
    }
    i += 2 + len;
  }
  throw new Error('No size for ' + file);
}

// One row of photos at a common height, scaled down to fit the line
function photoRow(files, heightIn, caption) {
  const imgs = files.map((f) => imageSize(path.join(PHOTOS, f)));
  const gap = 0.08;
  let h = heightIn;
  const widthAt = (hh) => imgs.reduce((s, im) => s + hh * im.w / im.h, 0) + gap * (imgs.length - 1);
  if (widthAt(h) > 6.4) h = h * (6.4 - gap * (imgs.length - 1)) / (widthAt(h) - gap * (imgs.length - 1));
  const children = [];
  imgs.forEach((im, i) => {
    if (i > 0) children.push(new TextRun({ text: ' ' }));
    children.push(new ImageRun({ type: im.type, data: im.data, transformation: { width: Math.round(h * 96 * im.w / im.h), height: Math.round(h * 96) },
      altText: { title: caption, description: caption, name: files[i] } }));
  });
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 40 }, keepNext: true, children }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 }, children: runs(caption, { italics: true, size: 18, color: GREY }) }),
  ];
}

// ---- numbered steps: each list restarts at 1 -----------------------------------------
let listInstance = 0;
function steps(items) {
  const inst = ++listInstance;
  const out = [];
  const walk = (list, level) => list.forEach((it) => {
    const t = typeof it === 'string' ? it : it.t;
    out.push(new Paragraph({ numbering: { reference: 'steps', level, instance: inst }, keepNext: typeof it !== 'string' && !!it.sub, spacing: { before: level === 0 ? 80 : 30, after: 30 }, children: runs(t) }));
    if (typeof it !== 'string' && it.sub) walk(it.sub, level + 1);
    if (it.warn) out.push(indentedCallout('warn', it.warn, level));
    if (it.note) out.push(indentedCallout('note', it.note, level));
  });
  walk(items, 0);
  return out;
}
function indentedCallout(kind, text, level) {
  // Callouts inside a list sit under the step text
  const c = callout(kind, text);
  return c;
}

function bullets(items) {
  return items.map((t) => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, spacing: { before: 30, after: 30 }, children: runs(t) }));
}

const para = (t, opts = {}) => new Paragraph({ spacing: { before: 60, after: 100 }, ...opts, children: runs(t) });
const h1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: runs(t) });
const h2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(t) });
const h3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: runs(t) });
const spacer = () => new Paragraph({ spacing: { before: 0, after: 80 }, children: [] });

function block(b) {
  if (b.p) return [para(b.p)];
  if (b.h2) return [h2(b.h2)];
  if (b.h3) return [h3(b.h3)];
  if (b.purpose) return [new Paragraph({ spacing: { before: 0, after: 80 }, children: runs(b.purpose, { italics: true, color: GREY }) })];
  if (b.bullets) return bullets(b.bullets);
  if (b.steps) return steps(b.steps);
  if (b.table) return [table(b.table.head, b.table.rows, b.table.widths), spacer()];
  if (b.photos) return photoRow(b.photos, b.height || 1.4, b.caption);
  if (b.warn) return [callout('warn', b.warn), spacer()];
  if (b.note) return [callout('note', b.note), spacer()];
  throw new Error('Unknown block ' + JSON.stringify(b));
}

function build(c, doi) {
  listInstance = 0;
  const logo = imageSize(LOGO);
  const logoW = 1.7;
  const header = new Header({ children: [new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 4 } },
    children: [
      new ImageRun({ type: 'png', data: logo.data, transformation: { width: Math.round(logoW * 96), height: Math.round(logoW * 96 * logo.h / logo.w) },
        altText: { title: 'TIME Lab logo', description: 'TIME Lab logo', name: 'logo' } }),
      new TextRun({ text: '\t' }),
      new TextRun({ text: 'Laboratory of Tree-Ring Research · University of Arizona', size: 16, color: GREY }),
    ],
  })] });

  const footer = new Footer({ children: [new Paragraph({
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    border: { top: { style: BorderStyle.SINGLE, size: 4, color: 'BFC5CC', space: 4 } },
    children: [
      new TextRun({ text: `${c.shortTitle} · Version ${c.version} · ${c.date}`, size: 16, color: GREY }),
      new TextRun({ text: '\t' }),
      new TextRun({ children: ['Page ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES], size: 16, color: GREY }),
    ],
  })] });

  const meta = [['Protocol', c.protocol], ['Version', `${c.version} (${c.date})`], ['Authors', authorList(c.authors)]];
  if (doi) meta.push(['DOI', `https://doi.org/${doi}`]);
  if (c.basedOn) meta.push(['Based on', c.basedOn]);
  meta.push(['Applies to', c.appliesTo]);
  meta.push(['Contact', `${CONTACT} (comments and questions)`]);

  const body = [
    new Paragraph({ heading: HeadingLevel.TITLE, children: runs(c.title) }),
    new Paragraph({ spacing: { before: 0, after: 200 }, children: runs(c.subtitle, { italics: true, color: GREY, size: 24 }) }),
    new Table({
      width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [1800, CONTENT_W - 1800], borders: allBorders(thin),
      rows: meta.map(([k, v]) => new TableRow({ children: [cell(k, 1800, { bold: true, fill: 'E3E8EE' }), cell(v, CONTENT_W - 1800)] })),
    }),
    spacer(),
  ];
  c.sections.forEach((s) => {
    body.push(h1(s.heading));
    s.blocks.forEach((b) => body.push(...block(b)));
  });
  body.push(h1('Revision history'));
  body.push(table(['Version', 'Date', 'Changes'], c.history, [1300, 1900, CONTENT_W - 3200]));

  const doc = new Document({
    creator: 'TIME Lab', title: c.title, description: c.subtitle,
    styles: {
      default: { document: { run: { font: FONT, size: 21 } } },
      paragraphStyles: [
        { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 36, bold: true, color: NAVY }, paragraph: { spacing: { before: 120, after: 60 }, keepNext: true } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 26, bold: true, color: NAVY },
          paragraph: { spacing: { before: 300, after: 100 }, keepNext: true, outlineLevel: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'BFC5CC', space: 2 } } } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 23, bold: true, color: NAVY }, paragraph: { spacing: { before: 220, after: 60 }, keepNext: true, outlineLevel: 1 } },
        { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 21, bold: true, color: '1F2A37' }, paragraph: { spacing: { before: 160, after: 40 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering: { config: [
      { reference: 'steps', levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 400 } } } },
        { level: 1, format: LevelFormat.LOWER_LETTER, text: '%2.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 800, hanging: 400 } } } },
        { level: 2, format: LevelFormat.LOWER_ROMAN, text: '%3.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1200, hanging: 400 } } } },
      ] },
      { reference: 'bullets', levels: [
        { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } },
      ] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1200, left: 1440, right: 1440, header: 500, footer: 500 } } },
      headers: { default: header }, footers: { default: footer },
      children: body,
    }],
  });
  return Packer.toBuffer(doc);
}

// "Vanover, Gabriella" -> "Gabriella Vanover"
function authorList(authors) {
  return authors.map((a) => {
    const [last, first] = a.name.split(',').map((x) => x.trim());
    return first ? `${first} ${last}` : last;
  }).join(', ');
}

// Where comments and questions about any protocol go (no personal addresses in the documents)
const CONTACT = 'ltrr-time-lab@arizona.edu';

function loadProtocol(slug) {
  const file = path.join(ROOT, 'protocols', slug, 'protocol.js');
  if (!fs.existsSync(file)) throw new Error(`No protocol called ${slug} (expected ${file})`);
  delete require.cache[require.resolve(file)];
  const c = require(file);
  if (c.slug !== slug) throw new Error(`${file} has slug ${c.slug}, expected ${slug}`);
  return c;
}

function allSlugs() {
  return fs.readdirSync(path.join(ROOT, 'protocols')).filter((d) => fs.existsSync(path.join(ROOT, 'protocols', d, 'protocol.js'))).sort();
}

// e.g. "TIME Lab Protocol - babab-wood-cellulose - v2.0"
const baseName = (c) => `TIME Lab Protocol - ${c.slug} - v${c.version}`;

async function buildFiles(slug, outDir, doi) {
  const c = loadProtocol(slug);
  fs.mkdirSync(outDir, { recursive: true });
  const docx = path.join(outDir, baseName(c) + '.docx');
  fs.writeFileSync(docx, await build(c, doi));
  const files = [docx];
  const soffice = ['soffice', 'libreoffice'].find((cmd) => spawnSync(cmd, ['--version']).status === 0);
  if (soffice) {
    const r = spawnSync(soffice, ['--headless', '--convert-to', 'pdf', '--outdir', outDir, docx], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('PDF conversion failed for ' + docx);
    files.push(docx.replace(/\.docx$/, '.pdf'));
  } else {
    console.warn('LibreOffice not found: built the Word file only');
  }
  return { protocol: c, files };
}

module.exports = { loadProtocol, allSlugs, buildFiles, authorList, baseName, CONTACT };

if (require.main === module) {
  (async () => {
    const args = process.argv.slice(2);
    const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : null; };
    const outDir = path.resolve(opt('--out') || path.join(ROOT, 'dist'));
    const doi = opt('--doi');
    const slugs = args.length ? args : allSlugs();
    for (const slug of slugs) {
      const { files } = await buildFiles(slug, outDir, doi);
      files.forEach((f) => console.log('built', path.relative(process.cwd(), f)));
    }
  })().catch((e) => { console.error(e.message); process.exit(1); });
}
