#!/bin/bash

# Define the path to Node 20
NODE_BINARY="/home/nitesh/.nvm/versions/node/v20.19.6/bin/node"

# Check if the binary exists
if [ -x "$NODE_BINARY" ]; then
    echo "Using Node.js 20 from: $NODE_BINARY"
    # Execute the agent using the specific node binary and ts-node
    # We use the absolute path to simple-ts-node binary or invoke it via node
    "$NODE_BINARY" --loader ts-node/esm src/index.ts
else
    echo "Error: Node.js 20 binary not found at $NODE_BINARY"
    echo "Please ensure Node.js 20 is installed via nvm."
    exit 1
fi
