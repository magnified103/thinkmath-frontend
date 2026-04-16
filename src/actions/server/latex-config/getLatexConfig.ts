"use server";

import { promises as fs } from "node:fs";
import path from "node:path";

export type LatexConfig = {
  environmentsToRemove: string[];
  commandsToRemove: string[];
  mathCommands: string[];
  commandReplacements: Record<string, string>;
};

export async function getLatexConfig(): Promise<{
  success: boolean;
  data?: LatexConfig;
  error?: string;
}> {
  try {
    const configPath = path.join(
      process.cwd(),
      "src",
      "utils",
      "converter",
      "latex-config.json"
    );
    const fileContent = await fs.readFile(configPath, "utf-8");
    const config: LatexConfig = JSON.parse(fileContent);

    return { success: true, data: config };
  } catch (error: any) {
    console.error("Error reading latex config:", error);
    return { success: false, error: error.message };
  }
}
