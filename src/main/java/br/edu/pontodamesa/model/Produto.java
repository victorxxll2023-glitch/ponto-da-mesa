package br.edu.pontodamesa.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
public class Produto {
    @Id private Long codigo;
    @Column(nullable = false) private String nome;
    @Column(nullable = false) private String descricao;
    @Column(nullable = false) private String categoria;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal preco;

    protected Produto() { }
    public Produto(Long codigo, String nome, String descricao, String categoria, String preco) {
        this.codigo = codigo;
        this.nome = nome;
        this.descricao = descricao;
        this.categoria = categoria;
        this.preco = new BigDecimal(preco);
    }
    public Long getCodigo() { return codigo; }
    public String getNome() { return nome; }
    public String getDescricao() { return descricao; }
    public String getCategoria() { return categoria; }
    public BigDecimal getPreco() { return preco; }
}
