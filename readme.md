# 📓 EBAC Contacts - Agenda de Contatos com Testes E2E

Este é um projeto de uma Agenda de Contatos desenvolvido como parte do curso da EBAC. A aplicação permite o gerenciamento completo de contatos (Criar, Ler, Atualizar e Deletar) e conta com uma suite de testes de ponta a ponta (E2E) automatizados utilizando **Cypress**.

A arquitetura foi desenhada focando em componentização reutilizável, gerenciamento de estado global eficiente e estilização moderna.

---

## 🚀 Tecnologias Utilizadas

- **React** (com TypeScript)
- **Redux Toolkit** (Gerenciamento de estado global)
- **SASS / Styled Components** (Estilização da interface)
- **Cypress** (Testes de Integração E2E)

---

## 🧪 Testes Automatizados (Cypress)

O projeto inclui uma suite de testes automatizados que valida as principais regras de negócio e fluxos da aplicação. Os cenários cobertos são:

1. **Capitalização de Nomes (Formatador JS):** Simula a edição do primeiro contato da lista, captura o valor do input e força com que a primeira letra de cada nome seja maiúscula (Title Case), salvando a alteração em seguida.
2. **Inclusão de Contatos:** Valida o preenchimento dos campos `Nome`, `E-mail` e `Telefone`, submete o formulário e garante que o novo contato foi renderizado na tela.
3. **Remoção de Contatos:** Localiza dinamicamente o último contato da lista, realiza a exclusão e valida se a quantidade total de itens foi reduzida corretamente.
