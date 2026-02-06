# OpenAI API (Fastify)

Simple TypeScript Fastify app that sends a prompt to OpenAI and returns the completion.

## Setup

```bash
pnpm install
```

Set your OpenAI API key:

```bash
export OPENAI_API_KEY=sk-...
```

Or create a `.env` file (and use something like `dotenv` if you want to load it automatically).

## Run

```bash
pnpm dev
```

Server runs at `http://localhost:3000`.

## Endpoints

- **GET /health** – Health check.
- **POST /chat** – Send a prompt to OpenAI.

### POST /chat

Body (JSON):

```json
{
  "prompt": "What is the capital of France?",
  "model": "gpt-4o-mini"
}
```

`model` is optional (default: `gpt-4o-mini`).

Example:

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Say hello in one word"}'
```

Response:

```json
{
  "reply": "Hello"
}
```
