package br.edu.pontodamesa.api;

import br.edu.pontodamesa.model.Produto;
import br.edu.pontodamesa.repository.ProdutoRepository;
import br.edu.pontodamesa.service.PedidoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api")
public class RestauranteController {
    private final ProdutoRepository produtos;
    private final PedidoService pedidos;
    public RestauranteController(ProdutoRepository produtos, PedidoService pedidos) {
        this.produtos = produtos;
        this.pedidos = pedidos;
    }
    @GetMapping("/cardapio")
    public List<Produto> cardapio() { return produtos.findAll(Sort.by("codigo")); }
    @PostMapping("/pedidos")
    public ResponseEntity<PedidoResposta> criar(@Valid @RequestBody NovoPedido entrada) {
        var pedido = pedidos.criar(entrada);
        return ResponseEntity.created(URI.create("/api/pedidos/" + pedido.id())).body(pedido);
    }
    @GetMapping("/pedidos/{id}")
    public PedidoResposta consultar(@PathVariable Long id) { return pedidos.consultar(id); }
}
