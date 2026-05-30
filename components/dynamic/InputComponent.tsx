type Props = {
  [key: string]: any
}

export default function InputComponent({
  label,
  placeholder,
}: Props) {
  return (
    <div className="space-y-2">

      <label
        className="
          block
          text-sm
          font-medium
          text-slate-300
        "
      >
        {label}
      </label>

      <input
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          px-4
          py-3
          text-white
          placeholder:text-slate-500
          outline-none
          transition
          focus:border-cyan-500
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />

    </div>
  )
}