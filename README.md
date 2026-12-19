# thanh.sh

Personal site — a single page styled like a block explorer. On load, each role
"lands" as a pending transaction and confirms half a second later, oldest to
newest; the current role stays pending.

- Content: `src/data.js` (profile, links, experience — newest first)
- Components: `src/components/` (Header, Profile, Transactions, Footer)
- Styles: `src/styles.css` (Night theme tokens at the top)

```sh
npm install
npm run dev     # local dev server
npm run build   # production build to dist/
npm run lint
```

Deployed on Vercel; `vercel.json` rewrites every path to `index.html`.
