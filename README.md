# Ponto da Mesa

Sistema de pedidos para restaurante, desenvolvido como projeto de Lógica e Programação Algorítmica. O cliente consulta o cardápio, escolhe itens e quantidades e confirma o pedido. O Java calcula o valor final e salva no banco H2.

## Como executar no Windows

Você pode apresentar o projeto no **site** ou no **terminal**:

- `executar.cmd`: versão web, com o cardápio no navegador.
- `executar-terminal.cmd`: menu de texto com cardápio, itens, quantidades, total e confirmação, usando o mesmo backend Java.

Para a demonstração sem frontend, siga `docs/APRESENTACAO-TERMINAL.md`. Os dois modos usam bancos locais separados e podem ser executados ao mesmo tempo.

### Versão web

1. Tenha o JDK 21 instalado. Confira no terminal com `java -version`.
2. Na pasta deste projeto, dê dois cliques em `executar.cmd`.
3. Aguarde aparecer `Started RestauranteApplication` no terminal.
4. Abra [http://localhost:8080](http://localhost:8080).
5. Para encerrar, pressione `Ctrl+C` no terminal.

Na primeira execução pelo Maven, é necessária internet para baixar as dependências. Se o arquivo `target/ponto-da-mesa-1.0.0.jar` já estiver presente, o script usa o JAR e só precisa do Java. Os arquivos HTML devem ser acessados pelo endereço acima, pois dependem da API Java.

### Pelo terminal

```powershell
.\mvnw.cmd spring-boot:run
```

### Testar e gerar a aplicação

```powershell
.\mvnw.cmd clean package
java -jar target/ponto-da-mesa-1.0.0.jar
```

Se a porta 8080 estiver ocupada, encerre a outra aplicação ou use:

```powershell
java -jar target/ponto-da-mesa-1.0.0.jar --server.port=8081
```

Neste caso, acesse `http://localhost:8081`.

## O que o sistema faz

- Exibe código, nome, descrição e preço de nove produtos.
- Filtra o cardápio por categoria.
- Adiciona, remove e altera quantidades de 1 a 99 por produto.
- Mostra o subtotal de cada item e o total do pedido.
- Valida o pedido e recalcula os preços no Java.
- Salva o pedido e exibe número, data, quantidades e valor final.
- Consulta pedidos pela API, usando o número recebido na confirmação.

O cardápio inicial é cadastrado automaticamente na primeira execução. Não há tela de cadastro de produtos, login, entrega, integração com pagamentos ou acompanhamento de preparo. A confirmação registra o pedido; o pagamento é presencial.

## Organização

```text
src/main/java/br/edu/pontodamesa/
  RestauranteApplication.java  inicia o programa
  model/                       produto, pedido e item
  repository/                  acesso ao banco de dados
  service/                     regras e criação do pedido
  api/                         rotas, entrada, resposta e erros
  config/                      cardápio inicial
src/main/resources/static/     HTML, CSS e JavaScript
src/test/                     testes automatizados
docs/                         documentação e guia de apresentação
```

Os pedidos ficam em `data/`, na pasta em que o programa é iniciado. Encerre o programa antes de fazer backup dessa pasta. Os testes usam outro banco, em memória, sem alterar os pedidos da aplicação.

## Rotas

| Método | Caminho | Finalidade |
|---|---|---|
| GET | `/api/cardapio` | Lista o cardápio |
| POST | `/api/pedidos` | Valida e registra o pedido |
| GET | `/api/pedidos/{id}` | Consulta um pedido |

Exemplo de corpo para `POST /api/pedidos`:

```json
{"itens":[{"codigoProduto":101,"quantidade":2},{"codigoProduto":301,"quantidade":1}]}
```

Resultado esperado: dois burgers de R$ 28,90 e uma limonada de R$ 9,00, totalizando **R$ 66,80**. Preços enviados pelo navegador não são usados no cálculo do Java.

## Documentação e entrega

- `docs/Documentacao-do-projeto.docx`: documentação editável no Word.
- `docs/GUIA-DE-ESTUDO.md`: explicação do código e roteiro da apresentação.
- `docs/TRELLO.md`: link do quadro e situação das tarefas do projeto.
- `docs/VERIFICACAO.md`: resultado da validação desta versão.

Antes de entregar, confira os dados de identificação no Word, revise os requisitos com o professor e ensaie a demonstração.

## Trello

Quadro público: [Ponto da Mesa — Projeto de Lógica](https://trello.com/b/4c9NwA7P/ponto-da-mesa-projeto-de-logica).

O quadro tem as listas A fazer, Em andamento, Em revisão e Concluído. Os 13 cartões estão atribuídos a Victor Hugo Justino da Silva. São 10 tarefas concluídas e 3 pendentes: testar no computador da apresentação, preparar a apresentação e entregar o trabalho.

## GitHub

Repositório do projeto: [ponto-da-mesa](https://github.com/victorxxll2023-glitch/ponto-da-mesa).

Para baixar o código:

```powershell
git clone https://github.com/victorxxll2023-glitch/ponto-da-mesa.git
cd ponto-da-mesa
```

O `.gitignore` mantém o banco local, os logs, os arquivos temporários e os arquivos de compilação fora do repositório.

Para enviar alterações depois de editar os arquivos:

```powershell
git add .
git commit -m "Atualiza o projeto"
git push
```

## Referências

- Material da disciplina: *AULA 10 - Lógica*, projeto 5, Sistema de pedidos para restaurante.
- [Documentação do Spring Boot](https://docs.spring.io/spring-boot/3.5/index.html).
- [Documentação do H2](https://www.h2database.com/html/main.html).

Aplicação preparada para execução e demonstração local em `127.0.0.1`.

## Identidade e animações

A identidade de lanchonete usa fontes locais Barlow, logo vetorial própria e fotografia ilustrativa. O CSS está em `src/main/resources/static/redesign.css`. A entrada usa keyframes e respeita movimento reduzido. O botão principal adapta o efeito Pan da Codrops. Fontes, licenças e decisões estão em `docs/PESQUISA-FRONTEND.md`.

## Identificação acadêmica

Aluno: **Victor Hugo Justino da Silva**. Professor: **Renato Freire Correia**. Projeto individual: planejamento, frontend, backend Java, banco, testes, documentação e apresentação sob responsabilidade do aluno.
