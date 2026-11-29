package br.edu.pontodamesa.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.util.List;

@Entity
public class Pedido {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private OffsetDateTime criadoEm;
    @ElementCollection
    @CollectionTable(name = "pedido_itens", joinColumns = @JoinColumn(name = "pedido_id"))
    @OrderColumn(name = "posicao")
    private List<ItemPedido> itens;
    @Column(nullable = false, precision = 12, scale = 2) private BigDecimal total;

    protected Pedido() { }
    public Pedido(List<ItemPedido> itens) {
        this.itens = List.copyOf(itens);
        this.criadoEm = OffsetDateTime.now(ZoneId.of("America/Sao_Paulo"));
        this.total = BigDecimal.ZERO;
        for (ItemPedido item : itens) {
            this.total = this.total.add(item.getSubtotal());
        }
    }
    public Long getId() { return id; }
    public OffsetDateTime getCriadoEm() { return criadoEm; }
    public List<ItemPedido> getItens() { return itens; }
    public BigDecimal getTotal() { return total; }
}
