"use server";

import type { LatexConfig } from "./getLatexConfig";
import { promises as fs } from "node:fs";
import path from "node:path";

export async function updateLatexConfig(
  config: LatexConfig
): Promise<{ success: boolean; error?: string }> {
  try {
    const configPath = path.join(
      process.cwd(),
      "src",
      "utils",
      "converter",
      "latex-config.json"
    );

    const formattedJson = JSON.stringify(config, null, 2);
    await fs.writeFile(configPath, `${formattedJson}\n`, "utf-8");

    return { success: true };
  } catch (error: any) {
    console.error("Error updating latex config:", error);
    return { success: false, error: error.message };
  }
}
