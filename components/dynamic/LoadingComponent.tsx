export default function LoadingComponent() {
  return (
    <div
      className="
        border
        rounded-2xl
        p-6
        bg-white
        animate-pulse
      "
    >
      <div className="h-4 bg-slate-200 rounded mb-4" />
      <div className="h-4 bg-slate-200 rounded w-2/3" />
    </div>
  )
}