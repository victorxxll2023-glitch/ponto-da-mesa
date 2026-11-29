package br.edu.pontodamesa;

import br.edu.pontodamesa.repository.PedidoRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = {
    "spring.datasource.url=jdbc:h2:mem:restaurante-test;DB_CLOSE_DELAY=-1",
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "app.cors.allowed-origin=https://victorxxll2023-glitch.github.io"
})
@AutoConfigureMockMvc
class RestauranteApiTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;
    @Autowired PedidoRepository pedidos;

    @Test
    void permitePreflightDoSiteNoGitHub() throws Exception {
        mvc.perform(options("/api/pedidos")
            .header("Origin", "https://victorxxll2023-glitch.github.io")
            .header("Access-Control-Request-Method", "POST")
            .header("Access-Control-Request-Headers", "Content-Type"))
            .andExpect(status().isOk())
            .andExpect(header().string("Access-Control-Allow-Origin", "https://victorxxll2023-glitch.github.io"));
    }

    @Test
    void rejeitaOrigemNaoConfigurada() throws Exception {
        mvc.perform(options("/api/pedidos")
            .header("Origin", "https://outro-site.example")
            .header("Access-Control-Request-Method", "POST"))
            .andExpect(status().isForbidden())
            .andExpect(header().doesNotExist("Access-Control-Allow-Origin"));
    }

    @Test
    void informaStatusSemDadosDoBanco() throws Exception {
        mvc.perform(get("/api/status"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ok"));
    }

    @Test
    void listaCardapioComCodigoNomeEPreco() throws Exception {
        mvc.perform(get("/api/cardapio"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(9)))
            .andExpect(jsonPath("$[0].codigo").value(101))
            .andExpect(jsonPath("$[0].nome").value("Burger da casa"))
            .andExpect(jsonPath("$[0].preco").value(28.90));
    }

    @Test
    void calculaTotalNoServidorESalvaPedido() throws Exception {
        String corpo = """
            {"itens":[{"codigoProduto":101,"quantidade":2,"preco":0.01},
                      {"codigoProduto":301,"quantidade":1}],"total":0.01}
            """;
        String resposta = mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON).content(corpo))
            .andExpect(status().isCreated())
            .andExpect(header().exists("Location"))
            .andExpect(jsonPath("$.itens[0].subtotal").value(57.80))
            .andExpect(jsonPath("$.itens[0].precoUnitario").value(28.90))
            .andExpect(jsonPath("$.total").value(66.80))
            .andReturn().getResponse().getContentAsString();
        long id = json.readTree(resposta).get("id").asLong();
        mvc.perform(get("/api/pedidos/" + id))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(66.80))
            .andExpect(jsonPath("$.itens", hasSize(2)));
    }

    @ParameterizedTest
    @ValueSource(strings = {"0", "-1", "100", "1.5", "null", "\"abc\""})
    void rejeitaQuantidadeInvalida(String quantidade) throws Exception {
        long antes = pedidos.count();
        mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON)
            .content("{\"itens\":[{\"codigoProduto\":101,\"quantidade\":" + quantidade + "}]}"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.mensagem", not(emptyOrNullString())));
        assertEquals(antes, pedidos.count());
    }

    @ParameterizedTest
    @ValueSource(strings = {"{}", "{\"itens\":[]}", "{\"itens\":[null]}", "{\"itens\":[{\"quantidade\":1}]}"})
    void rejeitaPedidoSemItensValidos(String corpo) throws Exception {
        mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON).content(corpo))
            .andExpect(status().isBadRequest());
    }

    @Test
    void produtoInexistenteNaoSalvaPedidoParcial() throws Exception {
        long antes = pedidos.count();
        mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON)
            .content("{\"itens\":[{\"codigoProduto\":101,\"quantidade\":1},{\"codigoProduto\":999,\"quantidade\":1}]}"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.mensagem").value("Produto 999 não encontrado."));
        assertEquals(antes, pedidos.count());
    }

    @Test
    void somaProdutosRepetidos() throws Exception {
        mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON)
            .content("{\"itens\":[{\"codigoProduto\":301,\"quantidade\":1},{\"codigoProduto\":301,\"quantidade\":2}]}"))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.itens", hasSize(1)))
            .andExpect(jsonPath("$.itens[0].quantidade").value(3))
            .andExpect(jsonPath("$.total").value(27.00));
    }

    @Test
    void limitaQuantidadeMesmoComCodigosRepetidos() throws Exception {
        mvc.perform(post("/api/pedidos").contentType(MediaType.APPLICATION_JSON)
            .content("{\"itens\":[{\"codigoProduto\":301,\"quantidade\":60},{\"codigoProduto\":301,\"quantidade\":60}]}"))
            .andExpect(status().isBadRequest());
    }

    @Test
    void pedidoInexistenteRetorna404() throws Exception {
        mvc.perform(get("/api/pedidos/999999"))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.mensagem").value("Pedido não encontrado."));
    }

    @Test
    void entregaInterfaceWeb() throws Exception {
        mvc.perform(get("/index.html")).andExpect(status().isOk())
            .andExpect(content().string(containsString("Ponto da Mesa")));
    }
}
