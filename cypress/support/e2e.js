// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Hide XHR/fetch entries in the Command Log to reduce noise.
Cypress.config('hideXHR', true)

// Fallback for Cypress versions where hideXHR is not honored.
Cypress.on('log:added', (log) => {
	if (log && (log.name === 'xhr' || log.name === 'fetch')) {
		log.set('displayName', '')
		log.set('message', '')
		log.set('consoleProps', null)
	}
})

// Import commands.js using ES2015 syntax:
import './commands'
import 'cypress-mochawesome-reporter/register'