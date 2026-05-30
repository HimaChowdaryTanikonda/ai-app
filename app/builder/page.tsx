"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

import DynamicRenderer from "@/engine/DynamicRenderer"
import ComponentTree from "@/components/ComponentTree"
import BackgroundBlobs from "@/components/BackgroundBlobs"
import PageWrapper from "@/components/PageWrapper"

import { validateConfig } from "@/validators/validateConfig"

import crmTemplate from "@/configs/templates/crm.json"
import dashboardTemplate from "@/configs/templates/dashboard.json"
import feedbackTemplate from "@/configs/templates/feedback.json"

const defaultTemplate = JSON.stringify(
  crmTemplate,
  null,
  2
)

export default function BuilderPage() {
  const [jsonText, setJsonText] =
    useState(defaultTemplate)

  const [loading, setLoading] =
    useState(false)

  let parsedConfig

  try {
    parsedConfig =
      JSON.parse(jsonText)
  } catch {
    parsedConfig = null
  }

  useEffect(() => {
    setLoading(true)

    const timer = setTimeout(() => {
      setLoading(false)
    }, 250)

    return () => clearTimeout(timer)
  }, [jsonText])

  const loadTemplate = (
    template: object
  ) => {
    setJsonText(
      JSON.stringify(
        template,
        null,
        2
      )
    )
  }

  const addComponent = (
    component: object
  ) => {
    if (!parsedConfig) return

    const updated = {
      ...parsedConfig,
      components: [
        ...(parsedConfig.components ||
          []),
        component,
      ],
    }

    setJsonText(
      JSON.stringify(
        updated,
        null,
        2
      )
    )
  }

  const componentCount =
    parsedConfig?.components?.length || 0

  const warnings: string[] = []

  if (parsedConfig?.components) {
    parsedConfig.components.forEach(
      (
        component: any,
        index: number
      ) => {
        if (
          ![
            "input",
            "button",
            "stats",
            "table",
            "layoutGrid",
          ].includes(component.type)
        ) {
          warnings.push(
            `Unknown component at position ${
              index + 1
            }`
          )
        }
      }
    )
  }

  return (
    <PageWrapper>
      <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

        <BackgroundBlobs />

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">

          {/* HEADER */}

          <div className="mb-12">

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
              Configuration Studio
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-4">
              Application Builder
            </h1>

            <p className="text-slate-300 text-lg max-w-3xl">
              Build interfaces from configuration,
              validate schemas and preview changes
              instantly using a metadata-driven runtime.
            </p>

          </div>

          {/* TEMPLATES */}

          <div className="mb-10">

            <h2 className="text-xl font-semibold mb-4">
              Templates
            </h2>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() =>
                  loadTemplate(
                    crmTemplate
                  )
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-white/5
                  border
                  border-white/10
                  hover:bg-white/10
                  transition
                "
              >
                CRM
              </button>

              <button
                onClick={() =>
                  loadTemplate(
                    dashboardTemplate
                  )
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-white/5
                  border
                  border-white/10
                  hover:bg-white/10
                  transition
                "
              >
                Dashboard
              </button>

              <button
                onClick={() =>
                  loadTemplate(
                    feedbackTemplate
                  )
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-white/5
                  border
                  border-white/10
                  hover:bg-white/10
                  transition
                "
              >
                Feedback
              </button>

            </div>

          </div>

          {/* COMPONENTS */}

          <div className="mb-10">

            <h2 className="text-xl font-semibold mb-4">
              Add Components
            </h2>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() =>
                  addComponent({
                    type: "input",
                    label: "New Input",
                  })
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-cyan-500
                  hover:bg-cyan-400
                  transition
                "
              >
                + Input
              </button>

              <button
                onClick={() =>
                  addComponent({
                    type: "button",
                    text: "New Button",
                  })
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-cyan-500
                  hover:bg-cyan-400
                  transition
                "
              >
                + Button
              </button>

              <button
                onClick={() =>
                  addComponent({
                    type: "stats",
                    title: "New Metric",
                    value: "0",
                  })
                }
                className="
                  px-5
                  py-2
                  rounded-xl
                  bg-cyan-500
                  hover:bg-cyan-400
                  transition
                "
              >
                + Stats
              </button>

            </div>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

            {[
              {
                label: "Components",
                value: componentCount,
              },
              {
                label: "Validation",
                value:
                  warnings.length === 0
                    ? "Passed"
                    : "Warnings",
              },
              {
                label: "Runtime",
                value: "Active",
              },
              {
                label: "Configuration",
                value: parsedConfig
                  ? "Valid"
                  : "Invalid",
              },
            ].map((card) => (
              <motion.div
                key={card.label}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}
                className="
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-5
                "
              >
                <p className="text-sm text-slate-400">
                  {card.label}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {card.value}
                </h2>
              </motion.div>
            ))}

          </div>

          {/* VALIDATION + TREE */}

          <div className="grid lg:grid-cols-2 gap-6 mb-8">

            <div
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
              "
            >
              <h2 className="font-semibold text-xl mb-4">
                Validation Report
              </h2>

              {warnings.length === 0 ? (
                <div className="space-y-2 text-green-400">
                  <p>✓ Configuration Parsed</p>
                  <p>✓ Components Loaded</p>
                  <p>✓ Runtime Ready</p>
                </div>
              ) : (
                <div className="space-y-2 text-yellow-400">
                  {warnings.map(
                    (
                      warning,
                      index
                    ) => (
                      <p key={index}>
                        ⚠ {warning}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>

            <div
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
              "
            >
              <h2 className="font-semibold text-xl mb-4">
                Component Tree
              </h2>

              {parsedConfig ? (
                <ComponentTree
                  components={
                    parsedConfig.components ||
                    []
                  }
                />
              ) : (
                <p className="text-slate-400">
                  No configuration loaded.
                </p>
              )}
            </div>

          </div>

          {/* EDITOR + PREVIEW */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

            <div>

              <h2 className="text-xl font-semibold mb-4">
                Configuration
              </h2>

              <textarea
                value={jsonText}
                onChange={(e) =>
                  setJsonText(
                    e.target.value
                  )
                }
                className="
                  w-full
                  min-h-[500px]
                  lg:min-h-[700px]
                  rounded-3xl
                  border
                  border-white/10
                  bg-black/20
                  backdrop-blur-xl
                  p-5
                  font-mono
                  text-sm
                  text-white
                "
              />

            </div>

            <div>

              <h2 className="text-xl font-semibold mb-4">
                Preview
              </h2>

              <div
                className="
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-6
                  min-h-[500px]
                  lg:min-h-[700px]
                "
              >

                {loading ? (
                  <div className="text-slate-400">
                    Loading Preview...
                  </div>
                ) : !parsedConfig ? (
                  <div className="border border-red-500/30 bg-red-500/10 rounded-2xl p-6">

                    <h3 className="font-semibold text-red-400">
                      Invalid Configuration
                    </h3>

                    <p className="text-red-300 mt-2">
                      JSON could not be parsed.
                    </p>

                  </div>
                ) : (
                  <DynamicRenderer
                    components={validateConfig(
                      parsedConfig.components ||
                        []
                    )}
                  />
                )}

              </div>

            </div>

          </div>

        </div>

      </main>
    </PageWrapper>
  )
}