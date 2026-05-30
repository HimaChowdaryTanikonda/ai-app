import { ComponentConfig } from "@/types/component"

const supportedTypes = [
  "input",
  "button",
  "stats",
  "table",
  "layoutGrid",
]

export function validateConfig(
  components: ComponentConfig[]
): ComponentConfig[] {
  return components.map((component) => {

    // UNKNOWN COMPONENT
    if (
      !supportedTypes.includes(
        component.type
      )
    ) {
      return {
        ...component,
        type: "unknown",
      }
    }

    // INPUT DEFAULTS
    if (component.type === "input") {
      return {
        ...component,
        label:
          component.label ||
          "Input Field",
        placeholder:
          component.placeholder ||
          "Enter value",
      }
    }

    // BUTTON DEFAULTS
    if (component.type === "button") {
      return {
        ...component,
        text:
          component.text ||
          "Submit",
      }
    }

    // STATS DEFAULTS
    if (component.type === "stats") {
      return {
        ...component,
        title:
          component.title ||
          "Untitled Metric",
        value:
          component.value || "0",
      }
    }

    // TABLE DEFAULTS
    if (component.type === "table") {
      return {
        ...component,
        columns:
          component.columns || [],
        rows:
          component.rows || [],
      }
    }

    // GRID DEFAULTS
    if (
      component.type ===
      "layoutGrid"
    ) {
      return {
        ...component,
        columns:
          component.columns || 2,
        children:
          component.children || [],
      }
    }

    return component
  })
}