import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { execSync } from "node:child_process";

const schema = {
    name: "collect_logs",
    description: "Получить логи из контейнера докер",
    schema: z.object({
        container: z.string().describe("Имя контейнера"),
        tail: z.number().describe("Вывести последние N логов"),
    }),
};

const execute = (container: string, tail: number) => {
    return execSync(`docker logs ${container} --tail ${tail}`, { encoding: "utf8" });
};

export const collectLogs = tool(({ container, tail }) => execute(container, tail), schema);
