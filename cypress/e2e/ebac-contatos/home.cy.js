describe('Agenda de contatos EBAC', function () {

  beforeEach(function () {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/');
  });

  it('Deve mudar as iniciais do primeiro contato para maiúsculas', function () {
    cy.contains('button', 'Editar').click();
    cy.get('input[placeholder="Nome"]')
      .invoke('val')
      .then(function (nomeOriginal) {
        var palavras = nomeOriginal.toLowerCase().split(' ');
        for (var i = 0; i < palavras.length; i++) {
          palavras[i] = palavras[i].charAt(0).toUpperCase() + palavras[i].slice(1);
        }
        var nomeFormatado = palavras.join(' ');
        cy.get('input[placeholder="Nome"]').clear().type(nomeFormatado);
        cy.get('button.alterar').click();
      });
    cy.get('ul li').first().should('contain.text', 'Gian Souza');
  });

  it('Deve incluir um novo contato na lista', function () {
    cy.get('input[placeholder="Nome"]').type('Anelise Pedroso');
    cy.get('input[placeholder="E-mail"]').type('email@dominio.com');
    cy.get('input[placeholder="Telefone"]').type('419999999999');
    cy.get('button[type="submit"]').click();
    cy.get('.contato').should('contain.text', 'Anelise Pedroso');
  });

  it('Deve remover o último contato da lista', function () {
    cy.get('.contato').then(function (contatosAntes) {
      var quantidadeAntes = contatosAntes.length;
      cy.get('.contato').last().find('.delete, button:contains("Deletar")').click();
      cy.get('.contato').should('have.length', quantidadeAntes - 1);
    });
  });

});