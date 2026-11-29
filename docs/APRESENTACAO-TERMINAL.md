# Apresentação pelo terminal

O projeto pode ser mostrado de duas formas: site no navegador ou menu de texto no terminal. A versão de terminal utiliza o mesmo PedidoService do backend para validar, calcular e salvar o pedido. Ela não depende de navegador ou de servidor HTTP.

## Como abrir

Com Java 21 instalado, dê dois cliques em `executar-terminal.cmd` na pasta do projeto. Aguarde aparecer o menu. O arquivo `executar.cmd` continua abrindo a versão web.

No terminal integrado do VS Code, aberto na pasta do projeto, execute:

```powershell
.\executar-terminal.cmd
```

Ou execute o Java diretamente:

```powershell
java -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8 -jar target/ponto-da-mesa-1.0.0.jar --spring.profiles.active=terminal
```

Se estiver começando pelo código-fonte e ainda não tiver o JAR, compile com:

```powershell
.\mvnw.cmd package
```

O script de terminal também compila se o JAR estiver ausente. A compilação inicial requer internet para dependências; o JAR pronto precisa somente do Java para rodar.

## Roteiro de demonstração

1. Escolha **1** para mostrar os produtos, códigos e preços.
2. Escolha **2**, informe código **101** e quantidade **2**.
3. Escolha **2**, informe código **301** e quantidade **1**.
4. Escolha **5** e explique: dois burgers de R$ 28,90 somam R$ 57,80; uma limonada custa R$ 9,00; o total é **R$ 66,80**.
5. Demonstre **3** para alterar a quantidade e **4** para remover um item. Depois monte novamente o exemplo de R$ 66,80.
6. Escolha **6**, confira o pedido e digite **S** para registrar. Mostre o número do pedido e o total devolvido pelo backend.
7. Escolha **5** para mostrar que o pedido em edição ficou vazio, pronto para uma nova compra.
8. Escolha **0** para sair.

## O que explicar no código

| Conceito da aula | Onde mostrar |
|---|---|
| Entrada | `lerInteiro()` recebe uma linha digitada e converte em número |
| Repetição do menu | `while` mantém as opções até escolher Sair |
| Escolha de operação | `switch` chama a ação da opção digitada |
| Decisão e validação | `if` verifica produto existente e quantidade de 1 a 99 |
| Organização dos itens | `quantidades` relaciona o código de cada produto com sua quantidade |
| Multiplicação e soma | `mostrarPedido()` percorre os itens e calcula os subtotais com BigDecimal |
| Backend compartilhado | `confirmarPedido()` chama `pedidos.criar()`, o mesmo serviço usado pelo site |
| Saída | `System.out` mostra cardápio, pedido, total e confirmação |

Comece por `src/main/java/br/edu/pontodamesa/terminal/RestauranteTerminal.java`. Depois mostre `PedidoService.java`, `ItemPedido.java` e `Pedido.java` para explicar como o servidor valida e calcula o pedido definitivo.

`@Profile("terminal")` ativa o menu somente nesse modo. A configuração `spring.main.web-application-type=none` inicia o backend sem abrir uma porta HTTP. O cardápio é preenchido antes da interação.

## Casos para demonstrar validação

- Digitar uma letra no menu: o programa pede um número inteiro.
- Tentar adicionar o produto 999: o programa informa que não existe.
- Informar quantidade 0, negativa ou maior que 99: a operação é recusada.
- Adicionar duas vezes o mesmo produto: as quantidades são somadas, respeitando o limite de 99.
- Tentar confirmar sem itens: o programa pede ao menos um item.
- Digitar N na confirmação: o pedido continua disponível para editar.

## Dados do modo terminal

O modo terminal grava seus pedidos em `data/restaurante-terminal`. O site usa `data/restaurante`. Essa separação permite executar as duas versões ao mesmo tempo e evita conflito entre bancos em arquivo. As regras Java são compartilhadas; os pedidos e sua numeração ficam separados. Itens ainda não confirmados ficam apenas na memória e são descartados ao sair. Não há integração com pagamento.
