import type { Project } from '../types'

const GITHUB = 'https://github.com/Anh-D-Tran030/'

export const projects: Project[] = [
  {
    id: 'vaylo',
    title: 'Vaylo',
    summary: 'An AI assistant for construction teams that checks permissions before it searches',
    context: 'Co-founder and CTO, team of four',
    sections: [
      {
        title: 'Overview',
        body: 'Vaylo is a construction management platform for document control, site operations and cost planning. Its assistant answers questions from project documents.',
      },
      {
        title: 'My contribution',
        body: 'I lead the technical architecture and co-designed the assistant’s control flow. It confirms project access and document eligibility before retrieval, validates citations before it responds, and writes an audit log. I also prototyped a workflow that flags costs more than 15% off forecast for human review.',
      },
      {
        title: 'Status',
        body: 'The deployed demo runs end to end. The access and citation controls have been tested manually.',
      },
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
    sections: [
      {
        title: 'Overview',
        body: 'A question-answering system for venue operations, built around a fictional club. It searches procedures and compliance documents, and queries structured records through text-to-SQL.',
      },
      {
        title: 'Approach',
        body: 'Keyword and vector search find candidate passages and a reranker orders them. A final check confirms that the evidence supports the answer before it is returned. Personal details are redacted from questions and answers.',
      },
      {
        title: 'Evaluation',
        body: 'I built a 30-question set with seven deliberately unanswerable questions. The router I chose sent all 23 answerable questions to the right source, against 21 for a cheaper model. End-to-end evaluation of retrieval and faithfulness is ongoing.',
      },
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
    sections: [
      {
        title: 'Overview',
        body: 'A document-understanding system that recognises a scanned form, extracts its fields and stores the result as structured records. It was shown at the UTS AI Showcase.',
      },
      {
        title: 'Key-value extraction',
        body: 'I aligned OCR output with field labels for 1,026 forms, weighted the classes against an 89% majority class, and fine-tuned LayoutLMv3.',
      },
      {
        title: 'Template matching',
        body: 'I treated matching as a retrieval problem, trained a projection head on degraded versions of each form, and benchmarked it against BM25 and LayoutLMv3 baselines. I also built the FastAPI services that serve the models.',
      },
    ],
    stack: ['PyTorch', 'LayoutLMv3', 'FastAPI', 'PostgreSQL', 'MinIO'],
    metrics: {
      title: 'Key-value extraction, span F1',
      items: [
        { label: 'LayoutLMv3, my model', value: 81.04, highlight: true },
        { label: 'LayoutLMv2, team baseline', value: 77.21 },
      ],
      note: 'Measured on a 113-document FUNSD+ split that was also used to select checkpoints.',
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
    sections: [
      {
        title: 'Overview',
        body: 'We trained Soft Actor-Critic policies to fly simulated courses at three difficulty levels, using depth images and the drone’s state.',
      },
      {
        title: 'Key finding',
        body: 'Longer training did not mean a better policy. Success on the Medium course fell from 90% at 300,000 transitions to 46% at 500,000, so we selected checkpoints on success rate, collision rate and return.',
      },
      {
        title: 'Result',
        body: 'In separate 100-episode final tests, the selected checkpoints succeeded in 100% of Easy, 93% of Medium and 94% of Hard runs.',
      },
    ],
    stack: ['PyTorch', 'Stable-Baselines3', 'Soft Actor-Critic'],
    metrics: {
      title: 'Success rate in final tests',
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
    sections: [
      {
        title: 'Overview',
        body: 'The pipeline searches several job boards, removes duplicates, scores each role against a profile and drafts tailored documents.',
      },
      {
        title: 'Safeguards',
        body: 'A rule-based verifier checks each rewritten claim for skills and figures that are not in the profile. If a second attempt also fails, the original wording is restored. A state machine holds every application for review, and automatic submission is off by default.',
      },
      {
        title: 'Status',
        body: 'In development, with form handlers for SEEK, Greenhouse, Lever and Workday.',
      },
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
    sections: [
      {
        title: 'Overview',
        body: 'A LightGBM model forecasts retail sales from a public Kaggle dataset, served through a typed FastAPI service with validated inputs.',
      },
      {
        title: 'Monitoring',
        body: 'Evidently measures how far incoming data has drifted from the training data. Prometheus collects the metrics and Grafana displays them.',
      },
      {
        title: 'Release gate',
        body: 'GitHub Actions runs linting and tests, then scores a fixed set of AI-generated answers. A score below 0.7 stops the release.',
      },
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
