#!/usr/bin/env node

const { program } = require('commander');
const { styleText } = require('node:util');
const { default: init } = require('../dist');

program
  .name('docusaurus-protobuffet-init')
  .version(require('../package.json').version)
  .usage('<command> [options]')
  .showHelpAfterError();

program
  .command('init')
  .argument('[siteName]', 'name of the site directory', 'test-project')
  .description('Initialize Docusaurus website with Protobuffet preset.')
  .action(async (siteName) => {
    try {
      await init(siteName);
    } catch (err) {
      console.error(styleText('red', err.stack));
      process.exitCode = 1;
    }
  });

if (!process.argv.slice(2).length) {
  program.outputHelp();
} else {
  program.parse(process.argv);
}
