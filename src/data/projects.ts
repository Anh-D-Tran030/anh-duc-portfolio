import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'mlops-loop',
    title: 'MLOps Loop',
    description:
      'A retail forecasting demo that serves a LightGBM model, tracks drift, and uses a manual approval step for model releases.',
    tags: [
      'LightGBM',
      'FastAPI',
      'MLflow',
      'Evidently AI',
      'Prometheus',
      'Grafana',
      'Docker',
      'GitHub Actions',
      'GHCR',
    ],
    featured: true,
    sections: [
      {
        label: 'What I built',
        detail:
          'Trained on public Kaggle sales data with a chronological split, tracked runs in MLflow, and served forecasts through FastAPI with Prometheus metrics and a Grafana dashboard.',
      },
      {
        label: 'Release workflow',
        detail:
          'A drift check can trigger training and register a candidate in MLflow Staging. Manual approval promotes the candidate and tags an image release.',
      },
      {
        label: 'Current limits',
        detail:
          'The drift reference needs rebuilding, scheduled retraining is disabled, and the LLM evaluation gate uses a fixed set of 15 examples.',
      },
    ],
    status: { label: 'Working demo', tone: 'done' },
    links: { github: 'https://github.com/Anh-D-Tran030/MLOps-Loop-Portfolio' },
  },
  {
    id: 'constructiq',
    title: 'ConstructIQ',
    description:
      'Cited question answering across both documents and structured records.',
    tags: ['FastAPI', 'Qdrant', 'BM25', 'RRF', 'FlashRank', 'Text-to-SQL'],
    sections: [
      {
        label: 'What I built',
        detail:
          'A FastAPI pipeline that combines hybrid retrieval with text-to-SQL and returns cited answers.',
      },
      {
        label: 'Key decisions',
        detail:
          'Qdrant and BM25 surface semantic and exact matches, then RRF and FlashRank rerank them. Text-to-SQL handles questions that require database facts.',
      },
      {
        label: 'Status',
        detail: 'Evaluating retrieval quality, SQL correctness, abstention, and latency.',
      },
    ],
    status: { label: 'Evaluation ongoing', tone: 'ongoing' },
    links: {},
  },
  {
    id: 'uniform',
    title: 'UniForm',
    description:
      'A course team project that turns scanned forms into structured, reusable data.',
    tags: ['PyTorch', 'LayoutLMv3', 'GeoLayoutLM', 'FastAPI', 'PostgreSQL', 'MinIO'],
    sections: [
      {
        label: 'My part',
        detail:
          'Built the FastAPI services and trained and evaluated the template-matching model.',
      },
      {
        label: 'Key decision',
        detail:
          'Treated template matching as retrieval, training a projection head on degraded form variants and benchmarking it against BM25 and LayoutLMv3 baselines.',
      },
      {
        label: 'Status',
        detail:
          'Presented at the 2026 UTS AI Showcase. Training and benchmark scripts are available in the repository.',
      },
    ],
    status: { label: 'Team project', tone: 'done' },
    links: { github: 'https://github.com/Anh-D-Tran030/UniForm' },
  },
  {
    id: 'job-agent',
    title: 'Job Agent',
    description:
      'A job-search pipeline that finds, scores, and prepares applications while keeping submission human-controlled.',
    tags: ['Python', 'Playwright', 'OpenRouter', 'Streamlit', 'State Machine', 'pytest'],
    sections: [
      {
        label: 'What I built',
        detail:
          'A five-stage pipeline that finds roles, scores fit, tailors documents, fills forms, and tracks applications in Streamlit.',
      },
      {
        label: 'Key decisions',
        detail:
          'Review is the default. Auto-submit unlocks only after five confirmed runs, and uncertain outcomes require manual review. Each job portal has an isolated, tested handler.',
      },
      {
        label: 'Status',
        detail:
          'In development for SEEK, Greenhouse, Lever, and Workday. LinkedIn is discovery only.',
      },
    ],
    status: { label: 'In development', tone: 'ongoing' },
    links: { github: 'https://github.com/Anh-D-Tran030/Job-Agent' },
  },
]

export const infraTags = new Set([
  'Docker',
  'Docker Compose',
  'GitHub Actions',
  'GHCR',
  'Prometheus',
  'Grafana',
  'MLflow',
  'pytest',
])
