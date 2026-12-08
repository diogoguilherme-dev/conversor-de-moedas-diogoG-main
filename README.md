# Monitor de Moedas — Interface Web

Interface web desenvolvida em **HTML5**, **CSS3** e **JavaScript (ES6+)** para conversão de moedas em tempo real (`BRL`, `USD`, `EUR`, `GBP` e `BTC`), consumindo a API *serverless* **Monitor de Moedas (Azure Functions + Cosmos DB)**.

> **Contexto do projeto:** Interface criada para integrar com o back-end em nuvem (`monitor-moedas-azure`), aplicando consumo de API REST via `Fetch API`, formatação internacional de moedas com `Intl.NumberFormat` e conversão cruzada dinâmica baseada nas cotações em Real (`BRL`).

## 🚀 Funcionalidades

- **Conversão Cruzada Dinâmica:** Converte qualquer combinação entre Real (`BRL`), Dólar (`USD`), Euro (`EUR`), Libra (`GBP`) e Bitcoin (`BTC`) a partir das cotações atualizadas retornadas pela Azure Function.
- **Formatação Internacional:** Exibição automática de símbolos e casas decimais adequadas para cada moeda (incluindo precisão de 6 casas para `BTC`).
- **Atualização Visual Dinâmica:** Troca automática de bandeiras, rótulos e placeholders conforme as moedas selecionadas.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica)
- **CSS3** (estilização e layout responsivo)
- **JavaScript Vanilla** (`Fetch API`, `async/await` e `Intl.NumberFormat`)

## ⚙️ Como Executar Localmente

1. Certifique-se de que a API **Monitor de Moedas (`monitor-moedas-azure`)** esteja em execução localmente (`func start`, padrão em `http://localhost:7071/api/monitorarMoedas`).
2. Caso utilize outra URL para a função na Azure, atualize a constante `API_URL` no topo do arquivo `script.js`.
3. Abra o arquivo `index.html` no navegador (ou utilize a extensão **Live Server** no VS Code).