/**
 * Generates `@kubed/icons` from the SVG sources.
 *
 * dist/
 *   index.js, <Icon>.js, createIcon.js   CommonJS (`require` / `main`)
 *   esm/index.js, esm/<Icon>.js, ...     ES modules (`import` / `module`), tree-shakable;
 *                                        esm/index.js also default-exports the namespace,
 *                                        like Node's default import of the CommonJS entry
 *   *.d.ts, esm/*.d.ts                   declarations for each module format
 *   icons.json                           { [category]: componentName[] }, used by the docs
 */
import { readdirSync } from 'fs';
import { mkdir, readFile, rm, writeFile } from 'fs/promises';
import path from 'path';
import { optimize } from 'svgo';
import type { XastElement } from 'svgo';
import ts from 'typescript';
import { createSvgoConfig } from './svgo.config';
import { toComponentName, toHumpName, toIconNodes, toKebabName, toReactAttrs } from './utils';

const rootDir = path.join(__dirname, '..');
const outDir = path.join(rootDir, 'dist');
const esmDir = path.join(outDir, 'esm');
const runtimeFile = path.join(__dirname, 'runtime', 'createIcon.ts');
// Order matters: it decides the order of categories and icons in icons.json.
const iconSets = ['source', 'fill', 'duotone'];

interface IconSource {
  componentName: string;
  fileName: string;
  category: string;
  file: string;
}

