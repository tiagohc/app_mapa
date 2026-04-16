# App Mapa — Exercício de Integração com n8n

Projeto base para um exercício: um mapa interativo que permite reportar problemas urbanos, integrado com um fluxo n8n.


## 🧠 Objetivo

O objetivo é usar esta app como base e ligar o envio dos problemas a um fluxo n8n. Os alunos deverão adaptar o envio dos problemas a um webhook n8n e criar um flow que processe os dados recebidos e dispare uma ação (email, base de dados, notificação, etc.).


## 📋 Requisitos

- Node.js 18+ ou 20+
- pnpm instalado globalmente
- n8n instalado globalmente
- Conta Mapbox e token válido
- Navegador Chrome ou Brave
- Conta GitHub
- VS Code

```sh
node -v
npm -v
npm install -g pnpm
pnpm -v
npm install -g n8n
n8n -v
```

## 📌 App Mapa

- Aplicação de demonstração para reportar problemas e danos em vias. Os alunos usam esta app como base e ligam o formulário de reporte a um fluxo n8n para processar e encaminhar os relatórios.

- Mostra um mapa interativo com pontos existentes de problemas urbanos
- Permite pesquisar locais usando Mapbox
- Tem um formulário de reporte em `/new`
- O formulário recolhe:
  - nome
  - email
  - título do problema
  - descrição
  - gravidade
  - morada
  - coordenadas
  - foto opcional

## 🚧 Estrutura relevante do projeto

- `src/app/page.tsx` — página principal da aplicação, onde o mapa é apresentado
- `src/app/new/page.tsx` — formulário de reporte, com recolha dos dados e envio do pedido
- `src/app/api/report/route.ts` — endpoint intermédio que recebe os dados da app e faz o reencaminhamento para o webhook n8n
- `src/components/` — componentes reutilizáveis da interface, incluindo marcadores, popups e elementos visuais
- `src/context/map-context.ts` — contexto partilhado para estado relacionado com o mapa
- `src/data/customPoints.ts` — conjunto de pontos de exemplo usado para demonstrar ocorrências no mapa
- `src/lib/mapbox/` — funções e utilitários de apoio à integração com o Mapbox

> Sugestão: para este exercício, os ficheiros mais importantes para explorar são o formulário de reporte, o endpoint de envio e o fluxo n8n que recebe o webhook.


## ✅ Tarefa sugerida para os alunos

- Instalar e correr a app localmente com `pnpm install` e `npm run dev`
- Instalar e iniciar o n8n local com `pnpm n8n`
- Criar um webhook no n8n para receber os dados do formulário
- Alterar a app para enviar os dados para esse webhook
- Criar um flow n8n que dispare uma ação


## 🔧 Ambiente de desenvolvimento

Instalação:

```sh
pnpm install
pnpm dev
+
pnpm n8n
```

Variáveis de ambiente necessárias:

```sh
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_access_token
NEXT_PUBLIC_MAPBOX_SESSION_TOKEN=your_uuidv4_session_token
NEXT_PUBLIC_N8N_WEBHOOK_URL=http://localhost:5678/webhook/your-webhook-id
```

> Nota: para o exercício com n8n, os alunos devem substituir as variaveis de ambiente 

### Payload esperado no webhook

```json
{
  "from_name": "...",
  "from_email": "...",
  "problem_title": "...",
  "problem_description": "...",
  "problem_severity": "...",
  "problem_severity_color": "...",
  "problem_address": "...",
  "problem_latitude": "...",
  "problem_longitude": "...",
  "image": "..."
}
```

## 📚 Notas
- A app é uma base limpa em Next.js com Mapbox e Tailwind CSS e componentes de Shadcn.
- O foco do exercício deve ser a integração com n8n, não a construção do UI.


## 📦 Recursos úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/guides)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [n8n Docs](https://docs.n8n.io)

---

## 🧪 Exemplo completo de workflow no n8n

Se os alunos quiserem um exemplo mais guiado, podem criar este fluxo no n8n:

1. **Webhook**
   - Método: `POST`
   - Path: `report-issue`

2. **Set** ou **Edit Fields**
   - Organizar os campos recebidos do formulário
   - Exemplo de mapeamento:
     - `nome` → `{{$json.body.from_name || $json.from_name}}`
     - `email` → `{{$json.body.from_email || $json.from_email}}`
     - `titulo` → `{{$json.body.problem_title || $json.problem_title}}`
     - `descricao` → `{{$json.body.problem_description || $json.problem_description}}`
     - `morada` → `{{$json.body.problem_address || $json.problem_address}}`
     - `gravidade` → `{{$json.body.problem_severity || $json.problem_severity}}`
     - `imagem` → `{{$json.body.problem_image || $json.problem_image}}`

3. **Tratamento da data**
   - Criar uma data técnica para guardar e filtrar:
     - `data_iso` → `{{$now.setZone("Europe/Lisbon").toISO()}}`
   - Criar uma data legível para mostrar em notificações ou tabelas:
     - `data_formatada` → `{{$now.setZone("Europe/Lisbon").toFormat("dd/MM/yyyy HH:mm")}}`

4. **IF**
   - Verificar se a `gravidade` é alta
   - Se for alta, enviar alerta por email, Slack ou Telegram

5. **Google Sheets / Airtable / Notion**
   - Guardar o registo para histórico
   - Campos sugeridos: nome, email, título, descrição, morada, gravidade, data_formatada

6. **Respond to Webhook**
   - Devolver uma resposta simples à app:

