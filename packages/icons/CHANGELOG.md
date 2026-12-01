# @kubed/icons

## 1.0.0-alpha.5

### Minor Changes

- [#472](https://github.com/kubesphere/kube-design/pull/472) [`f0fa540`](https://github.com/kubesphere/kube-design/commit/f0fa5402571f9761bace37f189c3d45a97c13f6b) Thanks [@yazhouio](https://github.com/yazhouio)! - Rebuild the icon generator on svgo 4 without Babel. Icons now ship as tree-shakable
  ES modules (`dist/esm`) next to CommonJS, with an `exports` map; importing a few icons
  no longer bundles the whole set, and the undeclared `@babel/runtime` dependency is gone.
  Components take `ref` as a regular React 19 prop and expose `displayName`; `Icon` and
  `IconProps` types are exported. `icons.json` now lists every icon (fill icons and
  `source/operation` were missing), `<clipPath>` ids are prefixed per icon so they no
  longer collide on a page, and secondary colors written in lowercase now follow the theme.

## 0.3.0-alpha.4

## 0.3.0-alpha.3

## 0.3.0-alpha.2

### Patch Changes

- [#451](https://github.com/kubesphere/kube-design/pull/451) [`4e333ed`](https://github.com/kubesphere/kube-design/commit/4e333edf148f3ad68cd608cb651f0360a23da4c7) Thanks [@donniean](https://github.com/donniean)! - Build React 19 packages with the automatic JSX runtime. Preserve Tooltip and
  Popover trigger refs and cleanup callbacks, and update motion, chart, and
  virtual-list dependencies for React 19.

  Preserve chart axis width defaults with automatic JSX. Measure virtual log rows
  through DOM refs, remeasure folded and updated content, isolate measurement
  caches, and follow appended rows while respecting manual scrolling.

  Log sections matched by the default `travis_fold` matcher start collapsed in
  both virtual and non-virtual viewers. Expand a section to display its content.

## 0.3.0-alpha.1

### Minor Changes

- Upgrade React, React DOM, and React type definitions to 19.

## 0.2.36

### Patch Changes

- [#396](https://github.com/kubesphere/kube-design/pull/396) [`31dc154`](https://github.com/kubesphere/kube-design/commit/31dc154740c1f3fd5a94095ef3b730fb57170610) Thanks [@donniean](https://github.com/donniean)! - fix: compatible with React 18

## 0.2.35

### Patch Changes

- [#364](https://github.com/kubesphere/kube-design/pull/364) [`a2f9454`](https://github.com/kubesphere/kube-design/commit/a2f94547dd77bbec1140699b5d88e04aa8900f66) Thanks [@Jun1911](https://github.com/Jun1911)! - feat: Add task-setting icon

## 0.2.34

### Patch Changes

- [#361](https://github.com/kubesphere/kube-design/pull/361) [`dfaa86d`](https://github.com/kubesphere/kube-design/commit/dfaa86dc607eb373433974f616656beac4d555f2) Thanks [@Jun1911](https://github.com/Jun1911)! - feat: Add task_duotone icon

## 0.2.33

## 0.2.32

### Patch Changes

- [#336](https://github.com/kubesphere/kube-design/pull/336) [`6086ec4`](https://github.com/kubesphere/kube-design/commit/6086ec465a2c796092ce28c643090198bbeb24c4) Thanks [@yazhouio](https://github.com/yazhouio)! - chore: update dependencies and enhance Select component

## 0.2.31

### Patch Changes

- [#331](https://github.com/kubesphere/kube-design/pull/331) [`425225e`](https://github.com/kubesphere/kube-design/commit/425225e99e395e2e95b772aab1698f52bb597edd) Thanks [@yazhouio](https://github.com/yazhouio)! - fix(FilterInput): synchronize filters state with props and optimize effect dependencies

## 0.2.30

### Patch Changes

- [#329](https://github.com/kubesphere/kube-design/pull/329) [`51d757d`](https://github.com/kubesphere/kube-design/commit/51d757d6d8e8ec39f9037182daa4f87801d1e5b6) Thanks [@donniean](https://github.com/donniean)! - fix(Tabs): adjust active position calculation to account for border width

## 0.2.29

### Patch Changes

- [#324](https://github.com/kubesphere/kube-design/pull/324) [`830ab57`](https://github.com/kubesphere/kube-design/commit/830ab5711cca94a6de37f609d2543638e025bffa) Thanks [@yazhouio](https://github.com/yazhouio)! - feat: add maxContext prop to Table component for dynamic width adjustment

## 0.2.28

### Patch Changes

- [#321](https://github.com/kubesphere/kube-design/pull/321) [`fc5f10b`](https://github.com/kubesphere/kube-design/commit/fc5f10b8060eb90be6b7bfcd49e4cc907fe26c70) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: handle null rendering in BaseDataTable cell

## 0.2.27

### Patch Changes

- [#319](https://github.com/kubesphere/kube-design/pull/319) [`9afc383`](https://github.com/kubesphere/kube-design/commit/9afc383e8dcdee063ff9e1a73775285e5a05475d) Thanks [@yazhouio](https://github.com/yazhouio)! - 1. Fix table fixed style. 2. Table toolbar support disabled status.

## 0.2.26

### Patch Changes

- [#316](https://github.com/kubesphere/kube-design/pull/316) [`18c19ce`](https://github.com/kubesphere/kube-design/commit/18c19ce15be0c0ed57043c5f9274fae5d0461db0) Thanks [@51wangping](https://github.com/51wangping)! - update icons

## 0.2.25

### Patch Changes

- [#314](https://github.com/kubesphere/kube-design/pull/314) [`cdf15ca`](https://github.com/kubesphere/kube-design/commit/cdf15ca97f59181b4b4adb322042a37e7d33f899) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Update sheet overlay component

## 0.2.24

### Patch Changes

- [#310](https://github.com/kubesphere/kube-design/pull/310) [`27a0de0`](https://github.com/kubesphere/kube-design/commit/27a0de0763cd7fb0c9bf51005f35cc41782ba18a) Thanks [@Leioy](https://github.com/Leioy)! - add edge-cluster icon

## 0.2.23

### Patch Changes

- [#307](https://github.com/kubesphere/kube-design/pull/307) [`ef4873c`](https://github.com/kubesphere/kube-design/commit/ef4873c0ec8a21b5200374f73c362350224492c0) Thanks [@yazhouio](https://github.com/yazhouio)! - fi sheet ts type

## 0.2.22

### Patch Changes

- [#303](https://github.com/kubesphere/kube-design/pull/303) [`3083fad`](https://github.com/kubesphere/kube-design/commit/3083fad55c2c61c4b0a168e18d024eac8ed6594c) Thanks [@fuchunlan](https://github.com/fuchunlan)! - feat: add CloneSet icon

## 0.2.21

## 0.2.20

### Patch Changes

- [#294](https://github.com/kubesphere/kube-design/pull/294) [`cb0a386`](https://github.com/kubesphere/kube-design/commit/cb0a386cba79b62a43416c2ca3f18b8e203f9057) Thanks [@yazhouio](https://github.com/yazhouio)! - style: Refactor with-sticky table styles

## 0.2.19

### Patch Changes

- [#292](https://github.com/kubesphere/kube-design/pull/292) [`ccb568f`](https://github.com/kubesphere/kube-design/commit/ccb568f9b936547f49dfbfb62f5dc98495074892) Thanks [@yazhouio](https://github.com/yazhouio)! - style: Update sheet style

## 0.2.18

### Patch Changes

- [#290](https://github.com/kubesphere/kube-design/pull/290) [`c24a3e4`](https://github.com/kubesphere/kube-design/commit/c24a3e4443a52bea8c3a5b2b4096d533702ef5e1) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix bugs

## 0.2.17

### Patch Changes

- [#285](https://github.com/kubesphere/kube-design/pull/285) [`bacf0ca`](https://github.com/kubesphere/kube-design/commit/bacf0ca36782e41605a5581615e4359f2eda0264) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Add enableSorting in getDefaultTableOptions function
  fix: Fix sheet content title
  style: Fix table styles

## 0.2.16

### Patch Changes

- [#283](https://github.com/kubesphere/kube-design/pull/283) [`48aaace`](https://github.com/kubesphere/kube-design/commit/48aaacefe451437b6cc987465daf528555198633) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix table loading style, fix "Warning: validateDOMNesting(...): <div> cannot appear as a child of <table>."

## 0.2.15

### Patch Changes

- [#280](https://github.com/kubesphere/kube-design/pull/280) [`86f905c`](https://github.com/kubesphere/kube-design/commit/86f905c36d698fd1efcedadca0d6401c9ee7b5a5) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix table head list key error

## 0.2.14

### Patch Changes

- [#278](https://github.com/kubesphere/kube-design/pull/278) [`74a473a`](https://github.com/kubesphere/kube-design/commit/74a473a924ae00fd1aa001c2a0b4a09a5692360c) Thanks [@51wangping](https://github.com/51wangping)! - add collap icons

## 0.2.13

### Patch Changes

- [#276](https://github.com/kubesphere/kube-design/pull/276) [`ff3dd30`](https://github.com/kubesphere/kube-design/commit/ff3dd30806435f582709458d701592dfa1c86188) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix: fix table styles. Add TableState type. Fix storybook cli err.

## 0.2.12

### Patch Changes

- [#273](https://github.com/kubesphere/kube-design/pull/273) [`e469bbb`](https://github.com/kubesphere/kube-design/commit/e469bbb10dca58686a546185c92a3497b572fbc1) Thanks [@51wangping](https://github.com/51wangping)! - add icons

## 0.2.11

### Patch Changes

- [#268](https://github.com/kubesphere/kube-design/pull/268) [`af6740b`](https://github.com/kubesphere/kube-design/commit/af6740b831e364cc680d6a42088fdf6e6d1750e8) Thanks [@donniean](https://github.com/donniean)! - ci: update changesets config

- [#271](https://github.com/kubesphere/kube-design/pull/271) [`fd28929`](https://github.com/kubesphere/kube-design/commit/fd289299aaa6523ea1685c2194ecd6d637982387) Thanks [@donniean](https://github.com/donniean)! - chore: update changesets config

## 0.0.20

### Patch Changes

- [#241](https://github.com/kubesphere/kube-design/pull/241) [`5e80314`](https://github.com/kubesphere/kube-design/commit/5e80314a3681d64d5797f6ffe10019964a10d166) Thanks [@yazhouio](https://github.com/yazhouio)! - chore: Update version

## 0.0.19

### Patch Changes

- [#221](https://github.com/kubesphere/kube-design/pull/221) [`1e8bc0e`](https://github.com/kubesphere/kube-design/commit/1e8bc0ec1482d3a2aeca4040f32bf0f10008ae0b) Thanks [@donniean](https://github.com/donniean)! - feat: update TopicCircle icon

## 0.0.18

### Patch Changes

- [#218](https://github.com/kubesphere/kube-design/pull/218) [`b9714b7`](https://github.com/kubesphere/kube-design/commit/b9714b7cc77c3899f1f63c94f3a62d75739fc324) Thanks [@donniean](https://github.com/donniean)! - feat: add TopicCircle icon

## 0.0.17

### Patch Changes

- [#210](https://github.com/kubesphere/kube-design/pull/210) [`20358b2`](https://github.com/kubesphere/kube-design/commit/20358b232e3c6515fc7d847da10862f20eaaee7f) Thanks [@donniean](https://github.com/donniean)! - docs: add hooks docs

## 0.0.16

### Patch Changes

- [#190](https://github.com/kubesphere/kube-design/pull/190) [`f5d3e3d`](https://github.com/kubesphere/kube-design/commit/f5d3e3d5b5cb3e72911f93c7e11748ac2ee77674) Thanks [@donniean](https://github.com/donniean)! - add workspace and clock-subtract to icons

## 0.0.15

### Patch Changes

- [#188](https://github.com/kubesphere/kube-design/pull/188) [`4984093`](https://github.com/kubesphere/kube-design/commit/4984093460b0360e3bcd0c50635a538c72f5b747) Thanks [@Leioy](https://github.com/Leioy)! - add message-read.svg

* [#188](https://github.com/kubesphere/kube-design/pull/188) [`4984093`](https://github.com/kubesphere/kube-design/commit/4984093460b0360e3bcd0c50635a538c72f5b747) Thanks [@Leioy](https://github.com/Leioy)! - add three icons

## 0.0.14

### Patch Changes

- [#186](https://github.com/kubesphere/kube-design/pull/186) [`28204d0`](https://github.com/kubesphere/kube-design/commit/28204d0adff3bb783051ce3a57d430857688f74f) Thanks [@Leioy](https://github.com/Leioy)! - add three icons

## 0.0.13

### Patch Changes

- [`5186c76`](https://github.com/kubesphere/kube-design/commit/5186c76081ed7132e47dc257b8db3e8edeb43f6d) Thanks [@donniean](https://github.com/donniean)! - add human-refresh icon

## 0.0.12

### Patch Changes

- [`e706678`](https://github.com/kubesphere/kube-design/commit/e70667829e232d147722766577a48447c49de38a) Thanks [@donniean](https://github.com/donniean)! - feat: add download-box.svg

## 0.0.11

### Patch Changes

- [`76f2dda`](https://github.com/kubesphere/kube-design/commit/76f2ddaffd0fdaec22ccee34c6bb0c0a4b6e56ec) Thanks [@donniean](https://github.com/donniean)! - add a filebox icon

## 0.0.10

### Patch Changes

- [`60c9c09`](https://github.com/kubesphere/kube-design/commit/60c9c098dc55da11d5d4d02f5fbee7c53864aaf2) Thanks [@donniean](https://github.com/donniean)! - add scan icon

## 0.0.9

### Patch Changes

- [`a54f891`](https://github.com/kubesphere/kube-design/commit/a54f8918053e2bc6955de8e9fc6f7e2b23eafbb8) Thanks [@chenz24](https://github.com/chenz24)! - 1. add eck opensearch icon

## 0.0.8

### Patch Changes

- [`4e7f7b0`](https://github.com/kubesphere/kube-design/commit/4e7f7b00754f8b7d83d89a081b8108c26c0fd74c) Thanks [@bunnymiao](https://github.com/bunnymiao)! - fix: Fix the inner content of accessmodes svg

## 0.0.7

### Patch Changes

- [`4cda5c3`](https://github.com/kubesphere/kube-design/commit/4cda5c3e11dfd2b763049a0b8bcfb61c44273f47) Thanks [@bunnymiao](https://github.com/bunnymiao)! - feat: Add accessmodes icon

## 0.0.6

### Patch Changes

- [`c1b0f7c`](https://github.com/kubesphere/kube-design/commit/c1b0f7cad122a41c7c284a67ffccfc2ab607153c) Thanks [@donniean](https://github.com/donniean)! - feat: modify warning.svg colors

## 0.0.5

### Patch Changes

- [`382db59`](https://github.com/kubesphere/kube-design/commit/382db5997b4d93e02c56687ce6f8aa7686b05953) Thanks [@donniean](https://github.com/donniean)! - feat: add warning icon in @kubed/icons

## 0.0.4

### Patch Changes

- [`bcb8a8c`](https://github.com/kubesphere/kube-design/commit/bcb8a8c3f7f6c153ec2a2699ff44f11004c5b0ea) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: Add icons of allowlist, code, dingtalk, feishu, email, rocket, slack, springcloud, webhook, wecom. 2. feat: formItem support layout.

## 0.0.3

### Patch Changes

- [`2246672`](https://github.com/kubesphere/kube-design/commit/2246672041f06277c9c90d2e9187817a460baeca) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: Add missing z-index to TypeSelect. 2. fix: Export missing component of ShowMore. 3. feat: Refine style of tab component

## 0.0.2

### Patch Changes

- [`e1fe306`](https://github.com/kubesphere/kube-design/commit/e1fe30612f48839ae6eb40522ba28dd893ccbf9f) Thanks [@chenz24](https://github.com/chenz24)! - 1. Set default size of icon to 16. 2. Transient props in Button for styled-component and set default radius to xl.
