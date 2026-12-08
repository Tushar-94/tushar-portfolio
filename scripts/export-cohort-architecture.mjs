import fs from "node:fs";
import path from "node:path";
import Module from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "components/case-study/cohortlens/CohortArchitectureFigure.tsx");
const output = ts.transpileModule(fs.readFileSync(input, "utf8"), {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const compiledModule = new Module(input);
compiledModule.filename = input;
compiledModule.paths = Module._nodeModulePaths(root);
compiledModule._compile(output, input);
const svg = renderToStaticMarkup(React.createElement(compiledModule.exports.CohortArchitectureFigure));
fs.writeFileSync(path.join(root, "public/cohortlens/architecture.svg"), `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`);
console.log(`Exported CohortLens vector figure: ${svg.length} bytes`);
