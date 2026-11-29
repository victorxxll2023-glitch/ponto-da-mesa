# Verificação da versão de entrega

Data: 28/11/2026. Ambiente: Windows 11 e Java 21.

## Backend

O comando `mvn -B -ntp package` concluiu com sucesso. Foram executados **20 testes**, sem falhas, erros ou testes ignorados. O arquivo `src/test/java/br/edu/pontodamesa/RestauranteApiTest.java` contém os cenários. Os três testes adicionais verificam a origem permitida do Pages, a rejeição de outra origem e o endpoint de status.

Foram verificados: cardápio com nove produtos; cálculo de R$ 66,80; consulta do pedido salvo; rejeição de quantidades zero, negativas, acima do limite, fracionárias, nulas e textuais; pedido sem itens válidos; produto inexistente sem gravação parcial; soma de códigos repetidos; limite após agrupamento; consulta de pedido inexistente; entrega do HTML.

O teste do total também envia um preço e um total adulterados. O servidor utiliza os valores cadastrados e retorna o resultado correto.

## Interface

Fluxo verificado no Microsoft Edge automatizado:

- Cardápio completo e filtro de bebidas.
- Botão de confirmação desabilitado com carrinho vazio.
- Adicionar e aumentar a quantidade do burger.
- Adicionar, aumentar, diminuir e remover a limonada.
- Conferir os totais de R$ 66,80, R$ 75,80 e R$ 57,80.
- Confirmar e conferir os itens e o total retornados pelo Java.
- Iniciar um novo pedido com o carrinho vazio.
- Simular falha no envio e verificar que o carrinho permanece disponível.
- Simular falha no carregamento do cardápio e recuperar com Tentar novamente.
- Usar a aplicação em tela de 390 por 844 pixels, sem rolagem horizontal, e confirmar um pedido.

Não foram identificados erros de JavaScript no fluxo desktop. As imagens de demonstração ficam em `docs/imagens/`.

## Detalhes de interação

- O botão mostra “Adicionado ✓” por um instante e volta a “Adicionar +”. No celular, o botão compacto mostra um ✓.
- A quantidade alterada e o total recebem um destaque breve, sem animar os demais itens.
- Ao remover um produto, ele sai suavemente e os itens seguintes ocupam o espaço. Adicionar novamente durante a saída manteve o pedido correto; os elementos temporários foram removidos depois da animação.
- A confirmação desenha o ✓ e mostra as linhas do recibo e o total em sequência. O pedido de dois burgers e uma limonada foi confirmado por R$ 66,80 no computador e na tela pequena, com as fotos dos dois produtos.
- A barra de tempo marca cinco segundos entre as trocas do carrossel. A troca continua com o mouse sobre a imagem e com o foco nas setas. As fotos flutuam verticalmente em um ciclo de 3,6 segundos, com deslocamento de 14 pixels. A próxima foto é carregada antecipadamente. O funcionamento foi conferido no Pages, sem erros de JavaScript.
- Na tela pequena, a largura do conteúdo e a largura disponível ficaram iguais em 387 pixels, sem rolagem lateral da página. Não apareceram erros de JavaScript no fluxo verificado.

## Animações do cardápio

Foram acrescentados a entrada dos produtos ao rolar a página, a linha deslizante das categorias, os efeitos das fotos ao passar o mouse, a flutuação das fotos em destaque, a resposta dos botões ao clique, o destaque da sacola, a animação do pedido vazio, o brilho do botão de confirmação e os pontos decorativos na confirmação. O botão de envio mostra um indicador enquanto o pedido é registrado. Os efeitos ficam em efeitos.js e redesign.css.

No navegador, foram conferidas trocas rápidas entre Todos, Lanches, Porções e Bebidas, a seleção de produtos após a troca e a confirmação de R$ 66,80. Na tela pequena, os filtros, o botão compacto e a confirmação de uma limonada de R$ 9,00 funcionaram com a página em 387 pixels, sem rolagem lateral. As fotos estavam carregadas e não apareceram erros de JavaScript. Remover o último produto mostrou o pedido vazio e desabilitou a confirmação.

## Persistência e execução

Um pedido de R$ 66,80 foi criado pela interface. A aplicação foi encerrada e iniciada novamente, e o mesmo pedido foi consultado com o valor preservado no banco H2 em arquivo.

O Maven Wrapper também gerou o JAR com sucesso. A execução pelo arquivo JAR foi conferida localmente.

## Modo terminal

A versão com menu de texto foi adicionada usando o mesmo PedidoService do site. O fluxo automatizado verificou o cardápio de nove produtos, o pedido confirmado de R$ 66,80, alteração e remoção de itens, cancelamento da confirmação, pedido vazio, produto inexistente, entradas textuais, opção inválida e quantidades fora do intervalo, inclusive a soma acima de 99. Os 17 testes do backend web foram executados novamente e passaram. Evidências em referencias/verificacao-terminal.json e referencias/saida-terminal-teste.txt. O roteiro para apresentação está em APRESENTACAO-TERMINAL.md.

## GitHub

Repositório público: https://github.com/victorxxll2023-glitch/ponto-da-mesa.

## Conferências que dependem do aluno

- Executar o projeto na máquina que será usada na apresentação.
- Ensaiar a explicação e a demonstração.
- Conferir o horário e o formato final de entrega com o professor.

Essas atividades externas não foram marcadas como realizadas. O sistema não inclui login, processamento de pagamento, entrega ou controle da cozinha.

## Trello

Quadro criado e conferido: https://trello.com/b/4c9NwA7P/ponto-da-mesa-projeto-de-logica.

As quatro listas estão na ordem A fazer, Em andamento, Em revisão e Concluído. Os 13 cartões têm descrição e estão atribuídos à conta victorhugojustino1, de Victor Hugo Justino da Silva. Dez estão concluídos e três permanecem pendentes. O quadro permite leitura pública pelo link; a edição fica restrita aos membros.
