import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

async function run() {
    console.log("Testing Text Splitter...");
    try {
        const text = "This is a long text. ".repeat(500);
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1536,
            chunkOverlap: 200,
        });
        const docs = await splitter.createDocuments([text]);
        console.log(`Split into ${docs.length} chunks.`);
    } catch (e) {
        console.error("Error:", e);
    }
}
run();
