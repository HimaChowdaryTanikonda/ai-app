import { componentRegistry } from "@/registry/componentRegistry"

type Props = {
  components: any[]
}

export default function DynamicRenderer({
  components,
}: Props) {
  return (
    <div className="space-y-6">
      {components.map(
        (component, index) => {
          const Component =
            componentRegistry[
              component.type as keyof typeof componentRegistry
            ] ||
            componentRegistry.unknown

          if (
            component.type ===
            "layoutGrid"
          ) {
            return (
              <Component
                key={
                  component.id ||
                  index
                }
                columns={
                  component.columns
                }
              >
                <DynamicRenderer
                  components={
                    component.children ||
                    []
                  }
                />
              </Component>
            )
          }

          return (
            <Component
              key={
                component.id ||
                index
              }
              {...component}
            />
          )
        }
      )}
    </div>
  )
}