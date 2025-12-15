import { tool } from "@langchain/core/tools";
import { z } from "zod";
import * as fs from "node:fs";

const schema = {
    name: "read_file",
    description: "Прочитать фрагмент файла исходного кода",
    schema: z.object({
        path: z.string().describe("Путь до файла"),
        fromLine: z.number().describe("От N строки"),
        toLine: z.number().describe("До N строки"),
    }),
};

const execute = (path: string, fromLine: number, toLine: number) => {
    const content = fs.readFileSync(path, "utf-8").split("\n");

    const from = (fromLine ?? 1) - 1;
    const to = toLine ?? content.length;

    return content.slice(from, to).join("\n");
};

export const readFile = tool(
    ({ path, fromLine, toLine }) => execute(path, fromLine, toLine),
    schema,
);
