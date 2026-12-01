# @kubed/components

## 0.3.0-alpha.5

### Patch Changes

- Updated dependencies [[`f0fa540`](https://github.com/kubesphere/kube-design/commit/f0fa5402571f9761bace37f189c3d45a97c13f6b)]:
  - @kubed/icons@0.3.0-alpha.5
  - @kubed/hooks@0.3.0-alpha.5

## 0.3.0-alpha.4

### Patch Changes

- [#460](https://github.com/kubesphere/kube-design/pull/460) [`8903940`](https://github.com/kubesphere/kube-design/commit/89039405526a3b4a169838fd8db7a96691a902d9) Thanks [@yazhouio](https://github.com/yazhouio)! - Render the `DataTable` empty state inside the table's scroll container, as a row
  that spans every column and stays within the visible width. A wide table without
  rows now shows its horizontal scrollbar below the empty state instead of between
  the header and the empty state, and its header can still be scrolled.
- Updated dependencies []:
  - @kubed/hooks@0.3.0-alpha.4
  - @kubed/icons@0.3.0-alpha.4

## 0.3.0-alpha.3

### Patch Changes

- [#454](https://github.com/kubesphere/kube-design/pull/454) [`167892c`](https://github.com/kubesphere/kube-design/commit/167892cfeee62ef5fe85f02743808e8a89a0c737) Thanks [@donniean](https://github.com/donniean)! - Generate valid FormItem label CSS for optional fields while preserving required
  field markers. This fixes repeated CSS stylesheet parsing errors in jsdom.
- Updated dependencies []:
  - @kubed/hooks@0.3.0-alpha.3
  - @kubed/icons@0.3.0-alpha.3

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

- Updated dependencies [[`4e333ed`](https://github.com/kubesphere/kube-design/commit/4e333edf148f3ad68cd608cb651f0360a23da4c7)]:
  - @kubed/hooks@0.3.0-alpha.2
  - @kubed/icons@0.3.0-alpha.2

## 0.3.0-alpha.1

### Minor Changes

- Upgrade React, React DOM, and React type definitions to 19.

### Patch Changes

- Updated dependencies []:
  - @kubed/hooks@0.3.0-alpha.1
  - @kubed/icons@0.3.0-alpha.1

## 0.2.36

### Patch Changes

- [#396](https://github.com/kubesphere/kube-design/pull/396) [`31dc154`](https://github.com/kubesphere/kube-design/commit/31dc154740c1f3fd5a94095ef3b730fb57170610) Thanks [@donniean](https://github.com/donniean)! - fix: compatible with React 18

- Updated dependencies [[`31dc154`](https://github.com/kubesphere/kube-design/commit/31dc154740c1f3fd5a94095ef3b730fb57170610)]:
  - @kubed/hooks@0.2.36
  - @kubed/icons@0.2.36

## 0.2.35

### Patch Changes

- Updated dependencies [[`a2f9454`](https://github.com/kubesphere/kube-design/commit/a2f94547dd77bbec1140699b5d88e04aa8900f66)]:
  - @kubed/icons@0.2.35
  - @kubed/hooks@0.2.35

## 0.2.34

### Patch Changes

- Updated dependencies [[`dfaa86d`](https://github.com/kubesphere/kube-design/commit/dfaa86dc607eb373433974f616656beac4d555f2)]:
  - @kubed/icons@0.2.34
  - @kubed/hooks@0.2.34

## 0.2.33

### Patch Changes

- Updated dependencies []:
  - @kubed/hooks@0.2.33
  - @kubed/icons@0.2.33

## 0.2.32

### Patch Changes

- [#336](https://github.com/kubesphere/kube-design/pull/336) [`6086ec4`](https://github.com/kubesphere/kube-design/commit/6086ec465a2c796092ce28c643090198bbeb24c4) Thanks [@yazhouio](https://github.com/yazhouio)! - chore: update dependencies and enhance Select component

- Updated dependencies [[`6086ec4`](https://github.com/kubesphere/kube-design/commit/6086ec465a2c796092ce28c643090198bbeb24c4)]:
  - @kubed/hooks@0.2.32
  - @kubed/icons@0.2.32

## 0.2.31

### Patch Changes

- [#331](https://github.com/kubesphere/kube-design/pull/331) [`425225e`](https://github.com/kubesphere/kube-design/commit/425225e99e395e2e95b772aab1698f52bb597edd) Thanks [@yazhouio](https://github.com/yazhouio)! - fix(FilterInput): synchronize filters state with props and optimize effect dependencies

- Updated dependencies [[`425225e`](https://github.com/kubesphere/kube-design/commit/425225e99e395e2e95b772aab1698f52bb597edd)]:
  - @kubed/hooks@0.2.31
  - @kubed/icons@0.2.31

## 0.2.30

### Patch Changes

- [#329](https://github.com/kubesphere/kube-design/pull/329) [`51d757d`](https://github.com/kubesphere/kube-design/commit/51d757d6d8e8ec39f9037182daa4f87801d1e5b6) Thanks [@donniean](https://github.com/donniean)! - fix(Tabs): adjust active position calculation to account for border width

- Updated dependencies [[`51d757d`](https://github.com/kubesphere/kube-design/commit/51d757d6d8e8ec39f9037182daa4f87801d1e5b6)]:
  - @kubed/hooks@0.2.30
  - @kubed/icons@0.2.30

## 0.2.29

### Patch Changes

- [#324](https://github.com/kubesphere/kube-design/pull/324) [`830ab57`](https://github.com/kubesphere/kube-design/commit/830ab5711cca94a6de37f609d2543638e025bffa) Thanks [@yazhouio](https://github.com/yazhouio)! - feat: add maxContext prop to Table component for dynamic width adjustment

- Updated dependencies [[`830ab57`](https://github.com/kubesphere/kube-design/commit/830ab5711cca94a6de37f609d2543638e025bffa)]:
  - @kubed/hooks@0.2.29
  - @kubed/icons@0.2.29

## 0.2.28

### Patch Changes

- [#321](https://github.com/kubesphere/kube-design/pull/321) [`fc5f10b`](https://github.com/kubesphere/kube-design/commit/fc5f10b8060eb90be6b7bfcd49e4cc907fe26c70) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: handle null rendering in BaseDataTable cell

- Updated dependencies [[`fc5f10b`](https://github.com/kubesphere/kube-design/commit/fc5f10b8060eb90be6b7bfcd49e4cc907fe26c70)]:
  - @kubed/hooks@0.2.28
  - @kubed/icons@0.2.28

## 0.2.27

### Patch Changes

- [#319](https://github.com/kubesphere/kube-design/pull/319) [`9afc383`](https://github.com/kubesphere/kube-design/commit/9afc383e8dcdee063ff9e1a73775285e5a05475d) Thanks [@yazhouio](https://github.com/yazhouio)! - 1. Fix table fixed style. 2. Table toolbar support disabled status.
- Updated dependencies [[`9afc383`](https://github.com/kubesphere/kube-design/commit/9afc383e8dcdee063ff9e1a73775285e5a05475d)]:
  - @kubed/hooks@0.2.27
  - @kubed/icons@0.2.27

## 0.2.26

### Patch Changes

- [#316](https://github.com/kubesphere/kube-design/pull/316) [`18c19ce`](https://github.com/kubesphere/kube-design/commit/18c19ce15be0c0ed57043c5f9274fae5d0461db0) Thanks [@51wangping](https://github.com/51wangping)! - update icons

- Updated dependencies [[`18c19ce`](https://github.com/kubesphere/kube-design/commit/18c19ce15be0c0ed57043c5f9274fae5d0461db0)]:
  - @kubed/hooks@0.2.26
  - @kubed/icons@0.2.26

## 0.2.25

### Patch Changes

- [#314](https://github.com/kubesphere/kube-design/pull/314) [`cdf15ca`](https://github.com/kubesphere/kube-design/commit/cdf15ca97f59181b4b4adb322042a37e7d33f899) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Update sheet overlay component

- Updated dependencies [[`cdf15ca`](https://github.com/kubesphere/kube-design/commit/cdf15ca97f59181b4b4adb322042a37e7d33f899)]:
  - @kubed/hooks@0.2.25
  - @kubed/icons@0.2.25

## 0.2.24

### Patch Changes

- [#310](https://github.com/kubesphere/kube-design/pull/310) [`27a0de0`](https://github.com/kubesphere/kube-design/commit/27a0de0763cd7fb0c9bf51005f35cc41782ba18a) Thanks [@Leioy](https://github.com/Leioy)! - add edge-cluster icon

- Updated dependencies [[`27a0de0`](https://github.com/kubesphere/kube-design/commit/27a0de0763cd7fb0c9bf51005f35cc41782ba18a)]:
  - @kubed/hooks@0.2.24
  - @kubed/icons@0.2.24

## 0.2.23

### Patch Changes

- [#307](https://github.com/kubesphere/kube-design/pull/307) [`ef4873c`](https://github.com/kubesphere/kube-design/commit/ef4873c0ec8a21b5200374f73c362350224492c0) Thanks [@yazhouio](https://github.com/yazhouio)! - fi sheet ts type

- Updated dependencies [[`ef4873c`](https://github.com/kubesphere/kube-design/commit/ef4873c0ec8a21b5200374f73c362350224492c0)]:
  - @kubed/hooks@0.2.23
  - @kubed/icons@0.2.23

## 0.2.22

### Patch Changes

- Updated dependencies [[`3083fad`](https://github.com/kubesphere/kube-design/commit/3083fad55c2c61c4b0a168e18d024eac8ed6594c)]:
  - @kubed/icons@0.2.22
  - @kubed/hooks@0.2.22

## 0.2.21

### Patch Changes

- [#296](https://github.com/kubesphere/kube-design/pull/296) [`8d4528b`](https://github.com/kubesphere/kube-design/commit/8d4528bdc5acd4d6f8b314e86e1bdb76aaf711f6) Thanks [@donniean](https://github.com/donniean)! - feat: add class names for Notify.WithTitle

- Updated dependencies []:
  - @kubed/hooks@0.2.21
  - @kubed/icons@0.2.21

## 0.2.20

### Patch Changes

- [#294](https://github.com/kubesphere/kube-design/pull/294) [`cb0a386`](https://github.com/kubesphere/kube-design/commit/cb0a386cba79b62a43416c2ca3f18b8e203f9057) Thanks [@yazhouio](https://github.com/yazhouio)! - style: Refactor with-sticky table styles

- Updated dependencies [[`cb0a386`](https://github.com/kubesphere/kube-design/commit/cb0a386cba79b62a43416c2ca3f18b8e203f9057)]:
  - @kubed/hooks@0.2.20
  - @kubed/icons@0.2.20

## 0.2.19

### Patch Changes

- [#292](https://github.com/kubesphere/kube-design/pull/292) [`ccb568f`](https://github.com/kubesphere/kube-design/commit/ccb568f9b936547f49dfbfb62f5dc98495074892) Thanks [@yazhouio](https://github.com/yazhouio)! - style: Update sheet style

- Updated dependencies [[`ccb568f`](https://github.com/kubesphere/kube-design/commit/ccb568f9b936547f49dfbfb62f5dc98495074892)]:
  - @kubed/hooks@0.2.19
  - @kubed/icons@0.2.19

## 0.2.18

### Patch Changes

- [#290](https://github.com/kubesphere/kube-design/pull/290) [`c24a3e4`](https://github.com/kubesphere/kube-design/commit/c24a3e4443a52bea8c3a5b2b4096d533702ef5e1) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix bugs

- Updated dependencies [[`c24a3e4`](https://github.com/kubesphere/kube-design/commit/c24a3e4443a52bea8c3a5b2b4096d533702ef5e1)]:
  - @kubed/hooks@0.2.18
  - @kubed/icons@0.2.18

## 0.2.17

### Patch Changes

- [#285](https://github.com/kubesphere/kube-design/pull/285) [`bacf0ca`](https://github.com/kubesphere/kube-design/commit/bacf0ca36782e41605a5581615e4359f2eda0264) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Add enableSorting in getDefaultTableOptions function
  fix: Fix sheet content title
  style: Fix table styles
- Updated dependencies [[`bacf0ca`](https://github.com/kubesphere/kube-design/commit/bacf0ca36782e41605a5581615e4359f2eda0264)]:
  - @kubed/hooks@0.2.17
  - @kubed/icons@0.2.17

## 0.2.16

### Patch Changes

- [#283](https://github.com/kubesphere/kube-design/pull/283) [`48aaace`](https://github.com/kubesphere/kube-design/commit/48aaacefe451437b6cc987465daf528555198633) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix table loading style, fix "Warning: validateDOMNesting(...): <div> cannot appear as a child of <table>."

- Updated dependencies [[`48aaace`](https://github.com/kubesphere/kube-design/commit/48aaacefe451437b6cc987465daf528555198633)]:
  - @kubed/hooks@0.2.16
  - @kubed/icons@0.2.16

## 0.2.15

### Patch Changes

- [#280](https://github.com/kubesphere/kube-design/pull/280) [`86f905c`](https://github.com/kubesphere/kube-design/commit/86f905c36d698fd1efcedadca0d6401c9ee7b5a5) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix table head list key error

- Updated dependencies [[`86f905c`](https://github.com/kubesphere/kube-design/commit/86f905c36d698fd1efcedadca0d6401c9ee7b5a5)]:
  - @kubed/hooks@0.2.15
  - @kubed/icons@0.2.15

## 0.2.14

### Patch Changes

- [#278](https://github.com/kubesphere/kube-design/pull/278) [`74a473a`](https://github.com/kubesphere/kube-design/commit/74a473a924ae00fd1aa001c2a0b4a09a5692360c) Thanks [@51wangping](https://github.com/51wangping)! - add collap icons

- Updated dependencies [[`74a473a`](https://github.com/kubesphere/kube-design/commit/74a473a924ae00fd1aa001c2a0b4a09a5692360c)]:
  - @kubed/hooks@0.2.14
  - @kubed/icons@0.2.14

## 0.2.13

### Patch Changes

- [#276](https://github.com/kubesphere/kube-design/pull/276) [`ff3dd30`](https://github.com/kubesphere/kube-design/commit/ff3dd30806435f582709458d701592dfa1c86188) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix: fix table styles. Add TableState type. Fix storybook cli err.

- Updated dependencies [[`ff3dd30`](https://github.com/kubesphere/kube-design/commit/ff3dd30806435f582709458d701592dfa1c86188)]:
  - @kubed/hooks@0.2.13
  - @kubed/icons@0.2.13

## 0.2.12

### Patch Changes

- [#273](https://github.com/kubesphere/kube-design/pull/273) [`e469bbb`](https://github.com/kubesphere/kube-design/commit/e469bbb10dca58686a546185c92a3497b572fbc1) Thanks [@51wangping](https://github.com/51wangping)! - add icons

- Updated dependencies [[`e469bbb`](https://github.com/kubesphere/kube-design/commit/e469bbb10dca58686a546185c92a3497b572fbc1)]:
  - @kubed/hooks@0.2.12
  - @kubed/icons@0.2.12

## 0.2.11

### Patch Changes

- [#268](https://github.com/kubesphere/kube-design/pull/268) [`af6740b`](https://github.com/kubesphere/kube-design/commit/af6740b831e364cc680d6a42088fdf6e6d1750e8) Thanks [@donniean](https://github.com/donniean)! - ci: update changesets config

- [#271](https://github.com/kubesphere/kube-design/pull/271) [`fd28929`](https://github.com/kubesphere/kube-design/commit/fd289299aaa6523ea1685c2194ecd6d637982387) Thanks [@donniean](https://github.com/donniean)! - chore: update changesets config

- Updated dependencies [[`af6740b`](https://github.com/kubesphere/kube-design/commit/af6740b831e364cc680d6a42088fdf6e6d1750e8), [`fd28929`](https://github.com/kubesphere/kube-design/commit/fd289299aaa6523ea1685c2194ecd6d637982387)]:
  - @kubed/hooks@0.2.11
  - @kubed/icons@0.2.11

## 0.2.10

### Patch Changes

- [#261](https://github.com/kubesphere/kube-design/pull/261) [`8f164367fa392489c155b730f4fe284d74d3bc00`](https://github.com/kubesphere/kube-design/commit/8f164367fa392489c155b730f4fe284d74d3bc00) Thanks [@yazhouio](https://github.com/yazhouio)! - Update ts version

## 0.2.9

### Patch Changes

- [#257](https://github.com/kubesphere/kube-design/pull/257) [`750a61a2e9fa9d524210591add1708904dd1eea0`](https://github.com/kubesphere/kube-design/commit/750a61a2e9fa9d524210591add1708904dd1eea0) Thanks [@yazhouio](https://github.com/yazhouio)! - Add sheet component

## 0.2.8

### Patch Changes

- [#241](https://github.com/kubesphere/kube-design/pull/241) [`5e80314`](https://github.com/kubesphere/kube-design/commit/5e80314a3681d64d5797f6ffe10019964a10d166) Thanks [@yazhouio](https://github.com/yazhouio)! - chore: Update version

- Updated dependencies [[`5e80314`](https://github.com/kubesphere/kube-design/commit/5e80314a3681d64d5797f6ffe10019964a10d166)]:
  - @kubed/hooks@0.0.18
  - @kubed/icons@0.0.20

## 0.2.7

### Patch Changes

- [#237](https://github.com/kubesphere/kube-design/pull/237) [`d32ed55`](https://github.com/kubesphere/kube-design/commit/d32ed5562b5a758d5095a697fb1e5742cb8fa2ae) Thanks [@yazhouio](https://github.com/yazhouio)! - refactor: Refactor table footer

## 0.2.6

### Patch Changes

- [#231](https://github.com/kubesphere/kube-design/pull/231) [`684883c`](https://github.com/kubesphere/kube-design/commit/684883c5d8f2157d63fc383daa9a1b196f4b91ef) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix table bugs

## 0.2.5

### Patch Changes

- [#227](https://github.com/kubesphere/kube-design/pull/227) [`5c8b69c`](https://github.com/kubesphere/kube-design/commit/5c8b69cb036edca048d2d0e607f2379e354aff54) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix table error

## 0.2.4

### Patch Changes

- [#225](https://github.com/kubesphere/kube-design/pull/225) [`a5a921d`](https://github.com/kubesphere/kube-design/commit/a5a921d32ca197f2fdfe7850db0dea96d0603adc) Thanks [@yazhouio](https://github.com/yazhouio)! - Fix table build error

## 0.2.3

### Patch Changes

- [#223](https://github.com/kubesphere/kube-design/pull/223) [`4259783`](https://github.com/kubesphere/kube-design/commit/4259783a31854ddce1d86ab87e408db9f6365ded) Thanks [@yazhouio](https://github.com/yazhouio)! - Refactor table api and type

## 0.2.2

### Patch Changes

- [#221](https://github.com/kubesphere/kube-design/pull/221) [`1e8bc0e`](https://github.com/kubesphere/kube-design/commit/1e8bc0ec1482d3a2aeca4040f32bf0f10008ae0b) Thanks [@donniean](https://github.com/donniean)! - feat: update TopicCircle icon

- Updated dependencies [[`1e8bc0e`](https://github.com/kubesphere/kube-design/commit/1e8bc0ec1482d3a2aeca4040f32bf0f10008ae0b)]:
  - @kubed/hooks@0.0.17
  - @kubed/icons@0.0.19

## 0.2.1

### Patch Changes

- [#218](https://github.com/kubesphere/kube-design/pull/218) [`b9714b7`](https://github.com/kubesphere/kube-design/commit/b9714b7cc77c3899f1f63c94f3a62d75739fc324) Thanks [@donniean](https://github.com/donniean)! - feat: add TopicCircle icon

- Updated dependencies [[`b9714b7`](https://github.com/kubesphere/kube-design/commit/b9714b7cc77c3899f1f63c94f3a62d75739fc324)]:
  - @kubed/hooks@0.0.16
  - @kubed/icons@0.0.18

## 0.2.0

### Minor Changes

- [#214](https://github.com/kubesphere/kube-design/pull/214) [`b488295`](https://github.com/kubesphere/kube-design/commit/b488295d895421a00de205f0ebc85ce4b5086457) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fix DescriptionProps

## 0.1.1

### Patch Changes

- [#210](https://github.com/kubesphere/kube-design/pull/210) [`20358b2`](https://github.com/kubesphere/kube-design/commit/20358b232e3c6515fc7d847da10862f20eaaee7f) Thanks [@donniean](https://github.com/donniean)! - docs: add hooks docs

- Updated dependencies [[`20358b2`](https://github.com/kubesphere/kube-design/commit/20358b232e3c6515fc7d847da10862f20eaaee7f)]:
  - @kubed/hooks@0.0.15
  - @kubed/icons@0.0.17

## 0.1.0

### Minor Changes

- [#194](https://github.com/kubesphere/kube-design/pull/194) [`185e5fb`](https://github.com/kubesphere/kube-design/commit/185e5fb4f4e777be3373e94185fdad0f0b122f5a) Thanks [@yazhouio](https://github.com/yazhouio)! - feat: Add table component

## 0.0.87

### Patch Changes

- [#192](https://github.com/kubesphere/kube-design/pull/192) [`c51e0de`](https://github.com/kubesphere/kube-design/commit/c51e0de0919b643ab1fc80df25826926a5f30a77) Thanks [@donniean](https://github.com/donniean)! - add shadow prop in StatusDot

## 0.0.86

### Patch Changes

- Updated dependencies [[`f5d3e3d`](https://github.com/kubesphere/kube-design/commit/f5d3e3d5b5cb3e72911f93c7e11748ac2ee77674)]:
  - @kubed/icons@0.0.16

## 0.0.85

### Patch Changes

- Updated dependencies [[`4984093`](https://github.com/kubesphere/kube-design/commit/4984093460b0360e3bcd0c50635a538c72f5b747), [`4984093`](https://github.com/kubesphere/kube-design/commit/4984093460b0360e3bcd0c50635a538c72f5b747)]:
  - @kubed/icons@0.0.15

## 0.0.84

### Patch Changes

- Updated dependencies [[`28204d0`](https://github.com/kubesphere/kube-design/commit/28204d0adff3bb783051ce3a57d430857688f74f)]:
  - @kubed/icons@0.0.14

## 0.0.83

### Patch Changes

- [#184](https://github.com/kubesphere/kube-design/pull/184) [`44954c7`](https://github.com/kubesphere/kube-design/commit/44954c7fc98e6b853e197ee7237b0d59368ee4fc) Thanks [@yazhouio](https://github.com/yazhouio)! - fix: Fixed input controlled value

## 0.0.82

### Patch Changes

- [#182](https://github.com/kubesphere/kube-design/pull/182) [`9aaafe8`](https://github.com/kubesphere/kube-design/commit/9aaafe8e4db406b3d73d3f71a7d0daaaa788c522) Thanks [@yazhouio](https://github.com/yazhouio)! - feat: TypeSelect add searchable props

## 0.0.81

### Patch Changes

- [#179](https://github.com/kubesphere/kube-design/pull/179) [`13d76ae`](https://github.com/kubesphere/kube-design/commit/13d76ae9d50712b81481d8903defc16085a3c91c) Thanks [@51wangping](https://github.com/51wangping)! - fix: DatePicker import dayjs

## 0.0.80

### Patch Changes

- [#177](https://github.com/kubesphere/kube-design/pull/177) [`21e6b27`](https://github.com/kubesphere/kube-design/commit/21e6b27548b805241b1b688d500be49ac923c0c4) Thanks [@51wangping](https://github.com/51wangping)! - fix: English translation of DatePicker

## 0.0.79

### Patch Changes

- [#168](https://github.com/kubesphere/kube-design/pull/168) [`9ca5129`](https://github.com/kubesphere/kube-design/commit/9ca512904adaab43bb770f3a91f54348158ac970) Thanks [@donniean](https://github.com/donniean)! - fix: resolved FilterInput bugs

## 0.0.78

### Patch Changes

- Updated dependencies [[`5186c76`](https://github.com/kubesphere/kube-design/commit/5186c76081ed7132e47dc257b8db3e8edeb43f6d)]:
  - @kubed/icons@0.0.13

## 0.0.77

### Patch Changes

- Updated dependencies [[`e706678`](https://github.com/kubesphere/kube-design/commit/e70667829e232d147722766577a48447c49de38a)]:
  - @kubed/icons@0.0.12

## 0.0.76

### Patch Changes

- [`e570ce2`](https://github.com/kubesphere/kube-design/commit/e570ce22f9660df21d85f4703a7a81a610be3f42) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix tooltip error when data is empty in AreaChart

## 0.0.75

### Patch Changes

- Updated dependencies [[`76f2dda`](https://github.com/kubesphere/kube-design/commit/76f2ddaffd0fdaec22ccee34c6bb0c0a4b6e56ec)]:
  - @kubed/icons@0.0.11

## 0.0.74

### Patch Changes

- Updated dependencies [[`60c9c09`](https://github.com/kubesphere/kube-design/commit/60c9c098dc55da11d5d4d02f5fbee7c53864aaf2)]:
  - @kubed/icons@0.0.10

## 0.0.73

### Patch Changes

- [`a54f891`](https://github.com/kubesphere/kube-design/commit/a54f8918053e2bc6955de8e9fc6f7e2b23eafbb8) Thanks [@chenz24](https://github.com/chenz24)! - 1. add eck opensearch icon

- Updated dependencies [[`a54f891`](https://github.com/kubesphere/kube-design/commit/a54f8918053e2bc6955de8e9fc6f7e2b23eafbb8)]:
  - @kubed/icons@0.0.9

## 0.0.72

### Patch Changes

- [`749c17b`](https://github.com/kubesphere/kube-design/commit/749c17b2c23ef8d75042080165abf3fc67a2701f) Thanks [@chenz24](https://github.com/chenz24)! - 1. refactor: Refine async ok logic 2. fix: checkbox cannot be set value in FormItem.

## 0.0.71

### Patch Changes

- [`808bb93`](https://github.com/kubesphere/kube-design/commit/808bb93f0d55df24e305a8ea8e42ab891b02abc2) Thanks [@chenz24](https://github.com/chenz24)! - 1. set default background of input

## 0.0.70

### Patch Changes

- [`a546557`](https://github.com/kubesphere/kube-design/commit/a546557f0decc871d10bc88956125a3e56398698) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add SliderConfirm component

* [`60c3d7d`](https://github.com/kubesphere/kube-design/commit/60c3d7da7d9361b5308cb16f3983cf8f40f4c04b) Thanks [@EliChen95](https://github.com/EliChen95)! - feat: Support FilterInput customLabel and customDropdown

- [`59a8cbb`](https://github.com/kubesphere/kube-design/commit/59a8cbb9d7c9c28a23cba939d7c9d304859051b8) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add Pagination component

## 0.0.69

### Patch Changes

- [`bd28247`](https://github.com/kubesphere/kube-design/commit/bd28247c4082cb05c0e3385f01f52e5b6805960e) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: Modal header support custom extra elements. 2. refactor: Add className to Step component.

## 0.0.68

### Patch Changes

- [`8015262`](https://github.com/kubesphere/kube-design/commit/8015262588fecc1584e5f6c272f980e8f2165e82) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix styles bug of Tag and Steps

## 0.0.67

### Patch Changes

- [`a1a82b6`](https://github.com/kubesphere/kube-design/commit/a1a82b60a10c5a23b9c22498a1ddf637267396cc) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: Menu support dark theme 2. feat: set destroyOnClose props of Modal to true 3. feat: export BannerTip props

## 0.0.66

### Patch Changes

- [`ef0fc6f`](https://github.com/kubesphere/kube-design/commit/ef0fc6f8dbce574e9968fbfee74f0058e364151f) Thanks [@donniean](https://github.com/donniean)! - fix: AutoComplete ref

## 0.0.65

### Patch Changes

- [`3c1f523`](https://github.com/kubesphere/kube-design/commit/3c1f523998f1b09732ecf1accbcc1565afafc9aa) Thanks [@donniean](https://github.com/donniean)! - fix: TypeSelect throws an error when options is an empty array

* [`580e470`](https://github.com/kubesphere/kube-design/commit/580e470f2e194d00a5dc2a25f28098f9bd332082) Thanks [@donniean](https://github.com/donniean)! - fix: an error occurred when options prop is an empty array

* Updated dependencies [[`4e7f7b0`](https://github.com/kubesphere/kube-design/commit/4e7f7b00754f8b7d83d89a081b8108c26c0fd74c)]:
  - @kubed/icons@0.0.8

## 0.0.64

### Patch Changes

- Updated dependencies [[`4cda5c3`](https://github.com/kubesphere/kube-design/commit/4cda5c3e11dfd2b763049a0b8bcfb61c44273f47)]:
  - @kubed/icons@0.0.7

## 0.0.63

### Patch Changes

- [`054fcd9`](https://github.com/kubesphere/kube-design/commit/054fcd96e458a403979716f4bf3b47df70bac9c5) Thanks [@chenz24](https://github.com/chenz24)! - modal support onAsyncOk and imperative close

- Updated dependencies [[`1576c58`](https://github.com/kubesphere/kube-design/commit/1576c58579736e11a02c47494ac4785f12ffec4b)]:
  - @kubed/hooks@0.0.14

## 0.0.62

### Patch Changes

- [`c96dc39`](https://github.com/kubesphere/kube-design/commit/c96dc3964f3a714e628deaecc171858c4c26bca8) Thanks [@chenz24](https://github.com/chenz24)! - Add Skeleton component.

## 0.0.61

### Patch Changes

- [`e562b09`](https://github.com/kubesphere/kube-design/commit/e562b0976efbaa2eb6fbcfa49255620814c0e1af) Thanks [@chenz24](https://github.com/chenz24)! - FilterInput support controlled value

## 0.0.60

### Patch Changes

- [`b696821`](https://github.com/kubesphere/kube-design/commit/b69682150f1eec13d113b40cf5d685f5d58886a7) Thanks [@chenz24](https://github.com/chenz24)! - improve FilterInput

## 0.0.59

### Patch Changes

- Updated dependencies [[`cc0f605`](https://github.com/kubesphere/kube-design/commit/cc0f6050d1755b883b9649897e80922c90ff108e)]:
  - @kubed/hooks@0.0.13

## 0.0.58

### Patch Changes

- Updated dependencies [[`6c72c31`](https://github.com/kubesphere/kube-design/commit/6c72c31c60ea33241528031c5e5de807c402dcdf)]:
  - @kubed/hooks@0.0.12

## 0.0.57

### Patch Changes

- [`91371ab`](https://github.com/kubesphere/kube-design/commit/91371ab27f04cc75c1663cca38264392256a2f39) Thanks [@chenz24](https://github.com/chenz24)! - 1. Banner support customing operation.

## 0.0.56

### Patch Changes

- [`dcefa97`](https://github.com/kubesphere/kube-design/commit/dcefa97af67af1fc84bebb7f1628ebf625ce1555) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add Dropzone component.

* [`144f3bd`](https://github.com/kubesphere/kube-design/commit/144f3bd5039a5e737f93ca3ff44f0fd673c2e5f5) Thanks [@chenz24](https://github.com/chenz24)! - feat: Add Dropzone component

## 0.0.55

### Patch Changes

- [`d12bdca`](https://github.com/kubesphere/kube-design/commit/d12bdcade70d7b8bac20731e4cf1f3a58c183763) Thanks [@donniean](https://github.com/donniean)! - feat: add useHover; add Instance type in Tooltip and Popover

- Updated dependencies [[`d12bdca`](https://github.com/kubesphere/kube-design/commit/d12bdcade70d7b8bac20731e4cf1f3a58c183763)]:
  - @kubed/hooks@0.0.11

## 0.0.54

### Patch Changes

- Updated dependencies [[`c1b0f7c`](https://github.com/kubesphere/kube-design/commit/c1b0f7cad122a41c7c284a67ffccfc2ab607153c)]:
  - @kubed/icons@0.0.6

## 0.0.53

### Patch Changes

- Updated dependencies [[`382db59`](https://github.com/kubesphere/kube-design/commit/382db5997b4d93e02c56687ce6f8aa7686b05953)]:
  - @kubed/icons@0.0.5

## 0.0.52

### Patch Changes

- [`325b5e4`](https://github.com/kubesphere/kube-design/commit/325b5e45da3a23cfa5fe410fc77d3ccd51903ede) Thanks [@donniean](https://github.com/donniean)! - feat: TypeSelect and TypeSelect option add disabled props

## 0.0.51

### Patch Changes

- [`d312bbb`](https://github.com/kubesphere/kube-design/commit/d312bbb7d956a911b56a54b5480ef071bd41c647) Thanks [@donniean](https://github.com/donniean)! - fix: Collapse cursor bug

## 0.0.50

### Patch Changes

- [`b13da6f`](https://github.com/kubesphere/kube-design/commit/b13da6f95742ccace52cfe68964ba609349830c2) Thanks [@donniean](https://github.com/donniean)! - Collapse add default expand icons

## 0.0.49

### Patch Changes

- [`aa0f4ae`](https://github.com/kubesphere/kube-design/commit/aa0f4ae089350cc1ade07c2d1211689fb28362f4) Thanks [@chenz24](https://github.com/chenz24)! - fix build bug

## 0.0.48

### Patch Changes

- [`61739b5`](https://github.com/kubesphere/kube-design/commit/61739b5f5e857f0b1e89b5b4e3cf42d943862039) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add CodeEditor component

* [`8ecf6e3`](https://github.com/kubesphere/kube-design/commit/8ecf6e395f022688e3cbfb963e0c219fa9d9b260) Thanks [@chenz24](https://github.com/chenz24)! - Add Textarea component.

- [`79a6c27`](https://github.com/kubesphere/kube-design/commit/79a6c27fef86e359bcdd824e5a9cd00e36c9c687) Thanks [@chenz24](https://github.com/chenz24)! - Loading Circle support light color

## 0.0.47

### Patch Changes

- [`b86303f`](https://github.com/kubesphere/kube-design/commit/b86303fe3c1c07dc70b0466b40c0a41446323502) Thanks [@donniean](https://github.com/donniean)! - fix: TypeSelect options prop cannot be an empty array

## 0.0.46

### Patch Changes

- [`c88f86f`](https://github.com/kubesphere/kube-design/commit/c88f86f9426f5bd541a12730502885600f16cdef) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix language not found error if wrong parameter pass to localProvider

* [`ee9209c`](https://github.com/kubesphere/kube-design/commit/ee9209cb908fecb77b9d61c7d547795b2180ba1b) Thanks [@chenz24](https://github.com/chenz24)! - 1. add onchange props to checkbox in group

## 0.0.45

### Patch Changes

- [`232710a`](https://github.com/kubesphere/kube-design/commit/232710a995454fb85d4c18b5f08bb1f1dce9d834) Thanks [@bunnymiao](https://github.com/bunnymiao)! - fix: set self value when value prop is changed and make input component could controlled

## 0.0.44

### Patch Changes

- [`cb96218`](https://github.com/kubesphere/kube-design/commit/cb96218ce4e037ef0bb3baafbcf3d7667a2458c8) Thanks [@donniean](https://github.com/donniean)! - feat: export type MenuItemProps

- Updated dependencies [[`7bdb130`](https://github.com/kubesphere/kube-design/commit/7bdb130dcbbe3f65870b564f811556462fd727d4)]:
  - @kubed/hooks@0.0.10

## 0.0.43

### Patch Changes

- [`eff1099`](https://github.com/kubesphere/kube-design/commit/eff1099e343c5e520fb98763a4b35fff1c00c63c) Thanks [@donniean](https://github.com/donniean)! - export useWatch

## 0.0.42

### Patch Changes

- [`436e2f5`](https://github.com/kubesphere/kube-design/commit/436e2f57002a4d5bf0de1b72952f987426733b2f) Thanks [@bunnymiao](https://github.com/bunnymiao)! - refactor: Render form item label when it is not undefined

* [`a806e8a`](https://github.com/kubesphere/kube-design/commit/a806e8a412d4b7e9e8fc954a1f8df5ae6a574c2f) Thanks [@donniean](https://github.com/donniean)! - export ModalProps

* Updated dependencies [[`bcb8a8c`](https://github.com/kubesphere/kube-design/commit/bcb8a8c3f7f6c153ec2a2699ff44f11004c5b0ea)]:
  - @kubed/icons@0.0.4

## 0.0.41

### Patch Changes

- [`e76b9e6`](https://github.com/kubesphere/kube-design/commit/e76b9e61580072d858c46645bfad821219900c2f) Thanks [@donniean](https://github.com/donniean)! - feature improvements and bug fixes

## 0.0.40

### Patch Changes

- [`f13f2b4`](https://github.com/kubesphere/kube-design/commit/f13f2b4b3d26547e1e11e0438db8e0bba8a60662) Thanks [@chenz24](https://github.com/chenz24)! - Refine export.

## 0.0.39

### Patch Changes

- [`31ff604`](https://github.com/kubesphere/kube-design/commit/31ff6042e5b1f333941c7f5ef336ced794968143) Thanks [@chenz24](https://github.com/chenz24)! - 1 fix bugs

## 0.0.38

### Patch Changes

- [`2246672`](https://github.com/kubesphere/kube-design/commit/2246672041f06277c9c90d2e9187817a460baeca) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: Add missing z-index to TypeSelect. 2. fix: Export missing component of ShowMore. 3. feat: Refine style of tab component

* [`4620226`](https://github.com/kubesphere/kube-design/commit/462022690696387ffce187b6981f5dfe5cbf52e3) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: Add DownCircle,Forward,PlugCircle icons 2. fix: Refine disabled style of button.
* Updated dependencies [[`2246672`](https://github.com/kubesphere/kube-design/commit/2246672041f06277c9c90d2e9187817a460baeca)]:
  - @kubed/icons@0.0.3

## 0.0.37

### Patch Changes

- [`93a25cd`](https://github.com/kubesphere/kube-design/commit/93a25cd44eef2ec3076421d50f8f08a2a96e9b2c) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add ShowMore component. 2. Tag support closable.

## 0.0.36

### Patch Changes

- [`c15bc73`](https://github.com/kubesphere/kube-design/commit/c15bc73b6ea45e55e74cf4a7c084c7f3d70305f0) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add TypeSelect component. 2. Add Steps component. 3. Add another style of loading. 4. Fix some bugs.

## 0.0.35

### Patch Changes

- [`c68da39`](https://github.com/kubesphere/kube-design/commit/c68da393d3458c2f34a16bd82cdfffe5484f92f4) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add Collapse Component

## 0.0.34

### Patch Changes

- [`dcdc5dc`](https://github.com/kubesphere/kube-design/commit/dcdc5dc6647dad0af10ca0c1a23aa933b8837c41) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: improve entity expand feature.

## 0.0.33

### Patch Changes

- [`60f37cd`](https://github.com/kubesphere/kube-design/commit/60f37cd8bc8e209d7cee0c46f40262fded80fea9) Thanks [@chenz24](https://github.com/chenz24)! - 1. refactor: Improve expand feature of Entity. 2. feat: StatusDot support set className for label.

## 0.0.32

### Patch Changes

- [`a1bf7dc`](https://github.com/kubesphere/kube-design/commit/a1bf7dc700a1011a6f4827e00ab6a606e0a0fe97) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add Drawer component

## 0.0.31

### Patch Changes

- [`1ae7420`](https://github.com/kubesphere/kube-design/commit/1ae7420ebe570f269a27eca3bd3b367d5c7aae99) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix getColor function error when set hex color.

## 0.0.30

### Patch Changes

- [`651cad4`](https://github.com/kubesphere/kube-design/commit/651cad498c8d482ef5d7b3e7ed580bdf4027570c) Thanks [@chenz24](https://github.com/chenz24)! - 1. refactor: Entity support gap and use css width instead of flex-basis to set width of Field. 2. refactor: Improve getColor function. (like getColor('blue2', theme)) . 3. refactor: Reset colors of Tag.

## 0.0.29

### Patch Changes

- [`d589bc9`](https://github.com/kubesphere/kube-design/commit/d589bc9b5a8d42390fc1a2f494ccb4b5bda34bd9) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: Fix AutoComplete 'omit' import bug. 2. refactor: Improve Slider.
- Updated dependencies [[`d589bc9`](https://github.com/kubesphere/kube-design/commit/d589bc9b5a8d42390fc1a2f494ccb4b5bda34bd9)]:
  - @kubed/hooks@0.0.9

## 0.0.28

### Patch Changes

- [`c0bc991`](https://github.com/kubesphere/kube-design/commit/c0bc99120b1c597599383d360eef0add10d054c9) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: Fix changeset/action version warning. 2. refactor: Field support percentage width. 3. refactor: Entity support setting border.

## 0.0.27

### Patch Changes

- Updated dependencies [[`7f2e134`](https://github.com/kubesphere/kube-design/commit/7f2e134aaff15b0552889f02ca0ae929848877d4)]:
  - @kubed/hooks@0.0.8

## 0.0.26

### Patch Changes

- Updated dependencies [[`f5ed279`](https://github.com/kubesphere/kube-design/commit/f5ed279be5140890fd91e762c02593988576ca46)]:
  - @kubed/hooks@0.0.7

## 0.0.25

### Patch Changes

- Updated dependencies [[`db858ee`](https://github.com/kubesphere/kube-design/commit/db858ee70bc841176d9dd8cf3d52ce6a3927fc2c)]:
  - @kubed/hooks@0.0.6

## 0.0.24

### Patch Changes

- [`f39c7e8`](https://github.com/kubesphere/kube-design/commit/f39c7e8d9550ddd329dc057bf6a737835b738d33) Thanks [@chenz24](https://github.com/chenz24)! - 1. Completely Refactor Empty component. 2. Add useDebouncedValue hook. 3. Reset default props for LoadingOverlay.
- Updated dependencies [[`f39c7e8`](https://github.com/kubesphere/kube-design/commit/f39c7e8d9550ddd329dc057bf6a737835b738d33)]:
  - @kubed/hooks@0.0.5

## 0.0.23

### Patch Changes

- [`5358eca`](https://github.com/kubesphere/kube-design/commit/5358eca08e547b35870d15258e3644e4bee0ed92) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: FilterInput support simple mode. 2. fix: Improve nav to support more flexible style setting. 3. fix: Fix width setting didn't take effect in Menu.

## 0.0.22

### Patch Changes

- [`bf37ccc`](https://github.com/kubesphere/kube-design/commit/bf37cccbf64598b67b6e599b61c9d4ed33ec8504) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add hotkey hook. 2. Fix Banner cannot set className
- Updated dependencies [[`bf37ccc`](https://github.com/kubesphere/kube-design/commit/bf37cccbf64598b67b6e599b61c9d4ed33ec8504)]:
  - @kubed/hooks@0.0.4

## 0.0.21

### Patch Changes

- [`7c7e066`](https://github.com/kubesphere/kube-design/commit/7c7e066d5a612344865f8279d39582e65c71919a) Thanks [@chenz24](https://github.com/chenz24)! - 1. fix: Omit hideOnClick if Dropdown component is control component. 2. feat: Add useMove hook. 3. Fix MenuItem cannot be render if place in react fragment

## 0.0.20

### Patch Changes

- [`e3b1a57`](https://github.com/kubesphere/kube-design/commit/e3b1a57e6adb6480963399e30151978511d89350) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add useClickOutside hook 2. Add FilterInput component. 3. Tag support append element. 4. Some other bugs fix.

## 0.0.19

### Patch Changes

- [`dc41c69`](https://github.com/kubesphere/kube-design/commit/dc41c69b266e08345d7c43222bee5d1fabe10087) Thanks [@chenz24](https://github.com/chenz24)! - 1. Export Progress component. 2. Omit trigger if visible is set.

## 0.0.18

### Patch Changes

- [`a7f7e6a`](https://github.com/kubesphere/kube-design/commit/a7f7e6aa089002b1c24ab650aef124a7ecc3157d) Thanks [@chenz24](https://github.com/chenz24)! - 1. Use classnames instead of clsx. 2. Fix package bug cause by importing dayjs locales

## 0.0.17

### Patch Changes

- [`6fc0e96`](https://github.com/kubesphere/kube-design/commit/6fc0e96fb62e75eb9f1eb5c79347896f8c971cc1) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix import wrong 'visible' from chalk. 2. Improve i18n.

* [`eb0b852`](https://github.com/kubesphere/kube-design/commit/eb0b8520f105ebd91d25a0b9a7b8ab3c6a86b7fc) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix import wrong 'visible' from chalk. 2. Improve i18n.

## 0.0.16

### Patch Changes

- [`0f4d178`](https://github.com/kubesphere/kube-design/commit/0f4d17860c1ae0c5ebcfdcd61b3b2288df7fb877) Thanks [@chenz24](https://github.com/chenz24)! - 1. feat: Add Progress component. 2. fix: Set hover color for menu item. 3. feat: Add ActionConfirm component

## 0.0.15

### Patch Changes

- [`c619355`](https://github.com/kubesphere/kube-design/commit/c6193554484524736c95bf263a1af1a6fdd394e8) Thanks [@chenz24](https://github.com/chenz24)! - 1. Divider support height and color. 2. Fix modal cannot hide header and footer. 3. Fix react key warning when open imperative modal. 4. Popover support set width and contentClassName.

## 0.0.14

### Patch Changes

- [`81610f7`](https://github.com/kubesphere/kube-design/commit/81610f7b72e85c675dfd129bd5c676ad09c6f702) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix ModalContext default value. 2. Fix MenuItem error cause by 'as' props. 3. Fix background of doc page in dark mode.

## 0.0.13

### Patch Changes

- [`e1fe306`](https://github.com/kubesphere/kube-design/commit/e1fe30612f48839ae6eb40522ba28dd893ccbf9f) Thanks [@chenz24](https://github.com/chenz24)! - 1. Set default size of icon to 16. 2. Transient props in Button for styled-component and set default radius to xl.
- Updated dependencies [[`e1fe306`](https://github.com/kubesphere/kube-design/commit/e1fe30612f48839ae6eb40522ba28dd893ccbf9f)]:
  - @kubed/icons@0.0.2

## 0.0.12

### Patch Changes

- [`0cff4d4`](https://github.com/kubesphere/kube-design/commit/0cff4d4ea509b874b0a746b8a4dbaa24f7955c62) Thanks [@chenz24](https://github.com/chenz24)! - - fix: build error cause by Select export.

## 0.0.11

### Patch Changes

- [`c8be7d3`](https://github.com/kubesphere/kube-design/commit/c8be7d31582ee31fa7c33ee89df5d36dd659ab36) Thanks [@chenz24](https://github.com/chenz24)! - - Remove Slider and AutoComplete for their wrong export.

## 0.0.10

### Patch Changes

- [`c2610f8`](https://github.com/kubesphere/kube-design/commit/c2610f898a081e743918bc755a308ae2c2016035) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add AutoComplete component. 2. Add Slider component. 3. Notify support adding title.

## 0.0.9

### Patch Changes

- [`023eb18`](https://github.com/kubesphere/kube-design/commit/023eb1828edaf053bae599f55d9d46b94b4d2b20) Thanks [@chenz24](https://github.com/chenz24)! - 1. transient props caused by styled-component.

## 0.0.8

### Patch Changes

- [`81a3bc5`](https://github.com/kubesphere/kube-design/commit/81a3bc511bb7718c269f8485311e0bdc169fd4ce) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix controlled component bug of Input. 2. Export theme types.

## 0.0.7

### Patch Changes

- [`52dd8ff`](https://github.com/kubesphere/kube-design/commit/52dd8ff4d8127da7dcbf87fa882c4a2c9771e6e9) Thanks [@chenz24](https://github.com/chenz24)! - 1. Refine theme system.

## 0.0.6

### Patch Changes

- [`fd4296e`](https://github.com/kubesphere/kube-design/commit/fd4296ec231c097bbdfdadb9ba975c29308822df) Thanks [@chenz24](https://github.com/chenz24)! - 1. Fix contentClassName and contentStyle cannot be applied to Card. 2. Refine styles of input component.

## 0.0.5

### Patch Changes

- [`de74de1`](https://github.com/kubesphere/kube-design/commit/de74de1786e2dcef25f7fea435d24dc146527b78) Thanks [@chenz24](https://github.com/chenz24)! - 1. Remove umd build and browser field in package.json. 2. Remove useless export in Select.
- Updated dependencies [[`de74de1`](https://github.com/kubesphere/kube-design/commit/de74de1786e2dcef25f7fea435d24dc146527b78)]:
  - @kubed/hooks@0.0.3

## 0.0.4

### Patch Changes

- [`ae55bf6`](https://github.com/kubesphere/kube-design/commit/ae55bf6d0f4818df4a80e43494a20ed664dd9855) Thanks [@chenz24](https://github.com/chenz24)! - 1. Add InputPassword component. 2. Refine GlobalCss. 3. Fix DatePicker export error.

## 0.0.3

### Patch Changes

- [`df0624c`](https://github.com/kubesphere/kube-design/commit/df0624c146781210b3eb8849bdb7ceea65c064e5) Thanks [@chenz24](https://github.com/chenz24)! - add useScrollLock hook

- Updated dependencies [[`df0624c`](https://github.com/kubesphere/kube-design/commit/df0624c146781210b3eb8849bdb7ceea65c064e5)]:
  - @kubed/hooks@0.0.2

## 0.0.2

### Patch Changes

- changeset test
