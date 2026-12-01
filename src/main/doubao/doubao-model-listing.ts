import { z } from 'zod'
import type { AgentSessionModelOption } from '../../shared/agent-session/options/model-catalog/agent-session-model-option'

export const DOUBAO_MODEL_LISTING_ARGS = ['model', 'list', '--json'] as const

const listingSchema = z.object({
  type: z.literal('result'),
  subtype: z.literal('success'),
  is_error: z.literal(false),
  result: z.object({
    type: z.literal('model_list'),
    models: z.array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        is_default: z.boolean(),
        efforts: z.array(z.string().min(1)),
        default_effort: z.string().optional()
      })
    )
  })
})

export function parseDoubaoModelListing(stdout: string): AgentSessionModelOption[] {
  let json: unknown
  try {
    json = JSON.parse(stdout)
  } catch {
    return []
  }
  const listing = listingSchema.safeParse(json)
  if (!listing.success) {
    return []
  }
  return listing.data.result.models.map((model) => ({
    id: model.id,
    label: model.name,
    isDefault: model.is_default,
    efforts: model.efforts.map((level) => ({ value: level, label: level })),
    ...(model.default_effort ? { defaultEffort: model.default_effort } : {})
  }))
}
