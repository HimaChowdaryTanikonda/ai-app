type Props = {
  [key: string]: any
}

export default function UnknownComponent({
  type,
}: Props) {
  return (
    <div
      className="
        border
        border-red-500/30
        bg-red-500/10
        rounded-2xl
        p-5
      "
    >

      <p
        className="
          text-red-300
          font-semibold
        "
      >
        Unsupported Component
      </p>

      <p
        className="
          text-red-400
          text-sm
          mt-2
        "
      >
        Component type "{type}" is not registered in the runtime.
      </p>

    </div>
  )
}