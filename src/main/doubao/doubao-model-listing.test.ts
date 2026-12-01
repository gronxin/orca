import { describe, expect, it } from 'vitest'
import { parseDoubaoModelListing } from './doubao-model-listing'

describe('Doubao model listing', () => {
  it('keeps model-specific effort choices and defaults only from a successful listing', () => {
    const result = {
      type: 'model_list',
      models: [
        {
          id: '9',
          name: 'Auto',
          is_default: true,
          efforts: ['low', 'medium', 'high'],
          default_effort: 'high'
        },
        {
          id: '5577991426',
          name: 'DeepSeek V4 Pro',
          is_default: false,
          efforts: ['none', 'low', 'high', 'max'],
          default_effort: 'high'
        }
      ]
    }
    expect(
      parseDoubaoModelListing(
        JSON.stringify({ type: 'result', subtype: 'success', is_error: false, result })
      )
    ).toEqual([
      {
        id: '9',
        label: 'Auto',
        isDefault: true,
        efforts: [
          { value: 'low', label: 'low' },
          { value: 'medium', label: 'medium' },
          { value: 'high', label: 'high' }
        ],
        defaultEffort: 'high'
      },
      {
        id: '5577991426',
        label: 'DeepSeek V4 Pro',
        isDefault: false,
        efforts: [
          { value: 'none', label: 'none' },
          { value: 'low', label: 'low' },
          { value: 'high', label: 'high' },
          { value: 'max', label: 'max' }
        ],
        defaultEffort: 'high'
      }
    ])
    expect(
      parseDoubaoModelListing(
        JSON.stringify({ type: 'result', subtype: 'error', is_error: true, result })
      )
    ).toEqual([])
  })
})
