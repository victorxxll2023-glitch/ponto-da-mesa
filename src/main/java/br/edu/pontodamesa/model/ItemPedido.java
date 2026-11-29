package br.edu.pontodamesa.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

/** Guarda o nome e o preço da compra mesmo se o cardápio mudar depois. */
@Embeddable
public class ItemPedido {
    @Column(nullable = false) private Long codigoProduto;
    @Column(nullable = false) private String nome;
    @Column(nullable = false) private int quantidade;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal precoUnitario;

    protected ItemPedido() { }
    public ItemPedido(Produto produto, int quantidade) {
        this.codigoProduto = produto.getCodigo();
        this.nome = produto.getNome();
        this.quantidade = quantidade;
        this.precoUnitario = produto.getPreco();
    }
    public Long getCodigoProduto() { return codigoProduto; }
    public String getNome() { return nome; }
    public int getQuantidade() { return quantidade; }
    public BigDecimal getPrecoUnitario() { return precoUnitario; }
    public BigDecimal getSubtotal() { return precoUnitario.multiply(BigDecimal.valueOf(quantidade)); }
}
