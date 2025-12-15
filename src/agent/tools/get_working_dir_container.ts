import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { execSync } from "node:child_process";

const schema = {
    name: "get_working_dir_container",
    description: "Получить путь до рабочей директории контейнера, где находится исходный код",
    schema: z.object({
        container: z.string().describe("Имя контейнера"),
    }),
};

export const execute = (container: string) => {
    const result = execSync(`docker inspect ${container} | grep working_dir`, { encoding: "utf8" });
    const match = result.match(new RegExp(/".*": "(.*)"/));

    if (match && match[1]) {
        return match[1];
    }

    return null;
};

export const getWorkingDirContainer = tool(({ container }) => execute(container), schema);
