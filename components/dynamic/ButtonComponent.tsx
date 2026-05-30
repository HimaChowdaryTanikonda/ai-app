type Props = {
  text?: string
}

export default function ButtonComponent({
  text,
}: Props) {
  return (
    <button
      className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-5
        py-3
        rounded-xl
        transition
      "
    >
      {text}
    </button>
  )
}