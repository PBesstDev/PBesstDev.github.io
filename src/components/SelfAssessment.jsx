import { useState } from 'react';
import TabButton from './TabButton';

const SKILLS = [
  'React & JavaScript',
  'Java / Android',
  'Node.js & Express',
  'Data Structures & Algorithms',
  'PostgreSQL & pgvector',
  'SQLite & Databases',
  'Secure Software Design',
  'Docker & Git',
];

const ASSESSMENT_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'enhancements', label: 'Enhancements' },
  { id: 'security', label: 'Security' },
  { id: 'ahead', label: 'Looking Ahead' },
];

export default function SelfAssessment({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section className="hero">
      <p className="eyebrow">Computer Science ePortfolio</p>
      <h1>PBesstDev</h1>
      <p className="tagline">
        Software Engineer focused on full-stack applications, algorithmic efficiency, and secure system design.
      </p>

      <div className="cta">
        <button
          type="button"
          className="btn primary"
          onClick={() => onNavigate('Artifacts')}
        >
          Explore Capstone Artifacts
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => onNavigate('Projects')}
        >
          View Completed Projects
        </button>
      </div>

      <article className="card assessment-card">
        <div className="assessment-top">
          <span className="badge">Professional Self-Assessment</span>
          <div className="assessment-tabs" role="tablist" aria-label="Self-Assessment Sections">
            {ASSESSMENT_TABS.map((tab) => (
              <TabButton
                key={tab.id}
                isSelected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </TabButton>
            ))}
          </div>
        </div>

        <div className="assessment-body" role="tabpanel">
          {activeTab === 'overview' && (
            <>
              <h3>Overview</h3>
              <p>
                Completing the Computer Science program at Southern New Hampshire University has
                shaped my transition from writing isolated academic scripts to architecting
                full-stack, data-driven software systems. My focus within computer science centers
                on <strong>full-stack software engineering and AI-integrated applications</strong>—specifically
                building responsive user interfaces backed by secure APIs, relational and vector
                databases, and practical machine learning pipelines.
              </p>
              <p>
                This ePortfolio brings together my coursework, code review, and capstone
                enhancements to demonstrate how I approach real-world engineering problems with
                maintainability, performance, and security in mind.
              </p>
            </>
          )}

          {activeTab === 'collaboration' && (
            <>
              <h3>Collaboration and Technical Communication</h3>
              <p>
                Modern software engineering is rarely a solo effort, and throughout the program I
                learned that clean architecture and clear documentation are foundational to team
                decision-making. In my capstone project, <strong>StudyApp</strong>, I structured
                the codebase into modular frontend components (<code>Header</code>,{' '}
                <code>Body</code>, <code>Search</code>, <code>Create</code>, <code>SaveLoad</code>,{' '}
                <code>StudyCard</code>) and separated backend concerns into dedicated Express
                routers and utility modules (<code>users.js</code>, <code>databases.js</code>,{' '}
                <code>saveload.js</code>, <code>embedding.js</code>). Pairing this structure with
                comprehensive setup documentation—including a detailed <code>README.md</code> and
                step-by-step <code>DOCKER.txt</code> container instructions—ensures another
                developer or stakeholder can onboard and evaluate the system without friction.
              </p>
              <ul className="assessment-list">
                <li>
                  <strong>Oral & Visual Walkthrough:</strong> Delivering an informal code review
                  video tailored to peers and engineering managers, focusing on existing
                  functionality, architectural weaknesses, and the rationale behind each planned
                  enhancement.
                </li>
                <li>
                  <strong>Written Narratives:</strong> Documenting the technical trade-offs, design
                  decisions, and measurable outcomes behind every milestone.
                </li>
                <li>
                  <strong>User-Centered Presentation:</strong> Designing this React and Vite GitHub
                  Pages ePortfolio with interactive before-and-after previews so recruiters and
                  reviewers can inspect both the original prototype and the enhanced source code
                  directly in the browser.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'enhancements' && (
            <>
              <h3>Capstone Enhancements: Bridging Theory and Practice</h3>
              <p>
                To demonstrate comprehensive growth across all three core computer science
                categories, I evolved a single-file, client-side <strong>Flash Cards</strong>{' '}
                prototype (originally reliant on browser <code>localStorage</code> and basic subject
                filtering) into <strong>StudyApp</strong>, a full-stack, semantically searchable
                study platform.
              </p>

              <h4>Software Design and Engineering</h4>
              <p>
                Refactored the standalone prototype into a decoupled client-server architecture
                using <strong>React, Vite, Node.js, and Express</strong>. On the frontend, I
                implemented a stateful single-page tab workflow, reusable form and dropdown
                components, and interactive draggable flashcards (<code>react-draggable</code>) that
                allow users to flip cards and swipe left to keep or right to discard. On the
                backend, I built RESTful API routes supporting user authentication, flashcard CRUD
                operations, and bulk subject import/export across <code>.csv</code>,{' '}
                <code>.json</code>, and <code>.jsonl</code> formats.
              </p>

              <h4>Algorithms and Data Structures</h4>
              <p>
                Moved beyond exact-match SQL <code>ILIKE</code> substring lookups by integrating{' '}
                <strong>semantic vector search</strong> powered by Hugging Face Transformers (
                <code>Xenova/all-MiniLM-L6-v2</code>) to convert flashcard text and user queries
                into 384-dimensional normalized vector embeddings. To balance recall quality and
                query latency, I paired cosine distance ranking (<code>{'<=>'}</code>)with{' '}
                <strong>HNSW indexing</strong> (<code>vector_cosine_ops</code>) in PostgreSQL and
                instrumented database calls with a custom performance timer (<code>dbTimer.js</code>
                ).
              </p>

              <h4>Databases</h4>
              <p>
                Replaced ephemeral client-side storage with a persistent <strong>PostgreSQL</strong>{' '}
                database layer managed through connection pooling (<code>pg</code>) and containerized
                via <strong>Docker</strong> (<code>pgvector/pgvector:pg19</code>). Implemented
                dynamic per-subject table creation, automated schema migration and vector column
                provisioning (<code>ensureVectorColumn</code>), and startup embedding backfilling (
                <code>backfillEmbeddings</code>) so newly uploaded datasets are immediately
                searchable in vector space.
              </p>
            </>
          )}

          {activeTab === 'security' && (
            <>
              <h3>Security Mindset</h3>
              <p>
                Anticipating adversarial exploits was a continuous priority throughout my capstone
                enhancements rather than an afterthought. As I moved the application from a local
                prototype to a networked full-stack system, I systematically mitigated common web
                and database vulnerabilities:
              </p>
              <ul className="assessment-list">
                <li>
                  <strong>Credential Protection:</strong> Replaced plaintext password handling with{' '}
                  <code>bcrypt</code> hashing (12 salt rounds) during registration and{' '}
                  <code>bcrypt.compare</code> during login, ensuring raw credentials are never
                  stored or returned to the client.
                </li>
                <li>
                  <strong>Session & Access Control:</strong> Implemented{' '}
                  <code>express-session</code> with <code>httpOnly</code> and{' '}
                  <code>sameSite: 'lax'</code> cookies, enforced authentication across
                  database and file-transfer routes via <code>requireLogin</code> middleware, and
                  restricted administrative modifications to sensitive tables using{' '}
                  <code>protectTables</code>.
                </li>
                <li>
                  <strong>SQL Injection Prevention:</strong> Combined parameterized PostgreSQL
                  queries (<code>$1</code>, <code>$2</code>, etc.) for all user-supplied values with
                  strict regular-expression validation (<code>checkName.js</code>) on dynamic table
                  identifiers, blocking unsafe characters and unauthorized access to the{' '}
                  <code>users</code> table.
                </li>
                <li>
                  <strong>Secret Management:</strong> Isolated database credentials and session
                  secrets in environment variables (<code>dotenv</code>) excluded from version
                  control.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'ahead' && (
            <>
              <h3>Portfolio Integration and Looking Ahead</h3>
              <p>
                Alongside my <strong>StudyApp</strong> capstone, this ePortfolio highlights my
                versatility across platforms—including my native{' '}
                <strong>Android Inventory App</strong> built with SQLite persistence and runtime SMS
                alert handling, as well as this custom React ePortfolio itself.
              </p>
              <p>
                Together, these projects reflect my ability to take an idea from an initial
                prototype through architectural refactoring, algorithmic optimization, database
                engineering, and secure deployment. As I move forward in my career as a software
                engineer, I am prepared to contribute to collaborative engineering teams, make
                grounded architectural trade-offs, and build reliable, user-focused software that
                delivers measurable value.
              </p>
            </>
          )}
        </div>

        <ul className="skills">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}