import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { execSync } from "node:child_process";

const schema = {
    name: "search_code",
    description: "Поиск файлов в кодовой базе в рабочей директории докер контейнера",
    schema: z.object({
        path: z.string().describe("Путь до рабочей директории докер контейнера"),
        query: z.string().describe("Строка для поиска файла по его имени"),
    }),
};

export const execute = (path: string, query: string) => {
    return execSync(`grep -R ${query} ${path} -n | head -n 5`, { encoding: "utf8" });
};

export const searchCode = tool(({ path, query }) => execute(path, query), schema);
