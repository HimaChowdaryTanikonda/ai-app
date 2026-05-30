import BackgroundBlobs from "@/components/BackgroundBlobs"
import PageWrapper from "@/components/PageWrapper"

import entityConfig from "@/configs/entity.json"

export default function DatabasePage() {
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
              Generated Database
            </div>

            <h1 className="text-5xl font-black mb-4">
              Database Structure
            </h1>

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

            <h2 className="text-2xl font-bold mb-6">
              {entityConfig.entity}
            </h2>

            <div className="space-y-3">

              {entityConfig.fields.map(
                (field) => (
                  <div
                    key={field.name}
                    className="
                      flex
                      justify-between
                      p-4
                      rounded-xl
                      bg-white/5
                    "
                  >
                    <span>
                      {field.name}
                    </span>

                    <span className="text-slate-400">
                      {field.type}
                    </span>
                  </div>
                )
              )}

            </div>

          </div>

        </div>

      </main>
    </PageWrapper>
  )
}