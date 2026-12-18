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
                shaped my transition from a student writing isolated academic scripts to a developer
                formulating and bringing to life full-stack, data-driven software systems. The focus
                of my degree revolved around <strong>full-stack software engineering</strong>,
                re-aligning a bit towards <strong>AI-integrated applications</strong> to accommodate
                the evolving field of study. Specifically, my concentration articulated the building
                of responsive user interfaces backed by secure APIs, setting up conventional
                (relational) databases — as well as implementing the more cutting-edge, vector-based
                databases associated with LLMs and AI.
              </p>
              <p>
                Building on the latter, my education also touched on practical machine learning
                pipelines and the fine-tuning therein. This ePortfolio brings together the fruition
                of my 4 years: my coursework, my code review, and my capstone enhancements all
                stacked side by side to demonstrate how I've come to approach real-world
                engineering problems with a security-first mindset and quality-driven code.
              </p>
            </>
          )}

          {activeTab === 'collaboration' && (
            <>
              <h3>Collaboration and Technical Communication</h3>
              <p>
                Modern software engineering is rarely a solo endeavor — though with the advent of AI
                code-monkeys, it might be heading in that direction. Luckily, my professors and I
                undertook this journey with the assumption that human interaction will always be a
                necessity and not a luxury. As such, the program has drilled into me again and again
                that clean architecture and thorough documentation are quintessential to sound team
                decision-making. Conversely, my Capstone was done with minimal collaboration, and
                yet I nevertheless structured the codebase into modular frontend components (
                <code>Header</code>, <code>Body</code>, <code>Search</code>, <code>Create</code>,{' '}
                <code>SaveLoad</code>, <code>StudyCard</code>) and separated my backend concerns
                into dedicated Express routers and utility modules (<code>users.js</code>,{' '}
                <code>databases.js</code>, <code>saveload.js</code>, <code>embedding.js</code>,
                etc.) as one would expect when working with a small team. Pairing this structure
                with comprehensive setup documentation — including a detailed <code>README.md</code>{' '}
                and step-by-step <code>DOCKER.txt</code> container instructions — ensures that
                another developer or stakeholder can onboard, run, and evaluate the system without
                friction.
              </p>
              <p>
                I've reinforced team-oriented development through multiple forms of technical
                communication, to include:
              </p>
              <ul className="assessment-list">
                <li>
                  <strong>Oral & Visual Walkthrough:</strong> I've delivered informal code
                  review videos tailored to peers, co-workers, and engineering managers, wherein I
                  focused on existing functionality, bringing up visible architectural weaknesses,
                  their possible solutions, and the rationale behind every one of those
                  enhancements.
                </li>
                <li>
                  <strong>Written Narratives:</strong> My code includes documentation of the
                  technical trade-offs, design decisions, and measurable outcomes behind every
                  milestone (equivalent of a “sprint” in Agile methodology).
                </li>
                <li>
                  <strong>User-Centered Presentation:</strong> I have also designed this React and
                  Vite GitHub Pages ePortfolio with interactive before-and-after previews so
                  recruiters and reviewers can inspect both the original prototype and the enhanced
                  source code directly in the browser.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'enhancements' && (
            <>
              <h3>Capstone Enhancements: Bridging Theory and Practice</h3>
              <p>
                To demonstrate comprehensive growth across — and the grasp of — all three core
                computer science categories, I evolved a single-file, client-side{' '}
                <strong>Flash Cards</strong> prototype (originally a Minimum Viable Product (MVP)
                mock-up reliant on browser <code>localStorage</code> and basic subject filtering)
                into <strong>StudyApp</strong>, a full-stack, semantically searchable study
                platform.
              </p>

              <h4>Software Design and Engineering</h4>
              <p>
                For the first enhancement, I refactored the initial prototype into a decoupled
                client-server architecture using <strong>React, Vite, Node.js, and Express</strong>.
                On the frontend, this meant implementing a stateful single-page tab workflow,
                implementing reusable forms and dropdown components, as well as utilizing the work of
                others in the importing of libraries so that my app would have a more natural feel
                to the concept of “dragging” the flashcards off-screen. On the backend,
                I built RESTful API routes supporting user authentication, flashcard CRUD
                operations, and bulk subject import/export across <code>.csv</code>,{' '}
                <code>.json</code>, and <code>.jsonl</code> formats. All in all, these updates
                transformed a brittle local tool into a scalable, multi-user web application.
              </p>

              <h4>Algorithms and Data Structures</h4>
              <p>
                For my second enhancement, I addressed a core limitation of traditional study tools:
                oftentimes, the student remembers the general concept without memorizing the exact
                wording of the question. But how would such a user find the relative card if they
                kinda-sorta know the gist, but are missing key phrases? Moving beyond the baseline
                SQL <code>ILIKE</code> substring search, I integrated{' '}
                <strong>semantic vector searching</strong> powered by a lightweight Transformers LLM
                to convert flashcard text and user queries into 384-dimensional normalized vector
                embeddings. Vectors with larger dimensions would naturally produce better results,
                but alas — I do not have access to data-center-quality machines whereupon I can run
                such massive models. Yet.
              </p>
              <p>
                To manage the algorithmic trade-offs between recall quality and query latency, I
                paired cosine distance ranking (<code>{'<=>'}</code>) with{' '}
                <strong>HNSW (Hierarchical Navigable Small World) indexing</strong> (
                <code>vector_cosine_ops</code>) in PostgreSQL, and instrumented the database calls
                with a custom performance timer (<code>dbTimer.js</code>). In human-speak, I
                segmented off only the most relevant flashcards and graded them by a
                percentage-match score while keeping search times responsive across multiple subject
                tables. Overall, implementing Vector Searching over a small test pool of +/- 1,000
                questions resulted in a <strong>13% speed increase</strong> in data retrieval.
              </p>

              <h4>Databases</h4>
              <p>
                In the third enhancement, to ensure data persistence and accessibility (as well as a
                means to implement Vector searching), I replaced temporary client-side storage with
                a persistent <strong>PostgreSQL</strong> database layer managed through connection
                pooling (<code>pg</code>) and containerized via <strong>Docker</strong> (
                <code>pgvector/pgvector:pg19</code>). Furthermore, I implemented dynamic per-subject
                table creation, automated schema migration and vector column provisioning (
                <code>ensureVectorColumn</code>), and startup embedding backfilling (
                <code>backfillEmbeddings</code> middleware). What does this mean to the layman? That
                the data now lasts despite the application shutting down, and even if the end user
                never intended for their flashcards to be summarized, newly uploaded datasets are
                chewed up, re-processed, and are immediately searchable in vector space.
              </p>
            </>
          )}

          {activeTab === 'security' && (
            <>
              <h3>Security-First Mindset</h3>
              <p>
                We've all heard the stories: certain company/bank/government has been hacked,
                secrets have been stolen, and money has been ransomed. Anticipating adversarial
                exploits — especially now in the age of AI — was a continuous priority throughout my
                career as a student, drilled to be a premeditation rather than an afterthought. As I
                molded the application from a local prototype and into a networked full-stack
                system, I systematically mitigated common web and database vulnerabilities:
              </p>
              <ul className="assessment-list">
                <li>
                  <strong>Credential Protection:</strong> As a professional who is to be handling
                  the data of others, it is essential that sensitive user data entrusted to me
                  should never be leaked or exposed. To enforce this, I replaced plaintext password
                  handling with <code>bcrypt</code> hashing (12 salt rounds) during registration and{' '}
                  <code>bcrypt.compare</code> during login. As a result, only garbled hashes are
                  compared, which are useless to anyone looking at them from the outside.
                </li>
                <li>
                  <strong>Session & Access Control:</strong> To enforce authentication across
                  both the database and the file-transfer routes, I utilized{' '}
                  <code>express-session</code> with <code>httpOnly</code> and{' '}
                  <code>sameSite: 'lax'</code> cookies. An additional layer of security
                  was added via the <code>requireLogin</code> middleware, as well as restricting
                  administrative modifications to sensitive tables using <code>protectTables</code>.
                  This ensures that sessions time out after a set number of hours, that certain
                  sensitive databases can only be accessed by specific people, and that no malicious
                  code can be injected into the system.
                </li>
                <li>
                  <strong>SQL Injection Prevention:</strong> I ensured to combine parameterized
                  PostgreSQL queries (<code>$1</code>, <code>$2</code>, etc.) for all user-supplied
                  values with strict regular-expression validation (<code>checkName.js</code>) on
                  dynamic table identifiers, thus adding another safety net to preventing
                  injections, unsafe characters, and unauthorized access to the <code>users</code>{' '}
                  table.
                </li>
                <li>
                  <strong>Secret Management:</strong> Naturally, as many anecdotal stories speak of
                  horrors regarding passwords being uploaded to GitHub, I isolated database
                  credentials and session secrets in environment variables (<code>dotenv</code>)
                  excluded from version control.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'ahead' && (
            <>
              <h3>Portfolio Integration and Looking Ahead</h3>
              <p>
                Alongside my <strong>StudyApp</strong> capstone, this ePortfolio highlights my
                versatility across some of the platforms I've had the pleasure of interacting
                with. Just like my native <strong>Android Inventory App</strong>, built with SQLite
                persistence and runtime SMS alert handling, this custom React ePortfolio reflects my
                preference for developing a modular front-end with a robust back-end that leaves the
                end-user fully engaged with their app while remaining oblivious of any complex logic
                happening behind the scenes. All in all, these projects reflect my ability to take
                an idea from an initial prototype through architectural refactoring, algorithmic
                optimization, and database engineering, to a final and secure deployment.
              </p>
              <p>
                As I move forward in my career as a software engineer, I am prepared to continue
                bettering my knowledge of this ever-evolving field, and to push the boundaries of
                innovation. To give my all to collaborative engineering teams, wherein I intend to
                better myself, my peers, and our product by making grounded architectural decisions
                in building user-focused software that delivers unparalleled benefits. And to leave
                this world just a little bit better than I found it.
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