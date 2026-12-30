const {defineConfig}=require('@playwright/test');
// Use the installed Chrome or Edge channel only when the instructor requests it.
const channel = process.env.SHOP_BROWSER;
if (channel && !['chrome', 'msedge'].includes(channel)) throw Error('Choose chrome, msedge or unset SHOP_BROWSER for Chromium.');
module.exports=defineConfig({
  testDir: __dirname,
  testMatch: '**/*.spec.js',
  retries: 0, workers: 1, reporter: 'list', timeout: 20000,
  use: { baseURL:'http://127.0.0.1:3000', browserName:'chromium',
    ...(channel ? {channel} : {}), trace:'off', screenshot:'off' }
});
