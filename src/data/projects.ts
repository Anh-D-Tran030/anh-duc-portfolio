import type { Project, SideProject } from '../types'

const GITHUB = 'https://github.com/Anh-D-Tran030/'

export const projects: Project[] = [
  {
    id: 'operational-rag',
    title: 'Operational RAG',
    story: 'Testing the test',
    summary:
      'It answers questions that need a written procedure and a number from a database. I planned to release it once its average score was high enough, until I saw what that average left out.',
    facts: [
      { label: 'Context', value: 'Personal project, using synthetic data for one fictional venue' },
      { label: 'Status', value: 'In progress' },
      { label: 'Built with', value: 'Python, FastAPI, Qdrant, BM25, FlashRank, SQLAlchemy, RAGAS' },
    ],
    link: { label: 'Code on GitHub', href: `${GITHUB}rag-operational` },
    sections: [
      {
        title: 'The problem',
        text: [
          'A venue supervisor might ask how soon an incident has to be logged, and how many were logged on Friday. The first answer is in a written procedure. The second is in a database.',
          'Operational RAG searches the documents, writes a read-only SQL query for the number, and checks that the evidence supports its draft. If the evidence isn’t there, it should refuse to answer.',
        ],
      },
      {
        title: 'The first plan',
        text: [
          'I planned to call it ready once its average evaluation scores passed a threshold. While I was working towards that, a review of my new SQL evaluator found that it accepted some incorrect queries.',
          'I tightened the check that compares each query with its question. After two rounds of review, incorrect queries were still getting through. I left both changes out and looked at the evaluation itself.',
        ],
      },
      {
        title: 'What the average left out',
        text: [
          'When the system refused a question before writing an answer, there was nothing to score, so that question was missing from the average. I built a test case to see how far this could go. Of 23 questions with known answers, one was answered and 22 were refused. It passed.',
          'There was a second problem. When the model that checks answers returned an empty reply, the system recorded a rejection, just as if the model had said no. A fault looked like a decision.',
          'I now start with a different question: how badly could a system behave and still achieve this score?',
        ],
        flow: {
          title: 'How a question reaches the average',
          steps: ['Question', 'Find evidence', 'Write an answer', 'Score the answer', 'Average'],
          gate: 2,
          pass: { action: 'Answered', outcome: 'The answer is scored and counts towards the average.' },
          stop: {
            action: 'Refused',
            outcome: 'There is no answer to score, so the average never includes this question.',
          },
        },
      },
    ],
    standing: [
      {
        title: 'Done',
        items: [
          'Document search, read-only SQL and answers with citations.',
          'An audit of the evaluation, with a test that reproduces the missing refusals.',
        ],
      },
      {
        title: 'In progress',
        items: [
          'A fix that fails a run when too few questions are answered. It works locally and still needs review.',
        ],
      },
      {
        title: 'Still to do',
        items: [
          'Meet the release criteria. The system doesn’t meet them yet.',
          'Publish the audit. The public repository has an earlier version of the system.',
        ],
      },
    ],
  },
  {
    id: 'drone-navigation',
    title: 'Drone Navigation',
    story: 'More training made it worse',
    summary:
      'A simulated drone learns to fly around an obstacle using depth images. The version that trained longest crashed far more often than an earlier one.',
    facts: [
      { label: 'Context', value: 'UTS reinforcement learning project, team of three' },
      {
        label: 'My part',
        value: 'Training, evaluating and selecting the Soft Actor-Critic (SAC) policies in simulation',
      },
      { label: 'Status', value: 'Complete' },
      { label: 'Built with', value: 'PyTorch, Stable-Baselines3, Gymnasium, PyBullet' },
    ],
    link: { label: 'Team repository on GitHub', href: 'https://github.com/Quang0309/AutoPilotDrone' },
    sections: [
      {
        title: 'The problem',
        text: [
          'The drone gets a small depth image and readings of its own motion. It has to reach a target without hitting anything.',
          'I trained it in three stages. Easy is open flight, Medium adds an obstacle near the direct path, and Hard puts the drone in a two-metre cage and varies the obstacle’s position more. Each stage started from the policy selected in the one before.',
        ],
      },
      {
        title: 'More training made it worse',
        text: [
          'On Medium, I saved a checkpoint every 50,000 steps and tested each one on the same 50 episodes. Success reached 90% at 300,000 steps. By 500,000 steps it had fallen to 46%, and 42% of flights ended in a collision.',
          'So I selected checkpoints by success and collision rate, not by how long they had trained.',
        ],
      },
      {
        title: 'A good score that didn’t hold',
        text: [
          'An earlier Medium run had also reached 90% on those 50 episodes. On 100 new ones, the same checkpoint managed 82% with 16% collisions, over my 10% limit. I trained again with a different random seed, and that run’s best checkpoint held up.',
        ],
        flow: {
          title: 'How a policy moves to the next stage',
          steps: ['Train', 'Test checkpoints', 'Pick the best', 'Test on 100 new episodes', 'Next stage'],
          gate: 3,
          pass: { action: 'Second run', outcome: '93% success and 5% collisions. It moves on to Hard.' },
          stop: { action: 'First run', outcome: '82% success and 16% collisions. It fails the check.' },
        },
      },
      {
        title: 'Results in simulation',
        text: [
          'The team also flew a real Tello drone. That flight used a policy that a teammate trained with a different method, PPO, and deployed. My SAC policies were tested only in simulation.',
        ],
        metrics: {
          title: 'Success on 100 new episodes per stage',
          items: [
            { label: 'Easy', value: 100, highlight: true, detail: 'no collisions' },
            { label: 'Medium', value: 93, highlight: true, detail: '5% collisions' },
            { label: 'Hard', value: 94, highlight: true, detail: '6% collisions' },
          ],
          note: 'The rest of the Medium failures left the flight area.',
        },
        demo: {
          src: '/demo/drone-hard.mp4',
          poster: '/demo/drone-hard.jpg',
          width: 1400,
          height: 600,
          caption:
            'One successful flight on Hard, at half speed. The top view and the depth image the policy receives are on the right.',
        },
      },
    ],
    standing: [
      {
        title: 'Done',
        items: ['Selected policies for all three stages, each tested on 100 new episodes.'],
      },
      {
        title: 'Limits',
        items: [
          'Results changed between training runs. Medium was trained twice, and Easy and Hard once each.',
          'Simulation results don’t show how these policies would fly on a real drone.',
        ],
      },
      {
        title: 'What I’d try next',
        items: ['Repeat every stage with several random seeds, then test on a real drone.'],
      },
    ],
  },
  {
    id: 'uniform',
    title: 'UniForm',
    story: 'Reading forms when most words don’t matter',
    summary:
      'It turns scanned forms into structured records. I worked on finding each field and its value, in data where 89% of the tokens belong to neither.',
    facts: [
      { label: 'Context', value: 'UTS project, team of three, shown at the UTS AI Showcase' },
      {
        label: 'My part',
        value: 'Key-value extraction: data preparation, fine-tuning LayoutLMv3, experiments and evaluation',
      },
      { label: 'Status', value: 'Complete' },
      { label: 'Built with', value: 'PyTorch, Hugging Face Transformers, LayoutLMv3, FastAPI' },
    ],
    link: { label: 'Code on GitHub', href: `${GITHUB}UniForm` },
    sections: [
      {
        title: 'The problem',
        text: [
          'People read a form by where things sit on the page. A name is a name because it’s next to the word “Name”. Software has to learn that from the words and their positions.',
          'UniForm matches a scan to a known template and then extracts its fields. I worked on the extraction. Template matching was built by the rest of the team.',
        ],
        flow: {
          title: 'How a form becomes a record',
          steps: ['Scanned form', 'Match the template', 'Read the words', 'Label fields and values', 'Structured record'],
          pass: { action: 'Follow a form', outcome: 'The fields are ready for other software to use.' },
        },
      },
      {
        title: 'Most of the words don’t matter',
        text: [
          'I prepared 1,026 training forms by lining up the words from OCR with the labelled fields. Once the forms were ready, 89% of the tokens belonged to no field. A model could ignore every field and still get 89% of the tokens right.',
          'I gave the rare classes more weight in training. I also scored the model with F1 on whole fields and values, so ignoring them would score zero.',
        ],
      },
      {
        title: 'Results',
        text: [
          'LayoutLMv3 scored higher than the team’s LayoutLMv2 baseline. The two runs also used different labels and training settings, so the model may not explain the whole gap.',
        ],
        metrics: {
          title: 'F1 on whole fields and values',
          items: [
            { label: 'LayoutLMv3, my model', value: 81.0, highlight: true },
            { label: 'LayoutLMv2, team baseline', value: 77.2 },
          ],
          note: 'Measured on 113 FUNSD+ forms. I also used them to choose the checkpoint, so expect a lower score on new forms.',
        },
      },
    ],
    standing: [
      {
        title: 'Done',
        items: ['Data preparation, fine-tuning and evaluation of the extraction model.'],
      },
      {
        title: 'Limits',
        items: [
          'Long values are often cut short.',
          'If OCR misreads a word, the mistake carries through to the record.',
          'The training forms are scans from the 1980s and 1990s, so modern forms may be harder.',
        ],
      },
      {
        title: 'What I’d try next',
        items: [
          'Keep a separate set of forms that is never used to choose a checkpoint.',
          'Try GeoLayoutLM, which I’ve looked into but haven’t trained.',
        ],
      },
    ],
  },
]

export const sideProjects: SideProject[] = [
  {
    id: 'mlops-loop',
    title: 'MLOps Loop',
    summary:
      'A sales forecasting model taken past the notebook, with an API, drift checks, a model registry and automated tests. When the data shifts, a new model is trained, but a person decides whether to release it.',
    status:
      'I’ve run the full loop, from retraining to an approved release. It uses public Kaggle data and simulated drift, and the scheduled retraining job currently needs fixing.',
    stack: 'LightGBM, FastAPI, MLflow, Evidently, Prometheus, Docker, GitHub Actions',
    link: { label: 'Code on GitHub', href: `${GITHUB}MLOps-Loop-Portfolio` },
  },
  {
    id: 'job-agent',
    title: 'Job Agent',
    summary:
      'Finds roles and drafts applications. A rule-based check rejects skills and numbers that aren’t in my profile, and every application waits for my review by default.',
    status: 'In development.',
    stack: 'Python, Playwright, SQLite, Streamlit',
    link: { label: 'Code on GitHub', href: `${GITHUB}Job-agent-plan` },
  },
]
