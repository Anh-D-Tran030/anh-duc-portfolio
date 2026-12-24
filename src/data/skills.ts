import type { SkillArea } from '../types'

const rag = { label: 'Operational RAG', href: '#operational-rag' }
const drone = { label: 'Drone Navigation', href: '#drone-navigation' }
const uniform = { label: 'UniForm', href: '#uniform' }
const vaylo = { label: 'Vaylo', href: '#vaylo' }
const mlops = { label: 'MLOps Loop', href: '#mlops-loop' }

export const skillAreas: SkillArea[] = [
  { area: 'Data', work: 'Labelling, OCR alignment, handling class imbalance', shown: [uniform] },
  { area: 'Modelling', work: 'Fine-tuning transformers, reinforcement learning', shown: [uniform, drone] },
  { area: 'Evaluation', work: 'Checkpoint selection, failure analysis, testing the metrics', shown: [drone, rag] },
  { area: 'Integration', work: 'APIs, SQL, search, access control', shown: [rag, vaylo] },
  { area: 'Operations', work: 'Drift monitoring, model registry, CI, Docker', shown: [mlops] },
]

export const tools =
  'Python, SQL, PyTorch, Hugging Face Transformers, scikit-learn, LightGBM, Stable-Baselines3, FastAPI, PostgreSQL, Supabase, Qdrant, MLflow, Docker, GitHub Actions, pytest, Git and Linux'
