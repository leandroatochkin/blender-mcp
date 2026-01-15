export const MCP_ACTIONS = {
  add_primitive: { required: ["shape", "name"], optional: ["radius", "depth", "scale", "location"] },
  set_transform: { required: ["object"], optional: ["location", "rotation", "scale"] },
  radial_array: { required: ["object", "count", "radius"], optional: ["axis"] },
  boolean_multi_cut: { required: ["target", "cutters"], optional: ["operation", "apply"] },
  set_material: { required: ["object", "name"], optional: ["color"] },
  set_viewport: { required: ["mode"] }
};
