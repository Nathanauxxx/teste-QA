const { defineConfig } = require("cypress");

module.exports = defineConfig({
  //gerador de relatorios
  reporter: 'cypress-multi-reporters',
  reporterOptions:{
    reporterEnabled: 'cypress-mochawesome-reporter,mocha-junit-reporter',
    mochaJUnitReporterReporterOptions: {
      mochaFile: 'cypress/reports/junit/test-results-[hash].xml',
    },
    cypressMochawesomeReporterReporterOptions: {
      charts:true,
      reportPageTitle: 'Relatorio de testes',
      embeddedScreenshets: true,
      inlineAssets: true,
      saveAllAttempts: false,
    }
  },
  chromeWebSecurity: false,
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      // implement node event listeners here
    },
  },
});
