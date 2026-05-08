import Login from '../pages/login'


describe("Login",()=>{

    beforeEach(()=>{
       //arrange
        Login.visit()
    })
    it('Realizar login com sucesso',()=>{
        Login.preencherCredenciais()

        cy.url().should('eq','https://www.saucedemo.com/inventory.html')
    })
    it.only("realizar login informando credenciais invalidas",()=>{
         //arrange
        Login.visit()

        //act
         cy.get('[data-test="username"]').type('user.invalid')

        cy.get('[data-test=password]').type('senha')


        cy.get('[data-test="login-button"]').click()    

        //assert
        cy.get('[data-test="error"]')
        .should( 
            'contain.text',
            'Username and password do not match any user in this service'
        )
        cy.url().should('eq','https://www.saucedemo.com/')
    })
})