describe('Hooks',()=>{
    before(()=>{
        cy.log('execute somente antes de todos os testes')
    })
})
before(() => {
    cy.log('executa antes de todos os testes')
})
afterEach(()=>{
    cy.log('execute apos cada um dos testes')
})
after(()=>{
    cy.log("executa somente apos todos os testes")
})
it('Test 1', () => {
    cy.log("execução do teste1 ***")
})
it('Test 2', () => {
    cy.log("execução do teste2 ***")
})
it('Test 3', () => {
    cy.log("execução do teste3 ***")
})
