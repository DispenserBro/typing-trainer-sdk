import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);

const rootModule = require(join(root, 'dist', 'index.js'));
const libraryModule = require(join(root, 'dist', 'library.js'));
const nodeModule = require(join(root, 'dist', 'node.js'));
const packageRootModule = require('@typing-trainer/sdk');

if (typeof rootModule.defineModManifest !== 'function') {
  throw new Error('Root CJS export does not expose defineModManifest.');
}

if (typeof packageRootModule.defineModManifest !== 'function') {
  throw new Error('Package self-reference CJS export does not expose defineModManifest.');
}

if (typeof libraryModule.createModLibraryEntry !== 'function') {
  throw new Error('Library CJS export does not expose createModLibraryEntry.');
}

if (typeof nodeModule.writeLibraryEntry !== 'function') {
  throw new Error('Node CJS export does not expose writeLibraryEntry.');
}

const esmRoot = await import(pathToFileURL(join(root, 'dist', 'index.js')).href);
const esmNode = await import(pathToFileURL(join(root, 'dist', 'node.js')).href);
const esmPackageRoot = await import('@typing-trainer/sdk');

if (typeof esmRoot.default?.defineModManifest !== 'function') {
  throw new Error('Root ESM import does not expose defineModManifest via CJS interop default.');
}

if (
  typeof esmPackageRoot.defineModManifest !== 'function'
  || typeof esmPackageRoot.default?.defineModManifest !== 'function'
) {
  throw new Error('Package self-reference ESM import does not expose defineModManifest.');
}

if (typeof esmNode.default?.writeLibraryEntry !== 'function') {
  throw new Error('Node ESM import does not expose writeLibraryEntry via CJS interop default.');
}

const rootBundle = readFileSync(join(root, 'dist', 'index.js'), 'utf8');
if (rootBundle.includes("require('./node')") || rootBundle.includes('require("./node")')) {
  throw new Error('Root entrypoint must not import the Node-only helper.');
}

if (rootBundle.includes("require('fs')") || rootBundle.includes('require("fs")')) {
  throw new Error('Root entrypoint must not import fs.');
}

console.log('SDK smoke checks passed.');
