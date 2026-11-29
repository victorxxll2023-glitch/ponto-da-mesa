# Publicação do site

O frontend está publicado em https://victorxxll2023-glitch.github.io/ponto-da-mesa/.
O backend Java e o PostgreSQL usam o Render, com os planos gratuitos definidos em render.yaml.

API: https://ponto-da-mesa-api.onrender.com.

Publicação conferida em 29/11/2026. Um pedido de R$ 66,80 foi confirmado pelo Pages e consultado pela API com o número 1. O cardápio retornou nove produtos e o CORS permitiu a origem do GitHub. Os 20 testes locais passaram.

1. No Render, criar um Blueprint a partir deste repositório e conferir os dois recursos gratuitos.
2. Aguardar o backend e o banco ficarem disponíveis. Conferir o endereço do backend com /api/status e /api/cardapio.
3. Definir a variável do repositório API_BASE_URL com o endereço HTTPS do backend, sem barra no final.
4. Configurar o Pages para usar GitHub Actions e executar o workflow Publicar site no GitHub Pages.
5. Abrir o Pages, confirmar um pedido e conferir o total retornado pelo Java.

O workflow só publica quando API_BASE_URL estiver configurada. Nenhum pedido é simulado no navegador.
As credenciais do banco ficam nas variáveis do Render, fora do repositório.

O servidor gratuito pode demorar para iniciar depois de ficar sem uso. O PostgreSQL gratuito do Render expira após 30 dias; é preciso exportar os dados ou escolher outro plano antes de expirar. Não foi contratado um plano pago.

A execução local continua com H2 e não precisa dessas contas. O perfil online usa PostgreSQL.

Atualizações do frontend são publicadas pelo workflow do Pages. Como o Render usa a URL pública do repositório, mudanças no Java devem ser publicadas por Manual Deploy no painel do Render.
