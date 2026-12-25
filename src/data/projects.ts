import type { Project, SideProject } from '../types'

const GITHUB = 'https://github.com/Anh-D-Tran030/'

export const projects: Project[] = [
  {
    id: 'operational-rag',
    title: 'Operational RAG',
    story: 'When a good average hides refused questions',
    summary:
      'A question-answering system that combines written procedures with figures from a database, using retrieval-augmented generation (RAG). While testing it, I found that a run could refuse almost every question and still pass.',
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
          'I planned to call it ready once its average evaluation scores passed a threshold. To support that, I wrote a check for whether each generated SQL query really answered its question. A review found that it accepted some incorrect queries.',
          'I also changed a second check, which had been refusing correct queries. After two rounds of review, it was letting through incorrect ones that the old version had blocked. I left both changes out and asked whether the evaluation as a whole could be trusted.',
        ],
      },
      {
        title: 'What the average left out',
        text: [
          'When the system refused a question before writing an answer, there was nothing to score, so that question was missing from the average. I built a test case to see how far this could go. Of 23 questions with known answers, one was answered and 22 were refused. The evaluation still passed that run, because it averaged only the one answer.',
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
    link: { label: 'My SAC work in the team repository', href: 'https://github.com/Quang0309/AutoPilotDrone/tree/quangn/reward_modify_test/sac_submission' },
    sections: [
      {
        title: 'The problem',
        text: [
          'The drone gets a small depth image, readings of its own motion and the position of its target. It has to reach a target without hitting anything.',
          'I trained it in three stages. Easy is open flight, Medium adds an obstacle near the direct path, and Hard puts the drone in a two-metre cage and varies the obstacle’s position more. Each stage started from the best policy, the trained model that flies the drone, from the stage before.',
        ],
      },
      {
        title: 'Choosing which version to keep',
        text: [
          'On Medium, I saved a copy of the model, called a checkpoint, every 50,000 training steps. I tested each one on the same 50 simulated flights. Success reached 90% at 300,000 steps. By 500,000 steps it had fallen to 46%, and 42% of flights ended in a collision.',
          'That’s why I selected checkpoints by success and collision rate, a rule I had set before training, and not by how long they had trained.',
        ],
      },
      {
        title: 'A good score that didn’t hold',
        text: [
          'An earlier Medium run had also reached 90% on those 50 flights. On 100 new ones, the same checkpoint managed 82% with 16% collisions, over my 10% limit. I trained again with a different random seed, and that run’s best checkpoint held up.',
        ],
        flow: {
          title: 'How a policy moves to the next stage',
          steps: ['Train', 'Test checkpoints', 'Pick the best', 'Test on 100 new flights', 'Next stage'],
          gate: 3,
          pass: { action: 'Second run', outcome: '93% success and 5% collisions. It moves on to Hard.' },
          stop: { action: 'First run', outcome: '82% success and 16% collisions. It fails the check.' },
        },
      },
      {
        title: 'Results in simulation',
        text: [
          'My policies were tested only in simulation. The team also flew a real Tello drone, using a policy that a teammate trained with a different method (PPO) and deployed.',
        ],
        metrics: {
          title: 'Success on 100 new flights per stage',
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
        items: ['Selected policies for all three stages, each tested on 100 new flights.'],
      },
      {
        title: 'Limits',
        items: [
          'Results changed between training runs. Medium had two full runs, plus a short pilot and failed attempts to continue the first. Easy and Hard had one completed run each.',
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
    story: 'Learning from labels that are mostly empty',
    summary:
      'It turns scanned forms into structured records. I worked on finding each field and its value, using training data where 89% of the tokens had no field label.',
    facts: [
      {
        label: 'Context',
        value: 'UTS project, team of three. Listed in the 2026 UTS AI Showcase as a LayoutLMv3 project.',
      },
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
          'UniForm matches a scan to a known template and then extracts its fields. I fine-tuned and evaluated LayoutLMv3 for the extraction step. My teammates built the template matching and the GeoLayoutLM model that the finished app uses for extraction. My LayoutLMv3 service is included as an alternative.',
        ],
        flow: {
          title: 'How a form becomes a record',
          steps: ['Scanned form', 'Read the words', 'Match the template', 'Label fields and values', 'Structured record'],
          pass: { action: 'Follow a form', outcome: 'The fields are ready for other software to use.' },
        },
      },
      {
        title: 'Handling rare labels',
        text: [
          'I prepared 1,026 training forms by lining up the words from OCR with the labelled fields. After that step, 89% of the tokens (words or parts of words) carried no field label. A model could ignore every field and still get 89% of the tokens right.',
          'I gave the rare classes more weight in training. I also scored the model with F1, which balances missed fields against wrong ones. A model that ignored every field would score zero.',
        ],
      },
      {
        title: 'Results',
        text: [
          'The model found field names more reliably than values. The team’s LayoutLMv2 baseline scored 77.2%, but it was trained and scored with a different set of labels, so the two scores can’t be compared directly.',
        ],
        metrics: {
          title: 'F1 of my fine-tuned LayoutLMv3',
          items: [
            { label: 'Overall', value: 81.0, highlight: true },
            { label: 'Field names', value: 82.4 },
            { label: 'Values', value: 79.4 },
          ],
          note: 'Measured on 113 scanned forms from the FUNSD+ dataset. I also used them to choose the checkpoint, so expect a lower score on new forms.',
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
          'My labelling rule left many words in longer fields unlabelled, so 89% is higher than it should be. Long values are also often cut short.',
          'If OCR misreads a word, the mistake carries through to the record.',
          'The training forms are scans from the 1980s and 1990s, so modern forms may be harder.',
        ],
      },
      {
        title: 'What I’d try next',
        items: [
          'Fix the labelling rule, and keep a separate set of forms that is never used to choose a checkpoint.',
          'Compare my model with GeoLayoutLM on the same labels and forms. I’ve looked into GeoLayoutLM but haven’t trained it.',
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
      'A sales forecasting model taken past the notebook, with an API, drift checks, a model registry and automated tests. When a drift check crosses its threshold, a new model is trained, but a person decides whether to release it.',
    status: 'Demo on public Kaggle data, not used in production.',
    notes: [
      {
        title: 'Works now',
        text: 'Forecast API, model registry and a release step that needs my approval. I’ve run the full loop from retraining to a released image.',
      },
      {
        title: 'Known limits',
        text: 'The drift check raises false alarms because its reference data doesn’t match. Scheduled retraining is off.',
      },
      { title: 'Next', text: 'Rebuild the reference data, then fix the retraining job.' },
    ],
    stack: 'LightGBM, FastAPI, MLflow, Evidently, Prometheus, Docker, GitHub Actions',
    link: { label: 'Code on GitHub', href: `${GITHUB}MLOps-Loop-Portfolio` },
  },
  {
    id: 'job-agent',
    title: 'Job Agent',
    summary:
      'Finds roles and drafts applications. A rule-based check rejects unlisted skills and some kinds of invented numbers, and every application waits for my review by default.',
    status: 'In development.',
    stack: 'Python, Playwright, SQLite, Streamlit',
    link: { label: 'Code on GitHub', href: `${GITHUB}Job-Agent` },
  },
]
