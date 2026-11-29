package br.edu.pontodamesa.service;

import br.edu.pontodamesa.api.*;
import br.edu.pontodamesa.model.*;
import br.edu.pontodamesa.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class PedidoService {
    private final ProdutoRepository produtos;
    private final PedidoRepository pedidos;

    public PedidoService(ProdutoRepository produtos, PedidoRepository pedidos) {
        this.produtos = produtos;
        this.pedidos = pedidos;
    }

    @Transactional
    public PedidoResposta criar(NovoPedido entrada) {
        // Unifica códigos repetidos para aplicar o limite por produto.
        Map<Long, Integer> quantidades = new LinkedHashMap<>();
        for (NovoPedido.Item item : entrada.itens()) {
            int quantidadeAnterior = quantidades.getOrDefault(item.codigoProduto(), 0);
            quantidades.put(item.codigoProduto(), quantidadeAnterior + item.quantidade());
        }
        var itens = new ArrayList<ItemPedido>();
        for (var item : quantidades.entrySet()) {
            if (item.getValue() > 99) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A quantidade máxima por produto é 99.");
            }
            Produto produto = produtos.findById(item.getKey()).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.BAD_REQUEST, "Produto " + item.getKey() + " não encontrado."));
            // O valor vem do banco, nunca de um preço enviado pelo navegador.
            itens.add(new ItemPedido(produto, item.getValue()));
        }
        return PedidoResposta.de(pedidos.save(new Pedido(itens)));
    }

    @Transactional(readOnly = true)
    public PedidoResposta consultar(Long id) {
        return PedidoResposta.de(pedidos.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido não encontrado.")));
    }
}
