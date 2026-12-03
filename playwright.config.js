import { defineConfig,devices } from '@playwright/test';
export default defineConfig({
  testDir:'./tests/browser', timeout:90000, expect:{timeout:15000}, workers:1,
  reporter:[['list'],['html',{open:'never'}]],
  use:{baseURL:process.env.EQ_BROWSER_URL||'http://127.0.0.1:4173',screenshot:'only-on-failure',trace:'retain-on-failure',launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:process.env.EQ_BROWSER_URL?undefined:{command:'npm run preview -- --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI,timeout:60000},
  projects:[{name:'desktop',testIgnore:/gestures/,use:{...devices['Desktop Chrome'],viewport:{width:1280,height:800}}},{name:'mobile',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}},{name:'webkit-touch',testMatch:/gestures/,use:{...devices['iPhone 13'],browserName:'webkit',launchOptions:{executablePath:undefined,args:[]}}}]
});
