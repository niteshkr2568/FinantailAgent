import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import path from "path";

async function run() {
    console.log("Testing PDF Loader...");
    try {
        const pdfPath = path.join(process.cwd(), "MCOM-15.pdf");
        const loader = new PDFLoader(pdfPath);
        const docs = await loader.load();
        console.log(`Loaded ${docs.length} pages.`);
    } catch (e) {
        console.error("Error:", e);
    }
}
run();
