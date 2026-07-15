export interface RepoProject {
  title: string;
  description: string;
  tech: string[];
  github: string;
}

// All non-fork, non-exercise repos from https://github.com/prithivprakash?tab=repositories
export const allProjects: RepoProject[] = [
  {
    title: 'Multi-Agent Financial Intelligence System',
    description:
      'LangGraph-powered multi-agent system that autonomously researches a company ticker and produces an investment brief — news sentiment, fundamentals, risk flags, and a buy/sell/hold call — with parallel agent execution for speed.',
    tech: ['LangGraph', 'FastAPI', 'yfinance', 'Tavily'],
    github: 'https://github.com/prithivprakash/financial-intel-system',
  },
  {
    title: 'The Legal Simplifier AI',
    description:
      'AI tool that turns contracts into plain-language summaries, answers semantic questions about the document, flags risks and obligations, and produces a redline comparison between two versions.',
    tech: ['Streamlit', 'Gemini API', 'NLP'],
    github: 'https://github.com/prithivprakash/legalAI',
  },
  {
    title: 'AI Code Review Assistant',
    description:
      'Full-stack assistant that reviews code, explains it, generates new code from natural language, and converts requirements into SQL — with pluggable LLM providers (Groq, OpenAI, Gemini).',
    tech: ['FastAPI', 'Next.js', 'LangChain'],
    github: 'https://github.com/prithivprakash/CodeReviewAssistant',
  },
  {
    title: 'Resume Classifier + Ranking Agent',
    description:
      'ML-powered resume classification system that matches resumes against job descriptions using TF-IDF vectorization and KNN similarity, with an LLM-based ranking agent layered on top.',
    tech: ['Python', 'FastAPI', 'Scikit-learn'],
    github: 'https://github.com/prithivprakash/resume-classifier',
  },
  {
    title: 'F1 Race Predictor',
    description:
      'End-to-end ML pipeline predicting Formula 1 race results from qualifying pace, FP2/Sprint long-run data, and engineered pace features using a trained XGBoost model, built on FastF1 timing data.',
    tech: ['Python', 'XGBoost', 'FastF1'],
    github: 'https://github.com/prithivprakash/f1-race-predictor',
  },
  {
    title: 'Uber Ride Analytics',
    description:
      'End-to-end data science pipeline over ride-booking data — revenue prediction, cancellation risk modeling, and route clustering (KMeans) — shipped with a Streamlit dashboard.',
    tech: ['Python', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/prithivprakash/Uber-Analytics',
  },
  {
    title: 'Haber-Bosch Process Optimization (OptiCheML)',
    description:
      'SVM models for fault detection and ammonia conversion-rate prediction in the Haber-Bosch process, plus parameter recommendations and byproduct energy-harvesting estimates. Built for a chemical engineering hackathon.',
    tech: ['Python', 'SVM', 'Scikit-learn'],
    github: 'https://github.com/prithivprakash/OptiCheML',
  },
  {
    title: 'Acoustic Seabed Analysis',
    description:
      'Underwater acoustic propagation modeling with BELLHOP via arlpy — eigenray arrivals, impulse response, and ray paths compared across seabed types (clay, sand, gravel, rock).',
    tech: ['Python', 'BELLHOP', 'arlpy'],
    github: 'https://github.com/prithivprakash/acoustic-seabed-analysis',
  },
  {
    title: 'IPL Data Analysis',
    description:
      'Exploratory analysis of historical IPL match data — win/loss trends, toss-decision patterns, toss-vs-match-win relationship, and home vs. away performance across seasons.',
    tech: ['Pandas', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/prithivprakash/IPL-Analysis',
  },
];
