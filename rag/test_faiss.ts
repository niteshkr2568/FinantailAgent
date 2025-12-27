import { FaissStore } from "@langchain/community/vectorstores/faiss";
import { OllamaEmbeddings } from "@langchain/ollama";

async function run() {
    console.log("Testing FAISS...");
    try {
        // Mock embeddings
        const embeddings = {
            embedQuery: async () => new Array(768).fill(0),
            embedDocuments: async () => [new Array(768).fill(0)],
        };

        const vectorStore = await FaissStore.fromTexts(
            ["Hello world"],
            [{ id: 1 }],
            embeddings as any
        );
        console.log("FAISS store created.");
    } catch (e) {
        console.error("Error:", e);
    }
}
run();
