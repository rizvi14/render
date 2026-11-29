# mo-rizvi — personal site

Single-page profile for Mohammed Ali Rizvi, principal analytics engineer.
Deployed as a [Render Static Site](https://render.com/docs/static-sites) from
this repo.

No build step and no dependencies beyond Google Fonts: plain HTML, CSS and two
small ES modules. The whole page fits one laptop screen; each role opens a
right-hand panel with bullets, a flow strip of the real systems involved, and
the stack.

## Files

```
index.html                     page shell: header, headline, lede, tools strip, the <dialog> panel
styles.css                     tokens (light, dark via prefers-color-scheme), layout, panel, flow strips
roles.js                       every role's copy: bullets, flows, stack, "next" — edit this
main.js                        renders the role rows and the panel; hash routing
logos/                         company + UT marks (Wikimedia Commons; Nova Credit and Evernest from their own sites)
Mohammed-Ali-Rizvi-Resume.pdf  exported from resume-adjuster/default/regular (no street address)
render.yaml                    Render Blueprint (static, publish dir ".", no build)
```

## Editing a role

Everything about a role lives in `roles.js`. `flows` are strips of stages read
left to right; each node is `{ name, note? }`, where `name` is a real system or
step and `note` says what it held or did. Keep them factual: no invented table
names. Roles with `earlier: true` appear in the "Earlier" line instead of as a
row; `logos` at the bottom of the file sets the logo wall order and sizes. Deep links: `/#nova-credit`, `/#oracle`, `/#evernest`, `/#stripe`,
`/#goodrx`, `/#ibm`, `/#expedia`, `/#facebook`.

## Run locally

```bash
python -m http.server 8080
# http://localhost:8080
```

Any static server works; the page must be served over http(s) (not `file://`)
because `main.js` imports `roles.js` as an ES module.

## Deploy on Render

Either apply the Blueprint (`render.yaml`) or, in the dashboard:

New → Static Site → connect `rizvi14/render` → branch `main` →
build command *(empty)* → publish directory `.`

Auto-deploy on push to `main` is on by default.
