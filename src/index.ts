import { HumanMessage } from "@langchain/core/messages";
import { app } from "./agent.js";

async function main() {
    // Test Input
    const userQuery = "Please pay $150 to Sarah for the design work.";

    console.log(`\nInitializing Agent...`);
    console.log(`User Query: "${userQuery}"`);
    console.log(`----------------------------------------`);

    // Initial State
    const inputs = {
        messages: [new HumanMessage(userQuery)],
    };

    // Run the graph via streaming
    // This allows us to see each step (Agent -> Tools -> Agent)
    const stream = await app.stream(inputs, {
        configurable: { thread_id: "test-thread-1" },
    });

    for await (const chunk of stream) {
        const nodeName = Object.keys(chunk)[0];
        const nodeOutput = chunk[nodeName as keyof typeof chunk];

        console.log(`\n--- Node: ${nodeName} ---`);

        if (nodeName === 'agent') {
            const msg = nodeOutput.messages[0];
            if (msg.tool_calls && msg.tool_calls.length > 0) {
                console.log(`Agent is calling tools:`);
                msg.tool_calls.forEach((tc: any) => {
                    console.log(`  - ${tc.name}(${JSON.stringify(tc.args)})`);
                });
            } else {
                console.log(`Agent Response:`);
                console.log(msg.content);
            }
        }
        else if (nodeName === 'tools') {
            const msg = nodeOutput.messages[0];
            console.log(`Tool Output:`);
            console.log(msg.content);
        }
    }

    console.log(`\n----------------------------------------`);
    console.log(`Conversation Finished.`);
}

main().catch((err) => {
    console.error("Error running agent:", err);
    process.exit(1);
});
