import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { OllamaEmbeddings, ChatOllama } from "@langchain/ollama";
import { FaissStore } from "@langchain/community/vectorstores/faiss";
import path from "path";

/**
 * A mock tool to execute payments.
 * In a real app, this would call a Stripe/PayPal API.
 */
export const executePaymentTool = tool(
    async ({ amount, recipient, currency = "USD" }) => {
        console.log(`\n[System] logic: Processing payment...`);
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        console.log(`[System] logic: Paid ${currency} ${amount} to ${recipient}`);

        // Return a JSON string as the tool output
        return JSON.stringify({
            status: "success",
            transactionId: `txn_${Math.random().toString(36).substring(2, 9)}`,
            amount,
            recipient,
            currency,
            timestamp: new Date().toISOString()
        });
    },
    {
        name: "execute_payment",
        description: "Executes a monetary payment to a specified recipient.",
        schema: z.object({
            amount: z.number().describe("The amount of money to send"),
            recipient: z.string().describe("The name or ID of the recipient"),
            currency: z.string().default("USD").describe("The currency code (e.g. USD, EUR)"),
        }),
    }
);

/**
 * A tool to perform basic arithmetic operations.
 * Useful for when the user asks to calculate amounts.
 */
export const calculatorTool = tool(
    async ({ operation, a, b }) => {
        let result = 0;
        switch (operation) {
            case "add":
                result = a + b;
                break;
            case "subtract":
                result = a - b;
                break;
            case "multiply":
                result = a * b;
                break;
            case "divide":
                if (b === 0) throw new Error("Cannot divide by zero");
                result = a / b;
                break;
            default:
                throw new Error(`Unknown operation: ${operation}`);
        }

        return JSON.stringify({
            operation,
            a,
            b,
            result
        });
    },
    {
        name: "calculator",
        description: "Perform basic arithmetic calculations (add, subtract, multiply, divide).",
        schema: z.object({
            operation: z.enum(["add", "subtract", "multiply", "divide"]).describe("The operation to perform"),
            a: z.number().describe("The first number"),
            b: z.number().describe("The second number"),
        }),
    }
);



/**
 * A tool to query the RAG pipeline for information from the ingested PDF.
 */
export const ragQueryTool = tool(
    async ({ query }) => {
        try {
            const directory = path.join(process.cwd(), "rag", "faiss_index");

            const embeddings = new OllamaEmbeddings({
                model: "embeddinggemma",
            });

            const vectorStore = await FaissStore.load(directory, embeddings);

            // Retrieve top 2 documents
            const results = await vectorStore.similaritySearch(query, 2);

            const context = results.map(r => r.pageContent).join("\n\n");
            const prompt = `Answer the question based strictly on the following context:\n\n${context}\n\nQuestion: ${query}\nAnswer:`;

            const llm = new ChatOllama({
                model: "gemma3:1b",
            });

            const response = await llm.invoke(prompt);

            return JSON.stringify({
                query,
                answer: response.content,
                context_used: results.map(r => r.pageContent.substring(0, 50) + "...") // Partial context for metadata
            });
        } catch (error) {
            console.error("Error in ragQuery tool:", error);
            return JSON.stringify({
                status: "error",
                message: "Failed to retrieve information."
            });
        }
    },
    {
        name: "rag_query",
        description: "Queries the knowledge base (PDF) to answer questions about financial statements or other ingested content.",
        schema: z.object({
            query: z.string().describe("The question to ask based on the document"),
        }),
    }
);

// Export array of tools to be used by the agent
export const tools = [executePaymentTool, calculatorTool, ragQueryTool];
