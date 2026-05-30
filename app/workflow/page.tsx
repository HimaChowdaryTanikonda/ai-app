import BackgroundBlobs from "@/components/BackgroundBlobs"
import PageWrapper from "@/components/PageWrapper"

import workflowConfig from "@/configs/workflow.json"

export default function WorkflowPage() {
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
              Generated Workflow
            </div>

            <h1 className="text-5xl font-black mb-4">
              Workflow Structure
            </h1>

          </div>

          <div className="space-y-5">

            {workflowConfig.steps.map(
              (
                step,
                index
              ) => (
                <div
                  key={step}
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >
                  <div
                    className="
                      h-12
                      w-12
                      rounded-full
                      bg-cyan-500
                      flex
                      items-center
                      justify-center
                      font-bold
                    "
                  >
                    {index + 1}
                  </div>

                  <div
                    className="
                      flex-1
                      bg-white/5
                      backdrop-blur-xl
                      border
                      border-white/10
                      rounded-2xl
                      p-5
                    "
                  >
                    {step}
                  </div>

                </div>
              )
            )}

          </div>

        </div>

      </main>
    </PageWrapper>
  )
}