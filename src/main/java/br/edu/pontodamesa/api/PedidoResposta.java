package br.edu.pontodamesa.api;

import br.edu.pontodamesa.model.Pedido;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.ArrayList;

public record PedidoResposta(Long id, OffsetDateTime criadoEm, List<Item> itens, BigDecimal total) {
    public record Item(Long codigoProduto, String nome, int quantidade, BigDecimal precoUnitario, BigDecimal subtotal) { }
    public static PedidoResposta de(Pedido pedido) {
        List<Item> itens = new ArrayList<>();
        for (var item : pedido.getItens()) {
            itens.add(new Item(item.getCodigoProduto(), item.getNome(), item.getQuantidade(),
                item.getPrecoUnitario(), item.getSubtotal()));
        }
        return new PedidoResposta(pedido.getId(), pedido.getCriadoEm(), itens, pedido.getTotal());
    }
}