const collectIcons = (): IconSource[] => {
  const icons = iconSets.flatMap((set) => {
    const setDir = path.join(rootDir, set);
    return readdirSync(setDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
      .flatMap((category) =>
        readdirSync(path.join(setDir, category))
          .filter((file) => file.endsWith('.svg'))
          .sort()
          .map((file) => {
            const baseName = path.basename(file, '.svg');
            return {
              componentName: toComponentName(baseName),
              fileName: toHumpName(baseName),
              category,
              file: path.join(setDir, category, file),
            };
          })
      );
  });

  const seen = new Map<string, string>();
  icons.forEach(({ componentName, file }) => {
    const duplicate = seen.get(componentName);
    if (duplicate) {
      throw new Error(`Duplicate icon name ${componentName}: ${duplicate} and ${file}`);
    }
    seen.set(componentName, file);
  });

  return icons;
};

const compileIcon = async ({ componentName, file }: IconSource) => {
  const svg = await readFile(file, 'utf8');
  let root: XastElement | undefined;
  optimize(svg, {
    path: file,
    ...createSvgoConfig(`kubed-icon-${toKebabName(componentName)}`, (node) => {
      root = node;
    }),
  });
  if (!root) throw new Error(`Failed to parse ${file}`);

  const args = [
    JSON.stringify(componentName),
    JSON.stringify(toReactAttrs(root.attributes)),
    JSON.stringify(toIconNodes(root)),
  ].join(', ');

  return {
    esm: `import { createIcon } from './createIcon.js';
const ${componentName} = /*#__PURE__*/ createIcon(${args});
export default ${componentName};
`,
    cjs: `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { createIcon } = require("./createIcon.js");
exports.default = createIcon(${args});
`,
    dts: `import type { Icon } from './createIcon';
declare const ${componentName}: Icon;
export default ${componentName};
`,
    esmDts: `import type { Icon } from './createIcon.js';
declare const ${componentName}: Icon;
export default ${componentName};
`,
  };
};

const compileRuntime = () => {
  const source = ts.sys.readFile(runtimeFile);
  if (!source) throw new Error(`Cannot read ${runtimeFile}`);

  const transpile = (module: ts.ModuleKind) =>
    ts.transpileModule(source, {
      fileName: runtimeFile,
      compilerOptions: { module, target: ts.ScriptTarget.ES2019, esModuleInterop: true },
    }).outputText;

  let dts = '';
  const program = ts.createProgram([runtimeFile], {
    declaration: true,
    emitDeclarationOnly: true,
    skipLibCheck: true,
    esModuleInterop: true,
    jsx: ts.JsxEmit.ReactJSX,
    moduleResolution: ts.ModuleResolutionKind.NodeJs,
    target: ts.ScriptTarget.ES2019,
  });
  const result = program.emit(undefined, (fileName, text) => {
    if (fileName.endsWith('.d.ts')) dts = text;
  });
  const diagnostics = ts.getPreEmitDiagnostics(program).concat(result.diagnostics);
  if (diagnostics.length || !dts) {
    throw new Error(ts.formatDiagnostics(diagnostics, ts.createCompilerHost({})));
  }

  return {
    esm: transpile(ts.ModuleKind.ESNext),
    cjs: transpile(ts.ModuleKind.CommonJS),
    dts,
  };
};

const main = async () => {
  const started = Date.now();
  const icons = collectIcons();

  await rm(outDir, { recursive: true, force: true });
  await mkdir(esmDir, { recursive: true });

  const runtime = compileRuntime();
  await Promise.all([
    writeFile(path.join(esmDir, 'package.json'), '{\n  "type": "module"\n}\n'),
    writeFile(path.join(esmDir, 'createIcon.js'), runtime.esm),
    writeFile(path.join(outDir, 'createIcon.js'), runtime.cjs),
    writeFile(path.join(outDir, 'createIcon.d.ts'), runtime.dts),
    writeFile(path.join(esmDir, 'createIcon.d.ts'), runtime.dts),
  ]);

  await Promise.all(
    icons.map(async (icon) => {
      const { esm, cjs, dts, esmDts } = await compileIcon(icon);
      await Promise.all([
        writeFile(path.join(esmDir, `${icon.fileName}.js`), esm),
        writeFile(path.join(esmDir, `${icon.fileName}.d.ts`), esmDts),
        writeFile(path.join(outDir, `${icon.fileName}.js`), cjs),
        writeFile(path.join(outDir, `${icon.fileName}.d.ts`), dts),
      ]);
    })
  );

  const iconsJson: Record<string, string[]> = {};
  icons.forEach(({ category, componentName }) => {
    (iconsJson[category] ||= []).push(componentName);
  });

  const reexports = icons.map(
    ({ componentName, fileName }) =>
      `export { default as ${componentName} } from './${fileName}.js';`
  );
  const declarations = icons.map(
    ({ componentName }) => `export declare const ${componentName}: Icon;`
  );
  // `import Icons from '@kubed/icons'` worked when the package was CommonJS only, because Node's
  // default import of CommonJS is `module.exports`. Keep it by default-exporting the namespace of
  // a separate module; named imports stay tree-shakable.
  const esmEntry =
    "export * from './icons.js';\nimport * as Icons from './icons.js';\nexport default Icons;\n";
  // Lazy getters: requiring the CommonJS entry (SSR, Jest) only loads the icons actually used.
  const cjsIndex = [
    '"use strict";',
    'Object.defineProperty(exports, "__esModule", { value: true });',
    ...icons.map(
      ({ componentName, fileName }) =>
        `Object.defineProperty(exports, "${componentName}", { enumerable: true, get: function () { return require("./${fileName}.js").default; } });`
    ),
  ];
  const typesHeader = (ext: string) => [
    `import type { Icon } from './createIcon${ext}';`,
    `export type { Icon, IconProps, IconNode } from './createIcon${ext}';`,
  ];

  await Promise.all([
    writeFile(path.join(esmDir, 'icons.js'), `${reexports.join('\n')}\n`),
    writeFile(
      path.join(esmDir, 'icons.d.ts'),
      `${[...typesHeader('.js'), ...declarations].join('\n')}\n`
    ),
    writeFile(path.join(esmDir, 'index.js'), esmEntry),
    writeFile(path.join(esmDir, 'index.d.ts'), esmEntry),
    writeFile(path.join(outDir, 'index.js'), `${cjsIndex.join('\n')}\n`),
    writeFile(
      path.join(outDir, 'index.d.ts'),
      `${[...typesHeader(''), ...declarations].join('\n')}\n`
    ),
    writeFile(path.join(outDir, 'icons.json'), JSON.stringify(iconsJson)),
  ]);

  // eslint-disable-next-line no-console
  console.log(`Generated ${icons.length} icons in ${Date.now() - started}ms`);
};

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exitCode = 1;
});
