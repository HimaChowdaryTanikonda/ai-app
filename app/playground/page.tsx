"use client"

import { useState } from "react"
import { motion } from "framer-motion"

import DynamicRenderer from "@/engine/DynamicRenderer"
import { validateConfig } from "@/validators/validateConfig"

import BackgroundBlobs from "@/components/BackgroundBlobs"
import PageWrapper from "@/components/PageWrapper"

import formConfig from "@/configs/form.json"
import dashboardConfig from "@/configs/dashboard.json"
import tableConfig from "@/configs/table.json"
import layoutConfig from "@/configs/layout.json"
import brokenConfig from "@/configs/broken.json"

export default function PlaygroundPage() {
  const configs = {
    Form: formConfig,
    Dashboard: dashboardConfig,
    Table: tableConfig,
    Layout: layoutConfig,
    Broken: brokenConfig,
  }

  const [selected, setSelected] =
    useState("Form")

  const currentConfig =
    configs[
      selected as keyof typeof configs
    ]

  const validatedComponents =
    validateConfig(
      currentConfig.components
    )

  return (
    <PageWrapper>
      <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

        <BackgroundBlobs />

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">

          {/* HEADER */}

          <div className="mb-10">

            <div
              className="
                inline-flex
                items-center
                px-4
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                backdrop-blur-xl
                text-sm
                mb-5
              "
            >
              Runtime Playground
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-4">
              Configuration Explorer
            </h1>

            <p className="text-slate-300 text-lg max-w-3xl">
              Inspect configurations,
              validate schemas and observe
              how the runtime renders
              components dynamically.
            </p>

          </div>

          {/* CONFIG SELECTOR */}

          <div className="flex flex-wrap gap-3 mb-8">

            {Object.keys(configs).map(
              (name) => (
                <button
                  key={name}
                  onClick={() =>
                    setSelected(name)
                  }
                  className={`
                    px-5
                    py-2
                    rounded-xl
                    transition
                    ${
                      selected === name
                        ? "bg-cyan-500 text-white"
                        : "bg-white/5 border border-white/10 hover:bg-white/10"
                    }
                  `}
                >
                  {name}
                </button>
              )
            )}

          </div>

          {/* CONFIG + OUTPUT */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

            {/* CONFIGURATION */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
              "
            >

              <h2 className="text-xl font-semibold mb-4">
                Configuration
              </h2>

              <pre
                className="
                  overflow-auto
                  text-sm
                  text-slate-300
                  max-h-[650px]
                "
              >
                {JSON.stringify(
                  currentConfig,
                  null,
                  2
                )}
              </pre>

            </motion.div>

            {/* PREVIEW */}

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
                min-h-[650px]
              "
            >

              <h2 className="text-xl font-semibold mb-4">
                Rendered Output
              </h2>

              <DynamicRenderer
                components={
                  validatedComponents
                }
              />

            </motion.div>

          </div>

          {/* RUNTIME NOTES */}

          <div className="mt-8">

            <motion.div
              whileHover={{
                y: -4,
              }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
              "
            >

              <h2 className="text-xl font-semibold mb-5">
                Runtime Notes
              </h2>

              <ul className="space-y-3 text-slate-300">

                <li>
                  ✓ Unknown component types render using fallback components.
                </li>

                <li>
                  ✓ Missing fields are populated with default values.
                </li>

                <li>
                  ✓ Invalid configurations never crash the runtime.
                </li>

                <li>
                  ✓ Layouts support nested rendering through recursion.
                </li>

                <li>
                  ✓ Components are resolved through a registry-based architecture.
                </li>

              </ul>

            </motion.div>

          </div>

        </div>

      </main>
    </PageWrapper>
  )
}