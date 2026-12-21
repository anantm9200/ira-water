# Ira Water V9 — Exact HTML Reproduction

This deployment preserves the user-provided `Ira-Water-Homepage-V9.html` exactly, including its embedded D-DIN fonts, image assets, layout, styling, text, and JavaScript.

The original file is 8,873,185 bytes (SHA-256 `00b3a4a62c72cc7ea7bc456d890a4fddf417df971bcdb8d8bf58f2c264a83a4c`).

The original HTML is stored in `site-v9/parts/00.txt` through `22.txt` in sequential UTF-8 segments because of the connected repository API's per-call upload size. At build time, `site-v9/build.cjs` joins the chunks **without modification** and verifies the SHA-256 checksum before writing `dist/index.html`. The deployed HTML is thus byte-for-byte identical to the uploaded document.

To edit the published design: assemble the chunks, make the intended modifications to the HTML, then update the segmented source and its expected SHA-256. Any accidental corruption blocks deployment.

Previously published homepage snapshot: `backup/pre-v9-20261221`.

The V9 source is a homepage prototype; its form submission is a local visual acknowledgement, not a connected lead-delivery backend.
