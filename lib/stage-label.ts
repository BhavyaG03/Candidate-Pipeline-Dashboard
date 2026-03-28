import { PIPELINE_STAGES } from "@/data/mock-pipeline"
import type { PipelineStage } from "@/types"

export function stageLabel(stage: PipelineStage): string {
  return PIPELINE_STAGES.find((s) => s.id === stage)?.label ?? stage
}
