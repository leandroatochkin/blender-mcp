export function parsePrompt(prompt) {
  if (prompt.includes("cube")) {
    return {
      action: "add_cube",
      scale: prompt.includes("big") ? [3,3,3] : [1,1,1]
    };
  }
}
