import type { ProjectId } from '../types'
import type { View } from './shader'

/** Which part of the field lights each project picture. */
export const projectCrops: Record<ProjectId, View> = {
  vaylo: [-1.05, 0.75, 2.1, 1.17],
  'operational-rag': [0.95, -0.55, 2.1, 1.17],
  uniform: [-0.2, -1.25, 2.3, 1.28],
  'drone-navigation': [1.15, 0.95, 2.1, 1.17],
  'job-agent': [-1.2, -0.7, 2.1, 1.17],
  'mlops-loop': [0.25, 0.55, 2, 1.11],
}

export const contactCrop: View = [0, -0.2, 5, 1.6]
