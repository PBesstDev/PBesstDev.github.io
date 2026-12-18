import { useState, useEffect } from 'react';
import FlashcardsOriginal from './FlashcardsOriginal';
import CodeViewerModal from './CodeViewerModal';
import {
  MILESTONE_2_FILES,
  MILESTONE_3_FILES,
  MILESTONE_4_FILES,
} from '../data/milestoneCode';

const ARTIFACTS = [
  {
    id: 'enhancement-1',
    category: 'Software Design & Engineering',
    title: 'Enhancement One',
    summary:
      'Refactored the single-file client-side Flash Cards app into a modular full-stack React + Express architecture with user authentication, structured routing, and reusable UI components.',
    originalModal: {
      type: 'app',
      kicker: 'Enhancement One · Original Artifact',
      title: 'Flash Cards (Interactive Preview)',
    },
    enhancedModal: {
      type: 'code',
      kicker: 'Enhancement One · Enhanced (Milestone 2)',
      title: 'StudyApp — Modular React & Express Architecture',
      files: MILESTONE_2_FILES,
      defaultFile: 'src/App.jsx',
      featuredFiles: [
        'src/App.jsx',
        'src/components/Body.jsx',
        'src/components/Header.jsx',
        'src/components/StudyCard.jsx',
        'server/server.js',
        'server/routes/users.js',
      ],
    },
    skills: ['Architecture', 'Maintainability', 'Security'],
  },
  {
    id: 'enhancement-2',
    category: 'Algorithms & Data Structures',
    title: 'Enhancement Two',
    summary:
      'Upgraded keyword-only lookup to semantic vector search using text embeddings and similarity scoring, paired with an AI search interface and optimized query ranking.',
    originalModal: {
      type: 'code',
      kicker: 'Enhancement Two · Original (Milestone 2)',
      title: 'Milestone 2 — Keyword Search Baseline',
      files: MILESTONE_2_FILES,
      defaultFile: 'src/components/Search.jsx',
      featuredFiles: [
        'src/components/Search.jsx',
        'server/routes/databases.js',
        'src/components/StudyCardBody.jsx',
        'src/components/StudyCard.jsx',
      ],
    },
    enhancedModal: {
      type: 'code',
      kicker: 'Enhancement Two · Enhanced (Milestone 3)',
      title: 'Milestone 3 — Semantic Search & Embeddings',
      files: MILESTONE_3_FILES,
      defaultFile: 'server/utils/embedding.js',
      featuredFiles: [
        'server/utils/embedding.js',
        'src/components/SearchAI.jsx',
        'src/components/Search.jsx',
        'server/routes/databases.js',
        'server/server.js',
      ],
    },
    skills: ['Semantic Search', 'Vector Embeddings', 'Algorithmic Trade-offs'],
  },
  {
    id: 'enhancement-3',
    category: 'Databases',
    title: 'Enhancement Three',
    summary:
      'Enhanced database persistence with parameterized PostgreSQL queries, pgvector embedding storage, table-name validation, and containerized deployment support.',
    originalModal: {
      type: 'code',
      kicker: 'Enhancement Three · Original (Milestone 2)',
      title: 'Milestone 2 — Initial Database Layer',
      files: MILESTONE_2_FILES,
      defaultFile: 'server/db.js',
      featuredFiles: [
        'server/db.js',
        'server/routes/databases.js',
        'server/routes/saveload.js',
        'server/utils/protectTables.js',
        'server/utils/checkName.js',
      ],
    },
    enhancedModal: {
      type: 'code',
      kicker: 'Enhancement Three · Enhanced (Milestone 4)',
      title: 'Milestone 4 — Enhanced Database & Vector Storage',
      files: MILESTONE_4_FILES,
      defaultFile: 'server/routes/databases.js',
      featuredFiles: [
        'server/routes/databases.js',
        'server/db.js',
        'server/routes/saveload.js',
        'server/utils/protectTables.js',
        'DOCKER.txt',
      ],
    },
    skills: ['PostgreSQL & pgvector', 'SQL Security', 'Full-Stack'],
  },
];

export default function Artifacts() {
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    if (!activeModal || activeModal.type !== 'app') return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  return (
    <section>
      <h2>Capstone Artifacts &amp; Narratives</h2>
      <p className="muted">
        Compare the original submissions with their enhanced capstone milestones directly in the browser.
      </p>

      <div className="grid">
        {ARTIFACTS.map((item) => (
          <article className="card" key={item.id}>
            <span className="badge">{item.category}</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <div className="meta">
              {item.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="cta" style={{ justifyContent: 'flex-start', marginTop: '14px' }}>
              <button
                type="button"
                className="btn"
                onClick={() => setActiveModal(item.originalModal)}
              >
                Original
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => setActiveModal(item.enhancedModal)}
              >
                Enhanced
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeModal?.type === 'app' && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.title}
          onClick={() => setActiveModal(null)}
        >
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-kicker">{activeModal.kicker}</span>
                <h3>{activeModal.title}</h3>
              </div>
              <button
                type="button"
                className="chat-close"
                onClick={() => setActiveModal(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <FlashcardsOriginal />
            </div>
          </div>
        </div>
      )}

      {activeModal?.type === 'code' && (
        <CodeViewerModal
          kicker={activeModal.kicker}
          title={activeModal.title}
          files={activeModal.files}
          defaultFile={activeModal.defaultFile}
          featuredFiles={activeModal.featuredFiles}
          onClose={() => setActiveModal(null)}
        />
      )}
    </section>
  );
}
