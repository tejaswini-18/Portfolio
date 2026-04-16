import { motion } from 'framer-motion'
import PageWrapper from './PageWrapper'
import ProjectCard from './ProjectCard'

// ─── YOUR PROJECTS ────────────────────────────────────────────────────────────
// Add or remove project objects here. Fields:
//   name        – project title
//   description – 2–3 sentence summary
//   tags        – array of tech strings
//   demoLink    – live demo URL (or null to hide button)
//   githubLink  – GitHub URL  (or null to hide button)
const PROJECTS = [
  {
    name: 'Exoplanet Classification Using Machine Learning',
    description: 'Built supervised ML classifiers to identify exoplanets from NASA datasets, improving prediction accuracy through feature selection and normalization. Evaluated model performance using accuracy, precision, recall, and confusion matrices. Collaborated with an international team under mentorship from Stanford and MIT alumni.',
    tags: ['Python', 'Scikit-learn', 'Data Preprocessing', 'NASA Datasets'],
    demoLink: null,
    githubLink: 'https://github.com/tejaswini-18',
  },
  {
    name: 'PrithviX',
    description: 'Designed a multi-agent AI system for demand forecasting and sustainable warehouse decision making using IBM watsonx Orchestrate ADK. Built time series forecasting pipelines with Prophet, integrated SHAP-based explainability, and containerized services with Docker.',
    tags: ['IBM watsonx Orchestrate', 'FastAPI', 'PostgreSQL', 'Docker', 'Prophet', 'SHAP'],
    demoLink: null,
    githubLink: 'https://github.com/tejaswini-18/IBMxORCHESTRATE',
  },
  {
    name: 'Oratio',
    description: 'Developed backend logic to detect and flag biased language using rule-based and ML-driven approaches. Improved content quality by identifying biased patterns across written text. Supported integration into Gmail, Google Docs, and browser extensions for real-time feedback.',
    tags: ['Python', 'Machine Learning', 'NLP'],
    demoLink: null,
    githubLink: 'https://github.com/tejaswini-18/Oratio',
  },
  {
    name: 'Smart India Hackathon 2025',
    description: 'Built core gameplay mechanics in Unity using C# for an environmental awareness platform. Collaborated in a fast-paced team environment to deliver a working prototype within strict deadlines.',
    tags: ['Unity', 'C#', 'Game Development'],
    demoLink: null,
    githubLink: 'https://github.com/tejaswini-18/SIH-2025-Project',
  },
  {
    name: 'Sentiment Analysis on Movie Reviews',
    description: 'Built a sentiment classification model to label movie reviews as positive or negative. Preprocessed text data and extracted features using TF-IDF. Trained and evaluated ML models using accuracy-based metrics.',
    tags: ['Python', 'NLP', 'Scikit-learn', 'TF-IDF'],
    demoLink: null,
    githubLink: 'https://github.com/tejaswini-18/SentimentAnalysis',
  },
]

export default function Projects({ onBack, onNavigate }) {
  return (
    <PageWrapper section="projects" onBack={onBack} onNavigate={onNavigate}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 40 }}
      >
        <div style={{
          display: 'inline-block', background: 'var(--txt)', color: 'var(--bg)',
          padding: '4px 12px', fontSize: 12, textTransform: 'uppercase',
          letterSpacing: '0.15em', fontWeight: 'bold', marginBottom: '1rem',
        }}>
          Selected Works
        </div>
        <h2 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, margin: 0 }}>
          Projects
          <span style={{ color: 'var(--blue)' }}>.</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <ProjectCard {...p} />
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}
