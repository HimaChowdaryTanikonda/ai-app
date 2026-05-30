import Link from "next/link"

import BackgroundBlobs from "@/components/BackgroundBlobs"

const pages = [
  {
    title: "Playground",
    href: "/playground",
    description:
      "Explore runtime rendering using predefined configurations.",
  },
  {
    title: "Builder",
    href: "/builder",
    description:
      "Create interfaces directly from configuration.",
  },
  {
    title: "APIs",
    href: "/apis",
    description:
      "View generated API definitions.",
  },
  {
    title: "Database",
    href: "/database",
    description:
      "Inspect generated database structures.",
  },
  {
    title: "Workflow",
    href: "/workflow",
    description:
      "Visualize generated workflows.",
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <BackgroundBlobs />

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-20">

          <div
            className="
              inline-block
              px-4
              py-2
              rounded-full
              border
              border-white/10
              bg-white/5
              mb-6
            "
          >
            Configuration Driven Runtime
          </div>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8">

            Build Applications
            <span
              className="
                block
                bg-gradient-to-r
                from-cyan-400
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              From Configuration
            </span>

          </h1>

          <p className="max-w-3xl mx-auto text-slate-300 text-xl">
            Generate interfaces, APIs,
            workflows and database structures
            from a single configuration source.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
            >
              <div
                className="
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-8
                  hover:bg-white/10
                  hover:scale-[1.02]
                  transition
                  h-full
                "
              >
                <h2 className="text-2xl font-bold mb-4">
                  {page.title}
                </h2>

                <p className="text-slate-300">
                  {page.description}
                </p>
              </div>
            </Link>
          ))}

        </div>

      </section>

    </main>
  )
}