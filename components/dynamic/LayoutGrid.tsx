type Props = {
  [key: string]: any
}

export default function LayoutGrid({
  columns = 2,
  children,
}: Props) {
  return (
    <div
      className="grid gap-6"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
    >
      {children}
    </div>
  )
}