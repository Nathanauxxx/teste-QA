import { elements as el} from "./elements"
class Login{
    visit() {
        cy.visit('https://www.saucedemo.com/')
    }
    preencherCredenciais(){
     // Linha abaixo localiza o campo de usuário e digita o login "standard_user"
     cy.get(el.username).type('standard_user')
     // Linha abaixo localiza o campo de senha e digita a senha "secret_sauce"
     cy.get(el.password).type('secret_sauce')
     //ele clica no botao abaixo
     cy.get(el.loginButton).click()   
    }
}
export default new Login()