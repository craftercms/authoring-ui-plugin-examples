// const babel = require('@rollup/plugin-babel');
// const typescript = require('rollup-plugin-typescript2');
const typescript = require('@rollup/plugin-typescript');
const commonjs = require('@rollup/plugin-commonjs');
const resolve = require('@rollup/plugin-node-resolve');
const json = require('@rollup/plugin-json');
const copy = require('rollup-plugin-copy');
// const { terser } = require('rollup-plugin-terser');
const replace = require('@rollup/plugin-replace');
const path = require('path');
// The preset is an ES module; from a CommonJS config, take its default export (Node 22+ can require ES modules).
const studio = require('@craftercms/vite-plugin-studio').default;

const extensions = ['.js', '.jsx', '.ts', '.tsx'];

const authoringPluginsRoot = path.resolve(__dirname, '../../authoring/static-assets/plugins/org/craftercms/examples');

function createConfig({ input, file, copyDest }) {
  return {
    context: 'this',
    input,
    output: [
      {
        file,
        format: 'es'
      }
    ],
    plugins: [
      // Reads the shared libraries (React, react-intl, react-redux, rxjs, MUI, emotion, @craftercms/studio-ui) from
      // Studio (craftercms.modules) and stamps the build.
      // Must come before resolve(); see @craftercms/vite-plugin-studio's README.
      studio(),
      json(),
      replace({
        preventAssignment: true,
        'process.env.NODE_ENV': JSON.stringify('production'),
        'import.meta.env.MODE': JSON.stringify('production')
      }),
      typescript({ tsconfig: './tsconfig.json', compilerOptions: { noEmit: false } }),
      // terser(),
      resolve({ extensions }),
      commonjs(),
      copy({
        hook: 'closeBundle',
        targets: [
          {
            // The build manifest (<file>.stamp.json) is installed beside the bundle: Studio reads it before
            // importing the plugin, and Plugin Management shows the build info from it.
            src: [file, `${file}.stamp.json`],
            dest: copyDest
          }
        ]
      })
    ]
  };
}

// One build per entry: in a single build, Rollup would move code the entries share into a chunk imported by relative
// path. Each entry is built alone until path-style plugin file URLs (craftersoftware/craftercms#9656).
module.exports = [
  createConfig({
    input: 'src/index.tsx',
    file: 'dist/index.js',
    copyDest: path.join(authoringPluginsRoot, 'library')
  }),
  createConfig({
    input: 'src/controls/apodControlPlugin.ts',
    file: 'dist/control/apod/index.js',
    copyDest: path.join(authoringPluginsRoot, 'control/apod')
  }),
  createConfig({
    input: 'src/dataSources/apodImagePlugin.ts',
    file: 'dist/datasource/apod-image/index.js',
    copyDest: path.join(authoringPluginsRoot, 'datasource/apod-image')
  })
];
