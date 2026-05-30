import BackgroundBlobs from "@/components/BackgroundBlobs"
import PageWrapper from "@/components/PageWrapper"

import entityConfig from "@/configs/entity.json"

export default function ApiPage() {
  const entity =
    entityConfig.entity

  const endpoints = [
    `GET /${entity}`,
    `GET /${entity}/:id`,
    `POST /${entity}`,
    `PUT /${entity}/:id`,
    `DELETE /${entity}/:id`,
  ]

  return (
    <PageWrapper>
      <main className="min-h-screen bg-slate-950 text-white">

        <BackgroundBlobs />

        <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">

          <div className="mb-10">

            <div
              className="
                inline-flex
                px-4
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                mb-5
              "
            >
              Generated APIs
            </div>

            <h1 className="text-5xl font-black mb-4">
              API Structure
            </h1>

            <p className="text-slate-300">
              API endpoints generated from configuration.
            </p>

          </div>

          <div className="grid gap-4">

            {endpoints.map(
              (endpoint) => (
                <div
                  key={endpoint}
                  className="
                    bg-white/5
                    backdrop-blur-xl
                    border
                    border-white/10
                    rounded-3xl
                    p-5
                    font-mono
                  "
                >
                  {endpoint}
                </div>
              )
            )}

          </div>

        </div>

      </main>
    </PageWrapper>
  )
}