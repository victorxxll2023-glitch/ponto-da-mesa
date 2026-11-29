# Entendendo o Ponto da Mesa

Este guia serve para estudar o que foi implementado e apresentar com suas próprias palavras. Rode o programa e acompanhe cada parte no código antes da entrega.

## O caminho de um pedido

1. O navegador abre o `index.html`.
2. O `app.js` faz uma requisição `GET /api/cardapio` ao Java.
3. O `RestauranteController` busca os produtos no banco e devolve uma lista em JSON.
4. O usuário adiciona produtos. O JavaScript mantém os códigos e as quantidades no carrinho.
5. Ao confirmar, o navegador envia `POST /api/pedidos` com esses códigos e quantidades.
6. O `PedidoService` verifica os produtos e busca seus preços no banco.
7. Cada `ItemPedido` multiplica preço por quantidade. O `Pedido` soma os subtotais.
8. O `PedidoRepository` salva o pedido no H2.
9. O Java devolve o número e os valores. O navegador mostra a confirmação.

## As classes principais

### Produto

Representa algo do cardápio. Tem código, nome, descrição, categoria e preço. Exemplo: código 101, Burger da casa, preço 28,90. A anotação `@Entity` informa que o objeto será armazenado em uma tabela. `@Id` marca o identificador.

### ItemPedido

Representa um produto dentro de um pedido. Guarda o código, o nome, o preço na hora da compra e a quantidade. O método `getSubtotal()` faz:

```text
subtotal = preço unitário × quantidade
```

O preço é copiado para preservar o valor daquela compra se o cardápio mudar no futuro.

### Pedido

Representa a compra completa. Tem número, data, lista de itens e total. O construtor começa com total zero e usa um `for` para adicionar o subtotal de cada item. O banco gera o número automaticamente.

### PedidoService

Reúne as regras. Usa um mapa para somar quantidades quando o mesmo código aparece mais de uma vez na requisição. Depois percorre os códigos, verifica o limite de 99, busca o produto e monta os itens. Por fim, salva o pedido.

`@Transactional` faz a operação funcionar como uma unidade: uma falha de validação impede que parte do pedido seja salva. `orElseThrow` indica o erro que deve ocorrer se o produto ou pedido não existir.

### RestauranteController

É a porta de entrada das requisições HTTP. `@GetMapping` trata consultas e `@PostMapping` trata o envio do novo pedido. O controller chama o service para executar as regras.

### Repositories

São interfaces que estendem `JpaRepository`. O Spring fornece operações como `findById`, `findAll` e `save`. Por isso não escrevemos os comandos SQL dessas operações.

### NovoPedido e PedidoResposta

São `records`, um recurso do Java para transportar dados. `NovoPedido` representa os códigos e as quantidades recebidos; `PedidoResposta` representa os dados enviados na confirmação. Um record oferece os métodos de leitura automaticamente, como `entrada.itens()`.

`@NotEmpty` exige pelo menos um item. `@Min` e `@Max` limitam a quantidade. `@Valid` manda verificar também os itens dentro da lista. Não é necessário decorar as anotações: entenda o que cada uma valida.

## Por que BigDecimal

Valores monetários precisam de contas decimais exatas. O Java usa `BigDecimal`, criado a partir de texto como `"28.90"`. Com ele, `multiply` multiplica e `add` soma. Não usamos `double` para calcular o total no backend.

No navegador, o resumo soma centavos inteiros. Mesmo assim, o valor definitivo é o que o Java recalcula e retorna.

## HTML CSS e JavaScript

- `index.html` organiza o cardápio, o resumo e a janela de confirmação.
- `abertura.js` controla uma abertura de 3 segundos. O CSS desenha os traços e revela o nome com movimentos sobrepostos. No último segundo, o JavaScript mede a posição da marca no cabeçalho e anima o símbolo e o nome até lá, enquanto o site aparece. A abertura fecha automaticamente, sem botão de pular; a preferência de movimento reduzido dispensa a animação.
- `vitrine.js` alterna os destaques com os mesmos nomes e preços recebidos do Java. O temporizador passa para o próximo produto, e as setas semitransparentes nas laterais da imagem permitem voltar e avançar. A passagem é suspensa enquanto o mouse ou o foco está na vitrine. As imagens são carregadas antes da transição para evitar uma área vazia.
- `redesign.css` define cores, tamanhos e adaptação para telas menores.
- `app.js` faz as requisições com `fetch`, controla as quantidades e atualiza a página.
- `renderProducts()` mostra os produtos da categoria selecionada.
- Cada produto usa a imagem local `/assets/produtos/CODIGO.webp`. Por exemplo, `101.webp` corresponde ao Burger da casa. A imagem é ilustrativa e não altera o preço ou o cálculo do pedido.
- `renderCart()` mostra os itens escolhidos e o total provisório.
- `submitOrder()` envia o pedido e apresenta o resultado calculado no servidor.
- `flyToOrderItem()` cria uma cópia temporária da imagem, localiza a miniatura do mesmo código em Seu pedido e anima a cópia até ela. O `for` monta os pontos de um arco. O pedido é atualizado imediatamente; a animação é apenas visual e sua cópia é removida no fim. A miniatura recebe um pequeno destaque na chegada. No celular o destino continua sendo a miniatura do produto, mesmo quando ela está abaixo da área visível. Com movimento reduzido ou usando o teclado, o efeito é dispensado.
- `async` e `await` permitem esperar a resposta do Java sem travar a página.
- `Map` relaciona cada código de produto com sua quantidade.
- `textContent` mostra o texto recebido sem interpretá-lo como HTML.

## Onde aparecem os assuntos de lógica

| Assunto | Exemplo no projeto |
|---|---|
| Entrada | Código do produto e quantidade |
| Variáveis | Preço, quantidade, subtotal e total |
| Sequência | Validar, calcular, salvar e mostrar |
| Decisão | Se produto não existe, devolver erro |
| Repetição | Percorrer os itens do pedido com `for` |
| Saída | Lista de itens e total a pagar |
| Testes | Conferir valores corretos e entradas inválidas |

## Ensaio de apresentação de aproximadamente cinco minutos

1. Explique o problema: organizar pedidos e calcular valores sem fazer a soma manualmente.
2. Mostre o cardápio com código, nome e preço.
3. Adicione dois burgers e uma limonada. Explique `28,90 × 2 + 9,00 = 66,80`.
4. Altere uma quantidade e remova um item para demonstrar os controles.
5. Monte novamente o exemplo de R$ 66,80 e confirme.
6. Mostre o número do pedido e o total retornado pelo Java.
7. Abra `Pedido.java` e `ItemPedido.java` para explicar o `for` e a multiplicação.
8. Mostre os requisitos, o fluxograma, os testes e a organização no Trello e GitHub.

## Perguntas para conferir se você entendeu

- O que acontece se a quantidade for zero?
- De onde vem o preço usado para salvar o pedido?
- Por que o carrinho no navegador não substitui o banco de dados?
- O que o `for` faz no cálculo do total?
- O que muda se o mesmo produto vier duas vezes no pedido?
- Onde ficam os pedidos depois de fechar o programa?

Se não conseguir responder alguma delas, volte ao arquivo correspondente e teste o comportamento. Ajuste nomes, textos e apresentação ao que o grupo realmente compreendeu e realizou.
