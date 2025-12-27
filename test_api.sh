#!/bin/bash

echo "--- Testing Direct Node.js Agent (Port 4000) ---"
curl -X POST http://localhost:4000/agent/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the main topic of the document?"}'
echo -e "\n\n"

echo "--- Testing .NET API (Port 3000) ---"
curl -X POST http://localhost:3000/api/Agent/chat \
  -H "Content-Type: application/json" \
  -d '{"Message": "What are the objectives of financial statement analysis?"}'
echo -e "\n"
