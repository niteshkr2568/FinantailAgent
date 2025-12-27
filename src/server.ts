import express from "express";
import cors from "cors";
import { HumanMessage } from "@langchain/core/messages";
import { app } from "./agent.js";

const server = express();
const PORT = 4000;

server.use(cors());
server.use(express.json());

server.post("/agent/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }

        const inputs = {
            messages: [new HumanMessage(message)],
        };

        const config = { configurable: { thread_id: "api-thread-" + Date.now() } };
        const result = await app.invoke(inputs, config);

        const lastMessage = result.messages[result.messages.length - 1];

        if (!lastMessage) {
            res.status(500).json({ error: "No response from agent" });
            return;
        }

        res.json({
            response: lastMessage.content,
            threadId: config.configurable.thread_id
        });

    } catch (error: any) {
        console.error("Error processing request:", error);
        res.status(500).json({ error: error.message });
    }
});

server.listen(PORT, () => {
    console.log(`Agent server running on http://localhost:${PORT}`);
});
