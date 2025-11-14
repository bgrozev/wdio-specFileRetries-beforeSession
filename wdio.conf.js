exports.config = {
    runner: 'local',
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],
    maxInstances: 10,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: ['--headless', '--disable-gpu', '--disable-dev-shm-usage']
        }
    }],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    //specFileRetries: 1,

    beforeSession: function (config, capabilities, specs) {
        console.log('beforeSession hook: Starting WebDriver session');
        console.log('Browser:', capabilities.browserName);
        console.log('Specs to run:', specs);
        if (specs[0].indexOf('retry') > -1) {
          config.specFileRetries = 2;
        }
    }
}
