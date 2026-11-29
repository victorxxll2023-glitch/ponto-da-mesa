package br.edu.pontodamesa.terminal;

import br.edu.pontodamesa.api.NovoPedido;
import br.edu.pontodamesa.api.PedidoResposta;
import br.edu.pontodamesa.model.Produto;
import br.edu.pontodamesa.repository.ProdutoRepository;
import br.edu.pontodamesa.service.PedidoService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.annotation.Order;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Scanner;

/** Menu de console: usa os mesmos produtos e serviço de pedidos do site. */
@Component
@Profile("terminal")
@Order(2)
public class RestauranteTerminal implements CommandLineRunner {
    private final ProdutoRepository produtos;
    private final PedidoService pedidos;
    private final Map<Long, Integer> quantidades = new LinkedHashMap<>();
    private final Scanner teclado = new Scanner(System.in, StandardCharsets.UTF_8);
    private final NumberFormat moeda = NumberFormat.getCurrencyInstance(Locale.forLanguageTag("pt-BR"));

    public RestauranteTerminal(ProdutoRepository produtos, PedidoService pedidos) {
        this.produtos = produtos;
        this.pedidos = pedidos;
    }

    @Override
    public void run(String... args) {
        System.out.println("\nPONTO DA MESA - VERSÃO TERMINAL");
        System.out.println("Monte seu pedido informando o código e a quantidade.");
        boolean continuar = true;
        while (continuar) {
            System.out.println("\n1 - Mostrar cardápio");
            System.out.println("2 - Adicionar item");
            System.out.println("3 - Alterar quantidade");
            System.out.println("4 - Remover item");
            System.out.println("5 - Mostrar pedido e total");
            System.out.println("6 - Confirmar pedido");
            System.out.println("0 - Sair");
            Integer opcao = lerInteiro("Escolha uma opção: ");
            if (opcao == null) break;
            switch (opcao) {
                case 1: mostrarCardapio(); break;
                case 2: adicionarItem(); break;
                case 3: alterarQuantidade(); break;
                case 4: removerItem(); break;
                case 5: mostrarPedido(); break;
                case 6: confirmarPedido(); break;
                case 0: continuar = false; break;
                default: System.out.println("Opção inválida. Escolha uma opção do menu.");
            }
        }
        System.out.println("Programa encerrado. Itens não confirmados não foram gravados.");
    }

    private Integer lerInteiro(String mensagem) {
        while (true) {
            System.out.print(mensagem);
            if (!teclado.hasNextLine()) return null;
            String entrada = teclado.nextLine().trim();
            try {
                return Integer.parseInt(entrada);
            } catch (NumberFormatException erro) {
                System.out.println("Digite um número inteiro válido.");
            }
        }
    }

    private boolean quantidadeValida(int quantidade) {
        if (quantidade < 1 || quantidade > 99) {
            System.out.println("A quantidade deve estar entre 1 e 99.");
            return false;
        }
        return true;
    }

    private void mostrarCardapio() {
        System.out.println("\nCARDÁPIO");
        System.out.printf("%-7s %-27s %s%n", "Código", "Produto", "Preço");
        for (Produto produto : produtos.findAll(Sort.by("codigo"))) {
            System.out.printf("%-7d %-27s %s%n", produto.getCodigo(), produto.getNome(), moeda.format(produto.getPreco()));
        }
    }

    private void adicionarItem() {
        Integer codigo = lerInteiro("Código do produto: ");
        if (codigo == null) return;
        Produto produto = produtos.findById(codigo.longValue()).orElse(null);
        if (produto == null) {
            System.out.println("Produto não encontrado.");
            return;
        }
        System.out.println(produto.getNome() + " - " + moeda.format(produto.getPreco()));
        Integer quantidade = lerInteiro("Quantidade a adicionar: ");
        if (quantidade == null || !quantidadeValida(quantidade)) return;
        int quantidadeAtual = quantidades.getOrDefault(produto.getCodigo(), 0);
        int novaQuantidade = quantidadeAtual + quantidade;
        if (!quantidadeValida(novaQuantidade)) return;
        quantidades.put(produto.getCodigo(), novaQuantidade);
        System.out.println("Item adicionado. Quantidade no pedido: " + novaQuantidade);
    }

    private void alterarQuantidade() {
        Integer codigo = lerInteiro("Código do item no pedido: ");
        if (codigo == null) return;
        if (!quantidades.containsKey(codigo.longValue())) {
            System.out.println("Esse produto não está no pedido.");
            return;
        }
        Integer quantidade = lerInteiro("Nova quantidade: ");
        if (quantidade == null || !quantidadeValida(quantidade)) return;
        quantidades.put(codigo.longValue(), quantidade);
        System.out.println("Quantidade atualizada.");
    }

    private void removerItem() {
        Integer codigo = lerInteiro("Código do item a remover: ");
        if (codigo == null) return;
        if (quantidades.remove(codigo.longValue()) == null) {
            System.out.println("Esse produto não está no pedido.");
        } else {
            System.out.println("Item removido.");
        }
    }

    private void mostrarPedido() {
        if (quantidades.isEmpty()) {
            System.out.println("O pedido está vazio.");
            return;
        }
        System.out.println("\nSEU PEDIDO");
        BigDecimal total = BigDecimal.ZERO;
        for (Map.Entry<Long, Integer> item : quantidades.entrySet()) {
            Produto produto = produtos.findById(item.getKey()).orElseThrow();
            BigDecimal subtotal = produto.getPreco().multiply(BigDecimal.valueOf(item.getValue()));
            total = total.add(subtotal);
            System.out.printf("%d x %s | %s cada | Subtotal: %s%n", item.getValue(), produto.getNome(),
                moeda.format(produto.getPreco()), moeda.format(subtotal));
        }
        System.out.println("Total do pedido: " + moeda.format(total));
    }

    private void confirmarPedido() {
        if (quantidades.isEmpty()) {
            System.out.println("Adicione pelo menos um item antes de confirmar.");
            return;
        }
        mostrarPedido();
        System.out.print("Confirmar e registrar o pedido? (S/N): ");
        if (!teclado.hasNextLine()) return;
        if (!teclado.nextLine().trim().equalsIgnoreCase("S")) {
            System.out.println("Confirmação cancelada. O pedido continua disponível para editar.");
            return;
        }
        ArrayList<NovoPedido.Item> itens = new ArrayList<>();
        for (Map.Entry<Long, Integer> item : quantidades.entrySet()) {
            itens.add(new NovoPedido.Item(item.getKey(), item.getValue()));
        }
        try {
            // O mesmo serviço usado pelo site valida, recalcula e grava o pedido.
            PedidoResposta pedido = pedidos.criar(new NovoPedido(itens));
            System.out.println("\nPEDIDO CONFIRMADO #" + pedido.id());
            for (PedidoResposta.Item item : pedido.itens()) {
                System.out.printf("%d x %s - %s%n", item.quantidade(), item.nome(), moeda.format(item.subtotal()));
            }
            System.out.println("Total registrado: " + moeda.format(pedido.total()));
            System.out.println("Pagamento no balcão. O pedido foi salvo no banco do terminal.");
            quantidades.clear();
        } catch (ResponseStatusException erro) {
            System.out.println("Não foi possível confirmar: " + erro.getReason());
        }
    }
}
