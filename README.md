# Ponto da Mesa

Sistema de pedidos para lanchonete feito em Java para o trabalho de Lógica e Programação Algorítmica.

O cliente pode ver o cardápio, adicionar produtos, mudar as quantidades e confirmar o pedido. O programa calcula o total e salva os pedidos no banco de dados. Dá para usar pelo site ou pelo terminal.

## Tecnologias

Java 21, Spring Boot, H2 na execução local, PostgreSQL na versão online, HTML, CSS e JavaScript.

## Como executar

É preciso ter o Java 21 instalado. Na primeira execução, também é necessário ter internet para baixar as dependências.

Na pasta do projeto:

- Abra `executar.cmd` para iniciar o site. Depois, acesse http://localhost:8080.
- Abra `executar-terminal.cmd` para usar o menu de texto no terminal.

Para encerrar, pressione `Ctrl+C`.

## Acessar o site

[Abrir o Ponto da Mesa online](https://victorxxll2023-glitch.github.io/ponto-da-mesa/).

O visual fica no GitHub Pages e os pedidos são calculados e salvos pelo Java no Render. A primeira abertura pode demorar cerca de um minuto se o servidor estiver sem uso.

Para usar no computador, inicie o programa e abra [http://localhost:8080](http://localhost:8080).

## Testes

Para rodar os testes:

```powershell
.\mvnw.cmd test
```

## Trabalho

Aluno: Victor Hugo Justino da Silva

Professor: Renato Freire Correia

- [Documentação em Word](docs/Documentacao-do-projeto.docx)
- [Quadro do Trello](https://trello.com/b/4c9NwA7P/ponto-da-mesa-projeto-de-logica)
