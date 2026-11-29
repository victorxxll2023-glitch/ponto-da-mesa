# Ponto da Mesa

Sistema de pedidos para lanchonete feito em Java para o trabalho de Lógica e Programação Algorítmica.

O cliente pode ver o cardápio, adicionar produtos, mudar as quantidades e confirmar o pedido. O programa calcula o total e salva os pedidos no banco de dados. Dá para usar pelo site ou pelo terminal.

## Tecnologias

Java 21, Spring Boot, H2, HTML, CSS e JavaScript.

## Como executar

É preciso ter o Java 21 instalado. Na primeira execução, também é necessário ter internet para baixar as dependências.

Na pasta do projeto:

- Abra `executar.cmd` para iniciar o site. Depois, acesse http://localhost:8080.
- Abra `executar-terminal.cmd` para usar o menu de texto no terminal.

Para encerrar, pressione `Ctrl+C`.

## Acessar o site

Depois de iniciar o programa, abra [http://localhost:8080](http://localhost:8080) no mesmo computador.

O site ainda não está hospedado na internet. O GitHub guarda o código do projeto. Para acessar pelo celular ou por outro computador, é preciso hospedar o site junto com o backend Java.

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
