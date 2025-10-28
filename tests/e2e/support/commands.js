// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This is will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })
import "cypress-localstorage-commands"

Cypress.Commands.add("createContact", (contact) => {
   cy.get('[data-cy=addNewContact]').click()
   if (contact.name) cy.get('[data-cy=name]').type(contact.name)
   if (contact.number) cy.get('[data-cy=number]').type(contact.number)
   if (contact.description) cy.get('[data-cy=description]').type(contact.description)
   cy.get('[data-cy=saveButton]').click()
});

Cypress.Commands.add("searchContact", (number) => {
   cy.get('.level-right input').type(number)
   cy.get('.level-right button.is-primary').click()
});

Cypress.Commands.add("getContact", (target) => {
   return cy.contains('.card', target)
});

Cypress.Commands.add("removeContact", (target) => {
   cy.getContact(target).find('[data-cy=btn-remove]').click()
});

Cypress.Commands.add("doLogin", (email, password) => {
   cy.visit('/')
   if (email) cy.get('input[name=email]').type(email)
   if (password) cy.get('input[name=password]').type(password)
   cy.get('#sigIn').click()
});

Cypress.Commands.add("loginAlert", (target) => {
   return cy.contains('.message-body', target)
});

Cypress.Commands.add("clickAddNewContactButton", () => {
   cy.get('[data-cy=addNewContact]').click()
});

Cypress.Commands.add("clickSaveButton", () => {
   cy.get('[data-cy=saveButton]').click()
});

Cypress.Commands.add('preserveSession', () => {
   Cypress.Cookies.preserveOnce('user_token');
});
