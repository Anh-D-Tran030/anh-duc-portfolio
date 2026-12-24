import type { Project } from '../types'

const GITHUB = 'https://github.com/Anh-D-Tran030/'

export const projects: Project[] = [
  {
    id: 'vaylo',
    title: 'Vaylo',
    summary: 'An AI assistant for construction teams that checks permissions before it searches',
    context: 'Co-founder and CTO, team of four',
    overview:
      'Vaylo is a construction management platform for document control, site operations and cost planning. Its AI assistant answers questions from project documents.',
    points: [
      'Led the technical architecture for a four-person team.',
      'Co-designed an assistant that confirms project access and document eligibility before any search.',
      'Built in a citation check before every answer and an audit log of each request.',
      'Prototyped a workflow that flags costs more than 15% off forecast for human review.',
      'The deployed demo runs end to end, and the access and citation controls have been tested manually.',
    ],
    stack: ['Next.js', 'Node.js', 'Supabase', 'FastAPI'],
    flow: {
      title: 'How the assistant handles a question',
      steps: ['Question', 'Project access', 'Document eligibility', 'Search', 'Citation check', 'Answer and audit log'],
      gate: 1,
      pass: {
        action: 'Project member',
        outcome: 'Access confirmed. The assistant searches, checks its citations and responds.',
      },
      stop: {
        action: 'No project access',
        outcome: 'Access denied. The request stops before any document is searched.',
      },
    },
  },
  {
    id: 'operational-rag',
    title: 'Operational RAG',
    summary: 'Cited answers from documents and SQL data, and a clear refusal when evidence is missing',
    context: 'Personal project',
    overview:
      'Operational RAG answers operational questions from procedures, compliance documents and structured records. The public version runs on sample data from a fictional venue.',
    points: [
      'Combined keyword and vector search with a reranker, and added text-to-SQL for structured records.',
      'Built an evidence check that declines to answer when the sources do not support a response.',
      'Redacted personal details from questions and answers.',
      'Wrote a 30-question evaluation set with seven deliberately unanswerable questions.',
      'Chose a router that sent all 23 answerable questions to the right source, against 21 for a cheaper model.',
      'End-to-end evaluation of retrieval and faithfulness is ongoing.',
    ],
    stack: ['FastAPI', 'Qdrant', 'BM25', 'FlashRank', 'SQLAlchemy', 'RAGAS', 'Presidio', 'Prometheus'],
    link: { label: 'Code on GitHub', href: `${GITHUB}rag-operational` },
    flow: {
      title: 'How a question is answered',
      steps: ['Question', 'Choose documents or SQL', 'Retrieve and rerank', 'Evidence check', 'Cited answer'],
      gate: 3,
      pass: {
        action: 'Supported question',
        outcome: 'The evidence supports the answer, so it is returned with its source.',
      },
      stop: {
        action: 'Unsupported question',
        outcome: 'No supporting evidence was found, so the system declines to answer.',
      },
    },
  },
  {
    id: 'uniform',
    title: 'UniForm',
    summary: 'Scanned forms matched to a template and converted into structured data',
    context: 'UTS, team of three',
    overview:
      'UniForm recognises a scanned form, extracts its fields and stores them as structured records. It was shown at the UTS AI Showcase.',
    points: [
      'Developed the key-value extraction pipeline with OCR and GeoLayoutLM, including preprocessing, training and evaluation.',
      'Built template matching as a retrieval problem, with a projection head trained on degraded versions of each form.',
      'Benchmarked template matching against BM25 and LayoutLMv3 baselines.',
      'Fine-tuned LayoutLMv3 on 1,026 forms as a comparison for extraction, weighting the classes against an 89% majority class.',
      'Served the models through FastAPI, with PostgreSQL and MinIO for data and document storage.',
    ],
    stack: ['PyTorch', 'GeoLayoutLM', 'LayoutLMv3', 'FastAPI', 'PostgreSQL', 'MinIO'],
    metrics: {
      title: 'Comparison models, span F1',
      items: [
        { label: 'LayoutLMv3', value: 81.04, highlight: true },
        { label: 'LayoutLMv2, team baseline', value: 77.21 },
      ],
      note: 'GeoLayoutLM is not part of this comparison. Measured on a 113-document FUNSD+ split that was also used to select checkpoints.',
    },
    link: { label: 'Code on GitHub', href: `${GITHUB}UniForm` },
    flow: {
      title: 'How a form is processed',
      steps: ['Scanned form', 'Template matching', 'OCR alignment', 'Key-value extraction', 'Structured record'],
      pass: { action: 'Process a form', outcome: 'The fields are ready for another system to use.' },
    },
  },
  {
    id: 'drone-navigation',
    title: 'Drone Navigation',
    summary: 'Autonomous flight from depth images, trained with reinforcement learning',
    context: 'UTS, team of three',
    overview:
      'A drone that navigates obstacle courses from depth images and its own state, trained in simulation with reinforcement learning.',
    points: [
      'Trained the Soft Actor-Critic policies on courses at three difficulty levels.',
      'Found that longer training did not mean a better policy: Medium success fell from 90% at 300,000 transitions to 46% at 500,000.',
      'Selected checkpoints on success rate, collision rate and return instead of training time.',
      'Confirmed the selected checkpoints in separate 100-episode simulation tests.',
      'Ran the tests on a real drone.',
    ],
    stack: ['PyTorch', 'Stable-Baselines3', 'Soft Actor-Critic'],
    metrics: {
      title: 'Success rate in simulation',
      items: [
        { label: 'Easy', value: 100, highlight: true },
        { label: 'Medium', value: 93, highlight: true },
        { label: 'Hard', value: 94, highlight: true },
      ],
      note: '100 episodes per course.',
    },
    link: { label: 'Team repository', href: 'https://github.com/Quang0309/AutoPilotDrone' },
    flow: {
      title: 'How a checkpoint is selected',
      steps: ['Depth image and state', 'Policy', 'Checkpoint', 'Evaluation', 'Selected model'],
      gate: 3,
      pass: { action: '300k transitions', outcome: '90% success on Medium. The checkpoint is a candidate.' },
      stop: { action: '500k transitions', outcome: '46% success on Medium. The checkpoint is rejected.' },
    },
  },
  {
    id: 'job-agent',
    title: 'Job Agent',
    summary: 'A job application pipeline that keeps a person in charge of every submission',
    context: 'Personal project, in development',
    overview:
      'Job Agent searches several job boards, removes duplicates, scores each role against a profile and drafts tailored documents. It is still in development.',
    points: [
      'Built a rule-based verifier that rejects skills and figures that are not in the profile.',
      'Restores the original wording when a second attempt also fails the check.',
      'Holds every application for human review, with automatic submission off by default.',
      'Wrote form handlers for SEEK, Greenhouse, Lever and Workday.',
    ],
    stack: ['Python', 'Playwright', 'SQLite', 'Streamlit', 'Docker', 'pytest'],
    link: { label: 'Code on GitHub', href: `${GITHUB}Job-agent-plan` },
    flow: {
      title: 'How an application is prepared',
      steps: ['Find roles', 'Remove duplicates', 'Draft documents', 'Verify claims', 'Human review', 'Submit'],
      gate: 3,
      pass: {
        action: 'Claims match the profile',
        outcome: 'The draft passes and waits for human review before it can be submitted.',
      },
      stop: {
        action: 'Unsupported claim',
        outcome: 'The claim is not in the profile, so it is rejected and the original wording is restored.',
      },
    },
  },
  {
    id: 'mlops-loop',
    title: 'MLOps Loop',
    summary: 'Forecast serving, drift monitoring and a release gate in one deployable stack',
    context: 'Personal project',
    overview:
      'MLOps Loop takes a retail sales forecasting model from training to a monitored, tested service. It uses a public Kaggle dataset.',
    points: [
      'Served a LightGBM model through a typed FastAPI service with validated inputs.',
      'Measured data drift against the training data with Evidently, and displayed it with Prometheus and Grafana.',
      'Added a GitHub Actions gate that scores a fixed set of AI-generated answers and stops the release below 0.7.',
      'Packaged the services to start together with Docker Compose.',
    ],
    stack: ['LightGBM', 'FastAPI', 'Evidently', 'Prometheus', 'Grafana', 'Docker', 'GitHub Actions'],
    link: { label: 'Code on GitHub', href: `${GITHUB}MLOps-Loop-Portfolio` },
    flow: {
      title: 'How a release is approved',
      steps: ['Push', 'Lint', 'Tests', 'Quality score', 'Publish image'],
      gate: 3,
      pass: { action: 'Score 0.7 or higher', outcome: 'All checks pass. A tagged release can publish its image.' },
      stop: { action: 'Score below 0.7', outcome: 'The quality gate fails and nothing is published.' },
    },
  },
]
