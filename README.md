# Payment Agent

A comprehensive agent capable of executing payments, performing calculations, and answering questions from a knowledge base (RAG) regarding financial statements.

## Architecture
- **Node.js Agent**: Runs on port `4000` (LangGraph + LangChain).
- **.NET API**: Runs on port `3000` (Acts as a proxy/controller).
- **RAG Pipeline**: Ingests `MCOM-15.pdf`, uses Ollama (`embeddinggemma`, `gemma3:1b`) and FAISS.

## Quick Start

### 1. Prerequisites
- Node.js v20+
- .NET 8 SDK
- Ollama running with models: `embeddinggemma`, `gemma3:1b`

### 2. Start the Agent Server
```bash
npm run serve
# Runs on http://localhost:4000
```

### 3. Start the .NET API
```bash
cd PaymentAgent.Api
dotnet run
# Runs on http://localhost:3000
```

## Usage

You can interact with the agent via the .NET API.

### Ask a Question (RAG)
To ask about the financial documents:

```bash
curl -X POST http://localhost:3000/api/Agent/chat \
  -H "Content-Type: application/json" \
  -d '{"Message": "What are the objectives of financial statement analysis?"}'
```

### Response format
```json
{
  "response": "The objectives are...",
  "threadId": "api-thread-..."
}
```
