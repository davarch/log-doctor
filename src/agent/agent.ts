import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";

import { SYSTEM_PROMPT } from "./prompt.js";
import { collectLogs } from "./tools/collect_logs.js";
import { openAI } from "./llm/openai.js";
import { searchCode } from "./tools/search_code.js";
import { getWorkingDirContainer } from "./tools/get_working_dir_container.js";
import { readFile } from "./tools/read_file.js";

const tools = [collectLogs, getWorkingDirContainer, searchCode, readFile];
const agent_model = openAI.bindTools(tools);

async function agentNode(state: typeof MessagesAnnotation.State) {
    const result = await agent_model.invoke([
        {
            role: "system",
            content: SYSTEM_PROMPT,
        },
        ...state.messages,
    ]);

    return {
        messages: [result],
    };
}

const toolNode = new ToolNode(tools);

function shouldContinue(state: typeof MessagesAnnotation.State) {
    const messages = state.messages;
    const lastMessage = messages.at(-1);

    // @ts-ignore
    if (lastMessage?.tool_calls?.length) {
        return "toolNode";
    }

    return "__end__";
}

export const agent = new StateGraph(MessagesAnnotation)
    .addNode("agentNode", agentNode)
    .addNode("toolNode", toolNode)
    .addEdge("__start__", "agentNode")
    .addConditionalEdges("agentNode", shouldContinue, ["toolNode", "__end__"])
    .addEdge("toolNode", "agentNode")
    .compile();
