#!/bin/bash
NODE_BIN="$HOME/.nvm/versions/node/v20.19.6/bin/node"

if [ -z "$1" ]; then
  echo "Usage: ./run_rag_query.sh <query>"
  exit 1
fi

echo "Using Node: $($NODE_BIN -v)"

# Run query
echo "Starting query..."
$NODE_BIN --loader ts-node/esm rag/query.ts "$1"
