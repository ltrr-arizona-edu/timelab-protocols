# TIME Lab protocols

Laboratory protocols of the TIME Lab (Laboratory of Tree-Ring Research, University of
Arizona), with every released version archived on Zenodo under its own DOI so reports can
cite exactly the method used.

Comments and questions: [ltrr-time-lab@arizona.edu](mailto:ltrr-time-lab@arizona.edu)

| Protocol | Folder |
|---|---|
| Acid–Base–Acid (ABA) pretreatment of charcoal and textiles | [`protocols/aba-charcoal-textiles`](protocols/aba-charcoal-textiles/protocol.js) |
| Cellulose extraction from wood (BABAB) | [`protocols/babab-wood-cellulose`](protocols/babab-wood-cellulose/protocol.js) |
| Collagen extraction from bone (manual method) | [`protocols/collagen-bone-manual`](protocols/collagen-bone-manual/protocol.js) |
| Collagen extraction from bone (automated bone line) | [`protocols/collagen-bone-line`](protocols/collagen-bone-line/protocol.js) |

## Citing a protocol

Each protocol has two kinds of DOI, both shown on its Zenodo page and in its GitHub release:

- a **version DOI** for one exact version. Use this in reports, so the citation still points
  to the method that was used after the protocol is revised;
- a **concept DOI** that always resolves to the latest version.

Each version is published as a PDF, which prints its own version DOI in the title block.

## How it's organised

- `protocols/<name>/protocol.js` holds one protocol's text and metadata (title, version,
  date, authors, revision history). Text can use `**bold**`, `*italic*`, `^superscript^`
  (e.g. `^14^C`) and `~subscript~` (e.g. `H~2~O`).
- `protocols/<name>/zenodo.json` holds the protocol's Zenodo record id. The release
  workflow writes it; don't edit it.
- `assets/` holds the TIME Lab logo and the photos the protocols share.
- `build/build.js` makes the Word file and PDF in the standard TIME Lab layout.
- `build/zenodo.js` publishes a version to Zenodo (run by the release workflow).

## Changing a protocol

1. Edit `protocols/<name>/protocol.js` on a branch and open a pull request. The **Build
   protocols** check attaches the Word files and PDFs to the run so reviewers can read them.
2. Raise `version` and set `date`:
   - **major** (2.0 → 3.0) when the method changes: reagents, concentrations, times,
     temperatures or steps;
   - **minor** (2.0 → 2.1) for wording, layout or corrections that don't change the method.
3. Add a row to `history` describing what changed.
4. Once the change is approved and merged, release it (below).

To build locally: `npm ci`, then `npm run build` (all protocols) or
`npm run build -- babab-wood-cellulose`. Files go to `dist/`. The PDF needs LibreOffice.

## Releasing a version

Tag the merged commit with the protocol's folder name and version, and push the tag:

```sh
git tag -a babab-wood-cellulose-v2.1 -m "BABAB 2.1"
git push origin babab-wood-cellulose-v2.1
```

The **Release protocol** workflow then reserves a DOI on Zenodo, builds the files with that
DOI printed in the PDF, publishes the PDF as a new version of the protocol's Zenodo record,
makes a GitHub release with the same PDF and DOIs, and records the Zenodo id in `zenodo.json`.

A version can't be changed once it's published on Zenodo: fix mistakes with a new version.

## One-off setup

1. Create a Zenodo personal access token (scopes `deposit:write` and `deposit:actions`) on
   [zenodo.org](https://zenodo.org/account/settings/applications/) and on the
   [sandbox](https://sandbox.zenodo.org/account/settings/applications/), using the lab's
   shared account.
2. Add them as repository secrets `ZENODO_TOKEN` and `ZENODO_SANDBOX_TOKEN`.
3. To test, set the repository variable `ZENODO_SANDBOX` to `true`, or run **Release
   protocol** by hand from the Actions tab with "sandbox" and "draft" ticked. Sandbox DOIs
   aren't real. Remove the variable for real releases.

## Licence

The protocols are licensed under [Creative Commons Attribution 4.0 International
(CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/): they may be shared and adapted
with credit to the TIME Lab. See [LICENSE](LICENSE).
