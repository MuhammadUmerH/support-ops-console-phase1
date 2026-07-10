import { toolRegistry } from "./index";

export function getTool(name: string) {
  return toolRegistry.find((tool) => tool.definition.name === name);
}

export function getOpenAITools() {
  return toolRegistry.map((tool) => ({
    type: "function" as const,

    name: tool.definition.name,

    description: tool.definition.description,

    parameters: tool.definition.parameters,

    strict: false,
  }));
}
