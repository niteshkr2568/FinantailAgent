import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { OllamaEmbeddings } from "@langchain/ollama";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { FaissStore } from "@langchain/community/vectorstores/faiss";
import 'dotenv/config';
import path from "path";

async function run() {
    try {
        const pdfPath = path.join(process.cwd(), "MCOM-15.pdf");
        console.log(`Loading PDF from: ${pdfPath}`);

        const loader = new PDFLoader(pdfPath);
        const rawDocs = await loader.load();
        console.log(`Loaded ${rawDocs.length} pages.`);

        console.log("Splitting text into chunks...");
        // Approx 256 words * 6 chars/word = ~1536 chars. Using 1500 for safety.
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1536,
            chunkOverlap: 200,
        });
        const allDocs = await splitter.splitDocuments(rawDocs);
        const docs = allDocs.slice(0, 2);
        console.log(`Split into ${allDocs.length} chunks. Using first ${docs.length} for testing.`);

        console.log("Creating embeddings and vector store...");
        const embeddings = new OllamaEmbeddings({
            model: "embeddinggemma",
        });

        // Create vector store
        const vectorStore = await FaissStore.fromDocuments(docs, embeddings);

        const directory = path.join(process.cwd(), "rag", "faiss_index");
        await vectorStore.save(directory);

        console.log(`Vector store saved to ${directory}`);
    } catch (error) {
        console.error("Error during ingestion:", error);
    }
}

run();
