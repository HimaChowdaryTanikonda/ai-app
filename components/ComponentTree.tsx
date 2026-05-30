type Props = {
  components: any[]
}

export default function ComponentTree({
  components,
}: Props) {
  return (
    <div className="space-y-2">

      <div className="font-semibold">
        Root
      </div>

      {components.map(
        (
          component,
          index
        ) => (
          <div
            key={index}
            className="ml-4 text-slate-600"
          >
            ├── {component.type}
          </div>
        )
      )}

    </div>
  )
}