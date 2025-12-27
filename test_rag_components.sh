#!/bin/bash
NODE_BIN="$HOME/.nvm/versions/node/v20.19.6/bin/node"

echo "Using Node: $($NODE_BIN -v)"

echo "--- Testing Ollama ---"
$NODE_BIN --loader ts-node/esm rag/test_ollama.ts
echo "----------------------"

echo "--- Testing FAISS ---"
$NODE_BIN --loader ts-node/esm rag/test_faiss.ts
echo "---------------------"

echo "--- Testing Splitter ---"
$NODE_BIN --loader ts-node/esm rag/test_splitter.ts
echo "------------------------"
