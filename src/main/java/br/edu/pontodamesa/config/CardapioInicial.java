package br.edu.pontodamesa.config;

import br.edu.pontodamesa.model.Produto;
import br.edu.pontodamesa.repository.ProdutoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import java.util.List;

@Configuration
public class CardapioInicial {
    @Bean
    @Order(1)
    CommandLineRunner cadastrarCardapio(ProdutoRepository produtos) {
        return args -> {
            if (produtos.count() > 0) return;
            produtos.saveAll(List.of(
                new Produto(101L, "Burger da casa", "Pão macio, burger de 160 g, queijo, alface e molho da casa.", "Lanches", "28.90"),
                new Produto(102L, "Frango crocante", "Frango empanado, queijo, salada e maionese de ervas.", "Lanches", "26.50"),
                new Produto(103L, "Burger da horta", "Burger de grão-de-bico, rúcula, tomate e molho de iogurte.", "Lanches", "25.90"),
                new Produto(201L, "Batata douradinha", "Porção de batatas fritas com sal e alecrim.", "Porções", "16.00"),
                new Produto(202L, "Anéis de cebola", "Porção crocante com maionese da casa para acompanhar.", "Porções", "18.00"),
                new Produto(301L, "Limonada da casa", "Limão espremido na hora. Copo de 400 ml.", "Bebidas", "9.00"),
                new Produto(302L, "Suco de laranja", "Suco natural de laranja. Copo de 400 ml.", "Bebidas", "10.00"),
                new Produto(303L, "Água mineral", "Garrafa de água sem gás de 500 ml.", "Bebidas", "5.00"),
                new Produto(401L, "Brownie com sorvete", "Brownie de chocolate com uma bola de sorvete de creme.", "Sobremesas", "17.50")
            ));
        };
    }
}
