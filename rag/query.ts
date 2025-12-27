import { OllamaEmbeddings, ChatOllama } from "@langchain/ollama";
import { FaissStore } from "@langchain/community/vectorstores/faiss";
import 'dotenv/config';
import path from "path";

async function run() {
    try {
        const query = process.argv[2];
        if (!query) {
            console.error("Please provide a query as an argument.");
            process.exit(1);
        }

        const directory = path.join(process.cwd(), "rag", "faiss_index");
        console.log(`Loading vector store from ${directory}...`);

        const embeddings = new OllamaEmbeddings({
            model: "embeddinggemma",
        });
        const vectorStore = await FaissStore.load(directory, embeddings);

        console.log(`Searching for: "${query}"`);
        const results = await vectorStore.similaritySearch(query, 2);

        console.log("\n--- Results ---\n");
        results.forEach((res, i) => {
            console.log(`Result ${i + 1}:`);
            console.log(res.pageContent);
            console.log(`metadata: ${JSON.stringify(res.metadata)}`);
            // console.log("----------------\n");
        });

        // console.log("----------------\n");

        const context = results.map(r => r.pageContent).join("\n\n");
        const prompt = `Answer the question based strictly on the following context:\n\n${context}\n\nQuestion: ${query}\nAnswer:`;

        console.log("Generating answer...");
        const llm = new ChatOllama({
            model: "gemma3:1b",
        });

        const response = await llm.invoke(prompt);
        console.log("\n=== Generated Answer ===\n");
        console.log(response.content);
        console.log("\n========================\n");

    } catch (error) {
        console.error("Error during query:", error);
    }
}

run();
