export const site = {
  name: 'Anh Duc Tran',
  role: 'Applied AI, machine learning and backend',
  pitch: 'I build AI systems that cite their sources and decline to answer when the evidence isn’t there.',
  about:
    'Final-year Bachelor of Artificial Intelligence student at UTS, and co-founder and CTO of Vaylo Technologies.',
  availability: 'I’m looking for an applied AI, machine learning or backend internship in Sydney.',
  email: 'trananhduc10022007@gmail.com',
  github: 'https://github.com/Anh-D-Tran030',
  linkedin: 'https://www.linkedin.com/in/anh-tran-39b484305/',
}

/** Two items from the project’s own evaluation set, with their expected answers. */
export const featured = {
  project: 'operational-rag',
  caption: 'Expected answers from its 30-question evaluation set',
  examples: [
    {
      question: 'What is the licensed patron capacity?',
      answer: '450 patrons.',
      source: 'Source: compliance document, section 1',
    },
    {
      question: 'What does it cost to book a function room?',
      answer: 'Not available in the documents.',
      source: 'No supporting source, so no answer is given',
    },
  ],
} as const
