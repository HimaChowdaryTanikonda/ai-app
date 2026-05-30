type Props = {
  message?: string
}

export default function ErrorComponent({
  message,
}: Props) {
  return (
    <div
      className="
        border
        border-red-500/30
        bg-red-500/10
        rounded-3xl
        p-6
      "
    >

      <h3
        className="
          font-semibold
          text-red-300
        "
      >
        Rendering Error
      </h3>

      <p
        className="
          text-red-400
          mt-3
        "
      >
        {message}
      </p>

    </div>
  )
}