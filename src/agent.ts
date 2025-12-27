import { StateGraph, MessagesAnnotation } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SYSTEM_PROMPT } from "./prompts.js";
import { tools } from "./tools.js";
import * as dotenv from "dotenv";

dotenv.config();

// Initialize the LLM
// Ensure you have GOOGLE_API_KEY in your .env file
const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    temperature: 0,
});

// Bind the tools to the LLM so it knows it can call them
const modelWithTools = model.bindTools(tools);

// ------------------------------------------------------------------
// Node Definitions
// ------------------------------------------------------------------

/**
 * The main agent node that calls the LLM.
 * It prepends the system prompt to the message history.
 */
async function callModel(state: typeof MessagesAnnotation.State) {
    const { messages } = state;
    // Invoke the model with the system prompt + conversation history
    const response = await modelWithTools.invoke([SYSTEM_PROMPT, ...messages]);

    // Return the new message to append to the state
    return { messages: [response] };
}

/**
 * The ToolNode is a prebuilt node from LangGraph that executes tool calls
 */
const toolNode = new ToolNode(tools);

// ------------------------------------------------------------------
// Conditional Logic
// ------------------------------------------------------------------

/**
 * Determines whether to continue to tools or end the conversation.
 */
function shouldContinue(state: typeof MessagesAnnotation.State) {
    const { messages } = state;
    const lastMessage = messages[messages.length - 1];

    // If the LLM returned tool calls, go to the "tools" node
    if (
        lastMessage &&
        'tool_calls' in lastMessage &&
        Array.isArray(lastMessage.tool_calls) &&
        lastMessage.tool_calls.length > 0
    ) {
        return "tools";
    }

    // Otherwise, stop
    return "__end__";
}

// ------------------------------------------------------------------
// Graph Construction
// ------------------------------------------------------------------

const workflow = new StateGraph(MessagesAnnotation)
    .addNode("agent", callModel)
    .addNode("tools", toolNode)
    .addEdge("__start__", "agent")
    .addConditionalEdges("agent", shouldContinue)
    .addEdge("tools", "agent");

// Compile the graph into a runnable application
export const app = workflow.compile();
