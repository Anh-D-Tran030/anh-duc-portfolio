import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Machine learning',
    skills: ['PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'LightGBM', 'Stable-Baselines3'],
  },
  {
    title: 'Retrieval and evaluation',
    skills: ['Qdrant', 'BM25', 'FlashRank', 'text-to-SQL', 'RAGAS', 'DeepEval'],
  },
  {
    title: 'Backend and data',
    skills: ['Python', 'SQL', 'FastAPI', 'Pydantic', 'Node.js', 'PostgreSQL', 'Supabase', 'SQLAlchemy'],
  },
  {
    title: 'Delivery and testing',
    skills: ['Docker', 'GitHub Actions', 'MLflow', 'Prometheus', 'Grafana', 'pytest', 'Playwright', 'Linux'],
  },
]
