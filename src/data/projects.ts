// One object per project. To add a new project later, add a new object here —
// the ProjectCard component (in components/) will automatically render it.

// Importing images (instead of writing a raw URL string) lets Vite bundle
// them into the build and gives us a broken-link error at build time if a
// file ever goes missing, instead of a silent 404 on the live site.
import zapWorkflow from '../assets/projects/zap-workflow.png'
import agentPrompt from '../assets/projects/agent-prompt.png'
import errorLogSheet from '../assets/projects/error-log-sheet.png'
import pivotTable from '../assets/projects/pivot-table.png'
import type { Project } from '../types'

const projects: Project[] = [
  {
    id: 'salesforce-flow-log',
    title: 'Turning Email Noise Into Actionable Data',
    subtitle:
      'AI-Powered Salesforce Flow Error Log · Hire Human (Powered by LaunchCode) Capstone',
    status: 'Complete · July 2026',
    tags: [
      'Zapier',
      'AI Agent',
      'Gmail API',
      'Google Sheets',
      'Workflow Automation',
      'Prompt Engineering',
    ],
    problem:
      "A Salesforce administrator's inbox was flooded with unstructured Flow error notification emails, no centralized logging, no trend visibility, and no way to prioritize fixes. Critical failures could go unresolved for days because triage required manually reading and categorizing every single email.",
    solution:
      'I designed and built a three-step automated workflow: a Gmail trigger watches for incoming error emails, a Zapier AI agent reads each one and extracts six structured data points (environment, timestamp, flow name, flow type, failing element, error message), and Google Sheets logs the structured data automatically with a live pivot table summarizing trends by flow type and environment.',
    results: [
      { value: '100%', label: 'extraction accuracy across 25 test emails' },
      { value: '62%', label: 'faster than manual (47s vs 2m 5s per email)' },
      { value: '~334 hrs', label: 'projected annual capacity recovered' },
      { value: '~$14,522', label: 'projected annual value of recovered time' },
    ],
    process:
      "I tested three approaches before landing on the final design: a basic Zap (too limited on insight), a Zap with an AI step (failed, the output schema couldn't reliably pass structured data downstream), and a Zapier AI Agent (succeeded consistently across every test email). I evaluated the final solution against a four-lens framework, operational performance, risk & governance, implementation & maintenance, and scale & economics, and built in explicit guardrails: the agent is instructed to return \"Not Found\" rather than invent missing data, and sensitive identifiers are sanitized before anything is logged.",
    images: [
      {
        src: zapWorkflow,
        caption: 'Three-step automation: Gmail trigger → AI Agent → Google Sheets',
      },
      {
        src: agentPrompt,
        caption: 'Agent prompt: strict extraction & sanitization rules',
      },
      {
        src: errorLogSheet,
        caption: 'Structured error log, auto-populated from raw emails',
      },
      {
        src: pivotTable,
        caption: 'Live pivot table: error trends by flow type & environment',
      },
    ],
    link: null,
  },
  {
    id: 'podcast-summarizer',
    title: 'Podcast Summarizer',
    subtitle: 'End-to-End Podcast Transcription & Summarization Pipeline',
    status: 'Complete · August 2026',
    tags: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'Docker',
      'OpenAI Whisper API',
      'Anthropic Claude API',
      'Google Sheets API',
      'Spotify Web API',
      'APScheduler',
    ],
    problem:
      "I listen to a lot of podcasts while multitasking, which makes it easy to miss details and hard to go back and find what actually mattered in an episode afterward.",
    solution:
      "Adding an episode to a dedicated Spotify playlist kicks off the whole pipeline: a scheduled background job checks the playlist, locates the episode's audio through its RSS feed, transcribes it with OpenAI's Whisper API, and summarizes it into organized notes with Anthropic's Claude API. Results are saved to both a Google Sheet and a browsable in-app archive.",
    results: [],
    process:
      "The stack was chosen deliberately to match the technologies used at companies I'm targeting in my job search: a FastAPI backend backed by PostgreSQL and SQLAlchemy, a React and TypeScript frontend, and the backend containerized with Docker Compose for one-command local setup.",
    images: [],
    link: 'https://github.com/Lyndseydj1808/podcast-summarizer',
  },
  {
    id: 'little-creatures-feel-big',
    title: 'Little Creatures Feel Big',
    subtitle: 'LaunchCode Capstone Project · Full-Stack Application',
    status: 'In Progress · Expected Oct 2026',
    tags: ['Java', 'Spring Boot', 'JavaScript', 'Node.js', 'React', 'SQL'],
    problem: null,
    solution:
      'A full-stack application built end-to-end, from front-end UI through backend logic and database design. The front end is fully functional; the backend is currently in active development as part of my LaunchCode coursework.',
    results: [],
    process: null,
    images: [],
    link: 'https://github.com/Lyndseydj1808/unit-1-project-Lyndsey-C',
  },
]

export default projects
