package br.edu.pontodamesa.api;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record NovoPedido(
    @NotEmpty(message = "Adicione pelo menos um item ao pedido.")
    @Size(max = 50, message = "O pedido pode ter até 50 linhas.")
    List<@NotNull @Valid Item> itens
) {
    public record Item(
        @NotNull(message = "Informe o código do produto.") @Positive Long codigoProduto,
        @NotNull(message = "Informe a quantidade.")
        @Min(value = 1, message = "A quantidade mínima é 1.")
        @Max(value = 99, message = "A quantidade máxima por produto é 99.") Integer quantidade
    ) { }
}
