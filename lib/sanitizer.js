export function sanitizeCommands(commands) {
  return commands.map(cmd => {
    let clean = { ...cmd };

    // 1. Map 'type' to 'shape' (Fixes your current Error)
    if (clean.action === "add_primitive") {
      if (clean.type && !clean.shape) {
        clean.shape = clean.type.toLowerCase();
      }
    }

    // 2. Map 'source' or 'name' or 'target' to 'object' (Fixes radial_array/set_transform)
    if (["set_transform", "radial_array", "set_material"].includes(clean.action)) {
      if (!clean.object) {
        clean.object = clean.source || clean.name || clean.target;
      }
    }

    // 3. Normalize Shape casing (Cylinder -> cylinder)
    if (clean.shape) clean.shape = clean.shape.toLowerCase();

    // 4. Handle Boolean specifics
    if (clean.action === "boolean_multi_cut") {
      if (!clean.target) clean.target = clean.object || "base";
      // Ensure it's an array if Gemini sends a string
      if (typeof clean.cutters === 'string') clean.cutters = [clean.cutters];
    }
    if (clean.action === "set_material") {
  // If AI sends material_name: 'RedPlastic', move it to name: 'RedPlastic'
  if (clean.material_name) clean.name = clean.material_name;

  if (clean.name === 'hole' && clean.action === 'set_transform') {
    // Shift the hole slightly on Z so it pokes through the 0.2 depth base
    if (clean.location) clean.location[2] = 0; 
    // If you want a clean cut, the hole's Z-scale should be larger than the base
}

if (clean.name === 'hole' && clean.action === 'add_primitive') {
    clean.scale = [0.2, 0.2, 1.5]; // Taller than the base
}

if (clean.action === "set_material" && clean.material) {
    clean.name = clean.material;
    // Also ensure we have a color for the RedPlastic logic to work
    if (!clean.color) clean.color = [0.8, 0.0, 0.0, 1.0];
}
  
  // If it forgot the color, give it a default Red
  if (!clean.color && clean.name?.toLowerCase().includes('red')) {
    clean.color = [0.8, 0, 0, 1];
  }
}

    return clean;
  });
}

export function normalizeCommand(cmd) {
  // common LLM mistakes
  if (cmd.action === "radial_array" && cmd.objects && !cmd.object) {
    cmd.object = cmd.objects[0];
    delete cmd.objects;
  }

  if (cmd.action === "boolean") {
    if (cmd.result && !cmd.target) {
      cmd.target = cmd.result;
      delete cmd.result;
    }
    if (cmd.operation === "subtract") {
      cmd.operation = "DIFFERENCE";
    }
  }

  return cmd;
}

