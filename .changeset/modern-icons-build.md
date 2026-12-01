---
'@kubed/icons': minor
---

Rebuild the icon generator on svgo 4 without Babel. Icons now ship as tree-shakable
ES modules (`dist/esm`) next to CommonJS, with an `exports` map; importing a few icons
no longer bundles the whole set, and the undeclared `@babel/runtime` dependency is gone.
Components take `ref` as a regular React 19 prop and expose `displayName`; `Icon` and
`IconProps` types are exported. `icons.json` now lists every icon (fill icons and
`source/operation` were missing), `<clipPath>` ids are prefixed per icon so they no
longer collide on a page, and secondary colors written in lowercase now follow the theme.
