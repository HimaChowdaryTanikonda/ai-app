"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  {
    label: "Studio",
    href: "/builder",
  },
  {
    label: "Templates",
    href: "/playground",
  },
  {
    label: "Data",
    href: "/database",
  },
  {
    label: "Workflows",
    href: "/workflow",
  },
  {
    label: "Docs",
    href: "/apis",
  },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        backdrop-blur-xl
        bg-slate-950/70
        border-b
        border-white/10
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          h-16
          flex
          items-center
          justify-between
        "
      >

        <Link
          href="/"
          className="
            text-xl
            font-black
            text-white
          "
        >
          Nova Studio
        </Link>

        <div className="flex flex-wrap gap-2">

          {links.map((link) => {

            const active =
              pathname === link.href

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-4
                  py-2
                  rounded-xl
                  transition-all
                  ${
                    active
                      ? "bg-cyan-500 text-white"
                      : "text-slate-300 hover:bg-white/10"
                  }
                `}
              >
                {link.label}
              </Link>
            )
          })}

        </div>

      </div>
    </nav>
  )
}