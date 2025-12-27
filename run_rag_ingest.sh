#!/bin/bash
NODE_BIN="$HOME/.nvm/versions/node/v20.19.6/bin/node"

echo "Using Node: $($NODE_BIN -v)"

# Run ingestion
echo "Starting ingestion..."
$NODE_BIN --loader ts-node/esm rag/ingest.ts
