#!/usr/bin/env node

import readline from "node:readline";

import { agent } from "./agent/agent.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
});

const messages: { role: "user" | "assistant"; content: string }[] = [];

console.log("Log Doctor запущен. Опиши проблему или напиши 'exit'.");
rl.prompt();

rl.on("line", async (line) => {
    const input = line.trim();

    if (!input) {
        rl.prompt();
        return;
    }

    if (input === "exit" || input === "quit") {
        rl.close();
        return;
    }

    messages.push({
        role: "user",
        content: input,
    });

    try {
        const result = await agent.invoke({ messages });

        for (const message of result.messages) {
            console.log(`[${message.type}]: ${message.content}`);
        }

        const lastMessage = result.messages.at(-1);

        if (lastMessage?.content) {
            console.log("\n" + lastMessage.content + "\n");

            messages.push({
                role: "assistant",
                content: String(lastMessage.content),
            });
        }
    } catch (e) {
        console.error("Ошибка выполнения агента:", e);
    }

    rl.prompt();
});

rl.on("close", () => {
    console.log("Log Doctor завершен.");
    process.exit(0);
});
