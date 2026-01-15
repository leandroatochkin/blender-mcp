import { callGemini } from "./lib/agent.js";
import { runMCP } from "./lib/mcp.js";



const plan = await callGemini(`
Create a cylinder named "base".
Create a smaller cylinder named "hole".
Arrange 12 holes radially.
Cut them from the base.
Add RedPlastic material to the base.
Set the viewport to material mode.
`);

console.dir(plan, { depth: null });

await runMCP(plan);

// await sendToBlender({
//   action: "add_primitive",
//   shape: "cylinder",
//   name: "base",
//   radius: 1,
//   depth: 2
// });

// await sendToBlender({
//   action: "add_primitive",
//   shape: "cylinder",
//   name: "hole",
//   radius: 0.12,  
//   depth: 3
// });


// const radialResult = await sendToBlender({
//   action: "radial_array",
//   object: "hole",
//   count: 16,
//   radius: 0.8
// });

// await sendToBlender({
//   action: "boolean_multi_cut",
//   target: "base",
//   cutters: radialResult.objects,  // Use all the created objects
//   operation: "DIFFERENCE",
//   apply: true,
//   remove_cutters: true
// });

// await sendToBlender({
//   action: "set_viewport",
//   mode: "MATERIAL"
// });

// await sendToBlender({
//   action: "add_light",
//   type: "AREA",
//   name: "Key",
//   location: [4, -4, 4],
//   energy: 800,
//   size: 3
// });

// await sendToBlender({
//   action: "add_light",
//   type: "POINT",
//   name: "Fill",
//   location: [-3, 3, 2],
//   energy: 300
// });

// console.log("✅ Scene built");



// const scene = await getSceneState();
// console.dir(scene, { depth: null });
