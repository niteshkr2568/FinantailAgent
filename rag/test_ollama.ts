import { OllamaEmbeddings } from "@langchain/ollama";

async function run() {
    console.log("Testing Ollama Embeddings...");
    try {
        const embeddings = new OllamaEmbeddings({
            model: "embeddinggemma",
        });
        const res = await embeddings.embedQuery("Hello world");
        console.log("Embedding length:", res.length);
    } catch (e) {
        console.error("Error:", e);
    }
}
run();
