# PaymentAgent RAG Pipeline

This directory contains a Retrieval-Augmented Generation (RAG) pipeline designed to ingest PDF documents and answer queries using local LLMs via Ollama.

## Overview

The pipeline consists of two main stages:
1.  **Ingestion**: Loading a PDF, splitting it into text chunks, generating embeddings with Ollama (`embeddinggemma`), and storing them in a FAISS vector index.
2.  **Querying**: Retrieving relevant text chunks and using `gemma3:1b` to generate an answer.

### Pipeline Flow

```mermaid
graph TD
    A[PDF Document] -->|Loader| B(Text Chunks)
    B -->|Ollama Embeddings| C[Vector Store (FAISS)]
    D[User Query] -->|Ollama Embeddings| E(Query Vector)
    E -->|Similarity Search| C
    C -->|Retrieve Top 2| F[Relevant Context]
    D --> G[LLM (gemma3:1b)]
    F --> G
    G --> H[Generated Answer]
```

## Prerequisites

- **Node.js**: Version 20+ is required.
- **Ollama**: Must be installed and running (`ollama serve`).
- **Model**: Users need to pull the embedding model:
  ```bash
  ollama pull embeddinggemma
  ollama pull gemma3:1b
  ```

## Project Structure

- `rag/ingest.ts`: Script to load PDF, chunk text, and build the vector store.
- `rag/query.ts`: Script to query the vector store.
- `rag/faiss_index`: Directory where the vector index is saved (created after ingestion).
- `run_rag_ingest.sh`: Helper script to run ingestion with the correct environment.
- `run_rag_query.sh`: Helper script to run queries.

## Usage

### 1. Ingestion

To process the document `MCOM-15.pdf` and create/update the index:

```bash
./run_rag_ingest.sh
```

**Configuration**:
- The current implementation is optimized for testing and processes only the **first 2 chunks**.
- To process the entire document, edit `rag/ingest.ts` and remove the `.slice(0, 2)` line.
- Chunk size is set to approximately 256 words (~1536 characters).

### 2. Querying

To ask a question based on the ingested document:

```bash
./run_rag_query.sh "Your question here"
```

Example:
```bash
./run_rag_query.sh "What are the objectives of financial statement analysis?"
```

## Troubleshooting

- **"OpenAIError: Missing credentials"**: Ensure you are using the `OllamaEmbeddings` class and not `OpenAIEmbeddings`. The provided scripts handle this.
- **Node Version Errors**: Always use the provided `.sh` wrapper scripts (`run_rag_ingest.sh`, `run_rag_query.sh`) as they enforce the correct Node.js environment.
