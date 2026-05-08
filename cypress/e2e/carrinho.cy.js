describe('carrinho', () => {

    beforeEach(() => {
        
        // arrange
        cy.visit('https://www.saucedemo.com/')

        // Linha abaixo localiza o campo de usuário e digita o login "standard_user"
        cy.get('[data-test="username"]').type('standard_user')

        // Linha abaixo localiza o campo de senha e digita a senha "secret_sauce"
        cy.get('[data-test="password"]').type('secret_sauce')

        // Ele clica no botão de login
        cy.get('[data-test="login-button"]').click()

    })

    it("adicionar produto ao carrinho com sucesso", () => {

        // action
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        // assert
        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '1')

        cy.get('#shopping_cart_container').click()

        cy.contains('Sauce Labs Backpack').should('be.visible')

    })

    it('remover produto do carrinho', () => {
        // Adiciona produto ao carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        cy.get('.shopping_cart_badge')
            .should('be.visible')

        // act
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()

        // assert
        cy.get('.shopping_cart_badge')
            .should('not.exist')
            cy.screenshot('produto-removido')

    })

})