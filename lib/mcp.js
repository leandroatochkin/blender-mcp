import { sendToBlender } from "./sendToBlender.js";
import { MCP_ACTIONS } from "./schema.js";
import { normalizeCommand } from "./sanitizer.js";

function validateAction(cmd) {
  const def = MCP_ACTIONS[cmd.action];
  if (!def) throw new Error(`Unknown action: ${cmd.action}`);

  for (const key of def.required || []) {
    if (!(key in cmd)) {
      throw new Error(`Missing required field '${key}'`);
    }
  }
}

export async function runMCP(plan) {
  for (const rawCmd of plan) {
    const cmd = normalizeCommand(rawCmd); // 👈 ADD THIS LINE

    validateAction(cmd);

    console.log("▶ MCP:", cmd.action);
    const result = await sendToBlender(cmd);

    if (result.error) {
      throw new Error(result.error);
    }
  }
}

