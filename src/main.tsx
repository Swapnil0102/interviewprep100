import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Menu,
  Search,
  Shuffle,
  X,
} from "lucide-react";
import {
  Difficulty,
  Question,
  QuestionBank,
  Topic,
  VideoResource,
  WebsiteResource,
  allTopics,
  editingDebug,
  questionBanks as seedQuestionBanks,
  topicLogos,
  topicVideos as seedTopicVideos,
  topicWebsites as seedTopicWebsites,
} from "./data/interviewData";
import "./styles.css";
import "./roadmap.css";
import "./editor.css";
import "./home-logo.css";
import "./question-ui.css";
import "./polish.css";
import "./logos.css";

type EditorContent = {
  topics: Topic[];
  questionBanks: Record<string, QuestionBank>;
  topicVideos: Record<string, VideoResource[]>;
  topicWebsites: Record<string, WebsiteResource[]>;
};
const editorStorageKey = "interviewPrepEditorContent";
const seedContent: EditorContent = {
  topics: allTopics,
  questionBanks: seedQuestionBanks,
  topicVideos: seedTopicVideos,
  topicWebsites: seedTopicWebsites,
};
// Merge saved drafts with seeds so newly added topics/videos still appear after a data update.
const mergeWithSeed = (saved: Partial<EditorContent>): EditorContent => {
  const savedTopicSlugs = new Set((saved.topics ?? []).map((topic) => topic.slug));
  const topics = [
    ...(saved.topics ?? []),
    ...allTopics.filter((topic) => !savedTopicSlugs.has(topic.slug)),
  ];
  return {
    topics,
    questionBanks: { ...seedQuestionBanks, ...(saved.questionBanks ?? {}) },
    topicVideos: { ...seedTopicVideos, ...(saved.topicVideos ?? {}) },
    topicWebsites: { ...seedTopicWebsites, ...(saved.topicWebsites ?? {}) },
  };
};
const loadContent = (): EditorContent => {
  try {
    const saved = localStorage.getItem(editorStorageKey);
    if (saved) return mergeWithSeed(JSON.parse(saved) as Partial<EditorContent>);
  } catch {
    /* Use the source data when browser storage is unavailable or invalid. */
  }
  return seedContent;
};
const savedContent = loadContent();
const topics = savedContent.topics.filter((topic) => topic.show);
const questionBanks = savedContent.questionBanks;
const topicVideos = savedContent.topicVideos ?? seedTopicVideos;
const topicWebsites = savedContent.topicWebsites ?? seedTopicWebsites;
const categories = [
  ...new Set(savedContent.topics.map((topic) => topic.category)),
];
const popular = [
  "aws",
  "docker",
  "kubernetes",
  "linux",
  "terraform",
  "jenkins",
  "git",
  "python",
  "playwright",
  "sql",
];
const difficultyLabels: Record<Difficulty | "all", string> = {
  all: "All questions",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  scenario: "Scenario based",
};

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [topicMenu, setTopicMenu] = useState(false);
  const location = useLocation();
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const topicButtonRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    setTopicMenu(false);
    setMenuOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!topicMenu) return;
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        megaMenuRef.current?.contains(target) ||
        topicButtonRef.current?.contains(target)
      )
        return;
      setTopicMenu(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTopicMenu(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [topicMenu]);
  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <Link to="/" className="brand">
            <span className="brand-mark">IP</span>
            <span>Interview Prep 100</span>
          </Link>
          <nav className="desktop-nav">
            <NavLink to="/">Home</NavLink>
            <button
              ref={topicButtonRef}
              className="nav-topic-button"
              onClick={() => setTopicMenu(!topicMenu)}
              aria-expanded={topicMenu}
            >
              Topics <ChevronDown size={15} />
            </button>
            <NavLink to="/practice">Practice</NavLink>
            <NavLink to="/videos">View videos</NavLink>
            <NavLink to="/roadmaps">Roadmaps</NavLink>
            {editingDebug && <NavLink to="/editor">Editor</NavLink>}
            <NavLink to="/about">About</NavLink>
          </nav>
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          {topicMenu && (
            <MegaMenu
              close={() => setTopicMenu(false)}
              menuRef={megaMenuRef}
            />
          )}
        </div>
        {menuOpen && <MobileMenu close={() => setMenuOpen(false)} />}
      </header>
    </>
  );
}

function MegaMenu({
  close,
  menuRef,
}: {
  close: () => void;
  menuRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="mega-menu" ref={menuRef}>
      {categories.map((category) => (
        <div key={category}>
          <div className="menu-category">{category}</div>
          {topics
            .filter((topic) => topic.category === category)
            .map((topic) => (
              <Link
                onClick={close}
                key={topic.slug}
                to={`/topic/${topic.slug}`}
              >
                <TechLogo topic={topic} size={16} />
                {topic.name}
              </Link>
            ))}
        </div>
      ))}
    </div>
  );
}
function MobileMenu({ close }: { close: () => void }) {
  return (
    <div className="mobile-menu">
      <NavLink onClick={close} to="/">
        Home
      </NavLink>
      <NavLink onClick={close} to="/topics">
        All Topics
      </NavLink>
      <NavLink onClick={close} to="/practice">
        Practice
      </NavLink>
      <NavLink onClick={close} to="/videos">
        View videos
      </NavLink>
      <NavLink onClick={close} to="/roadmaps">
        Roadmaps
      </NavLink>
      {editingDebug && (
        <NavLink onClick={close} to="/editor">
          Editor
        </NavLink>
      )}
      <NavLink onClick={close} to="/about">
        About
      </NavLink>
      <div className="mobile-topic-list">
        {categories.map((category) => (
          <details key={category}>
            <summary>
              {category}
              <ChevronDown size={15} />
            </summary>
            {topics
              .filter((topic) => topic.category === category)
              .map((topic) => (
                <Link
                  onClick={close}
                  key={topic.slug}
                  to={`/topic/${topic.slug}`}
                >
                  {topic.name}
                </Link>
              ))}
          </details>
        ))}
      </div>
    </div>
  );
}

function TechLogo({
  topic,
  size = 22,
}: {
  topic: Topic;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const logo = topicLogos[topic.slug];
  if (!logo || failed) {
    return (
      <span className="tech-logo-fallback" style={{ color: topic.color }}>
        {topic.icon}
      </span>
    );
  }
  return (
    <img
      className="tech-logo"
      src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color ?? topic.color.replace("#", "")}`}
      alt={`${topic.name} logo`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link className="topic-card" to={`/topic/${topic.slug}`}>
      <div className="topic-card-top">
        <span
          className="topic-icon"
          style={{ color: topic.color, backgroundColor: `${topic.color}12` }}
        >
          <TechLogo topic={topic} size={24} />
        </span>
        <span className="arrow-circle">
          <ArrowRight size={16} />
        </span>
      </div>
      <h3>{topic.name}</h3>
      <p>{topic.shortDescription}</p>
      <div className="card-meta">
        <span>{topic.totalQuestions} questions</span>
        <span className="difficulty-dots">
          <i style={{ background: "#16a34a" }} />
          <i style={{ background: "#d97706" }} />
          <i style={{ background: "#dc2626" }} />
        </span>
      </div>
      <span className="card-link">
        Start preparing <ArrowRight size={15} />
      </span>
    </Link>
  );
}
function SearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="search-bar">
      <Search size={20} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <kbd>/</kbd>
    </label>
  );
}

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const searchedTopics = topics
    .filter((topic) => topic.name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 5);
  return (
    <>
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> INTERVIEW PREPARATION
            </div>
            <h1>
              Master your
              <br />
              <em>technical interview.</em>
            </h1>
            <p>
              Structured questions, practical answers, and real-world scenarios
              for the engineers building what’s next.
            </p>
            <div className="hero-actions">
              <Link className="button primary" to="/topics">
                Explore topics <ArrowRight size={17} />
              </Link>
              <Link className="button secondary" to="/practice">
                Start practice <Shuffle size={16} />
              </Link>
            </div>
          </div>
          <div className="hero-search-wrap">
            <img className="home-hero-logo" src="/logo.png" alt="Interview Prep 100" />
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search topics or interview questions..."
            />
            {search && (
              <div className="search-results">
                {searchedTopics.map((topic) => (
                  <button
                    key={topic.slug}
                    onClick={() => navigate(`/topic/${topic.slug}`)}
                  >
                    {topic.icon} {topic.name}
                    <ArrowRight size={15} />
                  </button>
                ))}
                {!searchedTopics.length && <span>No topics found.</span>}
              </div>
            )}
            <div className="search-hints">
              <span>Try searching</span>
              {["AWS", "Docker", "Kubernetes", "Terraform", "Linux"].map(
                (item) => (
                  <button key={item} onClick={() => setSearch(item)}>
                    {item}
                  </button>
                ),
              )}
            </div>
          </div>
        </section>
        <Stats />
        <section className="page-width section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">BUILD YOUR EDGE</span>
              <h2>Popular interview topics</h2>
            </div>
            <Link to="/topics" className="text-link">
              View all topics <ArrowRight size={16} />
            </Link>
          </div>
          <div className="topic-grid popular-grid">
            {popular.map((slug) => {
              const topic = topics.find((item) => item.slug === slug);
              return topic && <TopicCard key={slug} topic={topic} />;
            })}
          </div>
        </section>
        <section className="band">
          <div className="page-width cta-band">
            <div>
              <span className="section-kicker">A BETTER WAY TO PREPARE</span>
              <h2>Turn uncertainty into momentum.</h2>
            </div>
            <Link className="button primary" to="/practice">
              Practice a question <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function Stats() {
  return (
    <div className="stats page-width">
      <div>
        <strong>
          50<span>+</span>
        </strong>
        <small>Topics to explore</small>
      </div>
      <div>
        <strong>
          300<span>+</span>
        </strong>
        <small>Questions ready</small>
      </div>
      <div>
        <strong>4</strong>
        <small>Difficulty levels</small>
      </div>
      <div>
        <strong>
          100<span>%</span>
        </strong>
        <small>Self-paced</small>
      </div>
    </div>
  );
}

function TopicsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = topics.filter(
    (topic) =>
      (category === "All" || topic.category === category) &&
      topic.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <main className="page-width page-main">
        <div className="page-intro">
          <span className="section-kicker">THE LIBRARY</span>
          <h1>All interview topics</h1>
          <p>
            Choose a path, sharpen your knowledge, and walk into your next
            interview with clarity.
          </p>
        </div>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search topics..."
        />
        <div className="filter-row topic-filters">
          <button
            className={category === "All" ? "active" : ""}
            onClick={() => setCategory("All")}
          >
            All topics
          </button>
          {categories.map((item) => (
            <button
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="result-count">{filtered.length} topics</p>
        <div className="topic-grid">
          {filtered.map((topic) => (
            <TopicCard topic={topic} key={topic.slug} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

function EditorContentPage() {
  const [content, setContent] = useState<EditorContent>(() => loadContent());
  const [selectedSlug, setSelectedSlug] = useState(
    content.topics[0]?.slug ?? "",
  );
  const selectedTopic = content.topics.find(
    (topic) => topic.slug === selectedSlug,
  );
  const bank = selectedSlug ? content.questionBanks[selectedSlug] : undefined;
  const questions =
    bank?.sections.flatMap((section) => section.questions) ?? [];
  const updateTopic = (patch: Partial<Topic>) =>
    setContent((current) => ({
      ...current,
      topics: current.topics.map((topic) =>
        topic.slug === selectedSlug ? { ...topic, ...patch } : topic,
      ),
    }));
  const updateQuestion = (id: number, patch: Partial<Question>) =>
    setContent((current) => ({
      ...current,
      questionBanks: {
        ...current.questionBanks,
        [selectedSlug]: {
          sections: (current.questionBanks[selectedSlug]?.sections ?? []).map(
            (section) => ({
              ...section,
              questions: section.questions.map((question) =>
                question.id === id ? { ...question, ...patch } : question,
              ),
            }),
          ),
        },
      },
    }));
  const addQuestion = () => {
    if (!selectedSlug) return;
    const nextId = questions.length
      ? Math.max(...questions.map((question) => question.id)) + 1
      : 1;
    const newQuestion: Question = {
      id: nextId,
      question: `New ${selectedTopic?.name ?? ""} interview question`,
      difficulty: "beginner",
      answer: "Replace this placeholder answer.",
    };
    const sections = content.questionBanks[selectedSlug]?.sections ?? [
      {
        id: `${selectedSlug}-questions`,
        title: "Questions",
        subtitle: "Interview questions",
        questions: [],
      },
    ];
    setContent((current) => ({
      ...current,
      questionBanks: {
        ...current.questionBanks,
        [selectedSlug]: {
          sections: sections.map((section, index) =>
            index === 0
              ? { ...section, questions: [...section.questions, newQuestion] }
              : section,
          ),
        },
      },
    }));
  };
  const deleteQuestion = (id: number) =>
    setContent((current) => ({
      ...current,
      questionBanks: {
        ...current.questionBanks,
        [selectedSlug]: {
          sections: (current.questionBanks[selectedSlug]?.sections ?? []).map(
            (section) => ({
              ...section,
              questions: section.questions.filter(
                (question) => question.id !== id,
              ),
            }),
          ),
        },
      },
    }));
  const updateVideo = (id: string, patch: Partial<VideoResource>) =>
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [selectedSlug]: (current.topicVideos[selectedSlug] ?? []).map(
          (video) => (video.id === id ? { ...video, ...patch } : video),
        ),
      },
    }));
  const addVideo = () =>
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [selectedSlug]: [
          ...(current.topicVideos[selectedSlug] ?? []),
          {
            id: `${selectedSlug}-video-${Date.now()}`,
            title: "New YouTube video",
            url: "https://www.youtube.com/watch?v=",
          },
        ],
      },
    }));
  const deleteVideo = (id: string) =>
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [selectedSlug]: (current.topicVideos[selectedSlug] ?? []).filter(
          (video) => video.id !== id,
        ),
      },
    }));
  const save = () => {
    localStorage.setItem(editorStorageKey, JSON.stringify(content));
    window.location.reload();
  };
  const reset = () => {
    localStorage.removeItem(editorStorageKey);
    window.location.reload();
  };
  if (!editingDebug)
    return (
      <main className="page-width empty-state">
        <h1>Editor unavailable</h1>
      </main>
    );
  return (
    <>
      <main className="page-width page-main editor-page">
        <div className="page-intro">
          <span className="section-kicker">DEBUG CONTENT EDITOR</span>
          <h1>Shape the question bank.</h1>
          <p>
            Changes are saved in this browser. Set <code>editingDebug</code> to
            false in the data file to hide this editor.
          </p>
        </div>
        <div className="editor-actions">
          <button className="button primary" onClick={save}>
            Save changes
          </button>
          <button className="button secondary" onClick={reset}>
            Reset local changes
          </button>
          <span>Local draft only</span>
        </div>
        <div className="editor-layout">
          <aside className="editor-sidebar">
            <strong>Topics</strong>
            {content.topics.map((topic) => (
              <button
                className={topic.slug === selectedSlug ? "selected" : ""}
                key={topic.slug}
                onClick={() => setSelectedSlug(topic.slug)}
              >
                <span>{topic.icon}</span>
                {topic.name}
                <i className={topic.show ? "on" : ""} />
              </button>
            ))}
          </aside>
          {selectedTopic ? (
            <section className="editor-workspace">
              <div className="editor-topic-fields">
                <label>
                  Topic name
                  <input
                    value={selectedTopic.name}
                    onChange={(event) =>
                      updateTopic({ name: event.target.value })
                    }
                  />
                </label>
                <label>
                  Description
                  <input
                    value={selectedTopic.shortDescription}
                    onChange={(event) =>
                      updateTopic({ shortDescription: event.target.value })
                    }
                  />
                </label>
                <label className="editor-toggle">
                  <input
                    type="checkbox"
                    checked={selectedTopic.show}
                    onChange={(event) =>
                      updateTopic({ show: event.target.checked })
                    }
                  />{" "}
                  Show this topic in the app
                </label>
              </div>
              <div className="editor-question-heading">
                <div>
                  <span className="section-kicker">QUESTIONS</span>
                  <h2>{selectedTopic.name} question bank</h2>
                </div>
                <button className="button secondary" onClick={addQuestion}>
                  Add question
                </button>
              </div>
              {questions.map((question) => (
                <article className="editor-question" key={question.id}>
                  <div className="editor-question-top">
                    <strong>Q{question.id}</strong>
                    <select
                      value={question.difficulty}
                      onChange={(event) =>
                        updateQuestion(question.id, {
                          difficulty: event.target.value as Difficulty,
                        })
                      }
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="scenario">Scenario</option>
                    </select>
                    <button
                      className="delete-button"
                      onClick={() => deleteQuestion(question.id)}
                    >
                      Delete
                    </button>
                  </div>
                  <label>
                    Question
                    <textarea
                      value={question.question}
                      onChange={(event) =>
                        updateQuestion(question.id, {
                          question: event.target.value,
                        })
                      }
                    />
                  </label>
                  <label>
                    Answer
                    <textarea
                      className="answer-editor"
                      value={question.answer}
                      onChange={(event) =>
                        updateQuestion(question.id, {
                          answer: event.target.value,
                        })
                      }
                    />
                  </label>
                </article>
              ))}
            </section>
          ) : (
            <div className="empty-state">
              <h2>No topics configured</h2>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function TopicPage() {
  const { slug = "" } = useParams();
  const topic = topics.find((item) => item.slug === slug);
  if (!topic)
    return (
      <main className="page-width empty-state">
        <h1>Topic not found</h1>
        <Link className="button primary" to="/topics">
          Browse topics
        </Link>
      </main>
    );
  return (
    <>
      <TopicContent topic={topic} />
    </>
  );
}
function VideoEditorPage() {
  const [content, setContent] = useState<EditorContent>(() => loadContent());
  const [selectedSlug, setSelectedSlug] = useState("all");
  const allVideos = content.topics.flatMap((topic) =>
    (content.topicVideos[topic.slug] ?? []).map((video) => ({
      ...video,
      topic,
    })),
  );
  const videos =
    selectedSlug === "all"
      ? allVideos
      : allVideos.filter((item) => item.topic.slug === selectedSlug);
  const save = () => {
    localStorage.setItem(editorStorageKey, JSON.stringify(content));
    window.location.reload();
  };
  const addVideo = () => {
    const target =
      selectedSlug === "all" ? content.topics[0]?.slug : selectedSlug;
    if (!target) return;
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [target]: [
          ...(current.topicVideos[target] ?? []),
          {
            id: `${target}-video-${Date.now()}`,
            title: "New YouTube video",
            url: "https://www.youtube.com/watch?v=",
          },
        ],
      },
    }));
  };
  const update = (
    topicSlug: string,
    id: string,
    patch: Partial<VideoResource>,
  ) =>
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [topicSlug]: (current.topicVideos[topicSlug] ?? []).map((video) =>
          video.id === id ? { ...video, ...patch } : video,
        ),
      },
    }));
  const remove = (topicSlug: string, id: string) =>
    setContent((current) => ({
      ...current,
      topicVideos: {
        ...current.topicVideos,
        [topicSlug]: (current.topicVideos[topicSlug] ?? []).filter(
          (video) => video.id !== id,
        ),
      },
    }));
  return (
    <>
      <main className="page-width page-main editor-page">
        <div className="page-intro">
          <span className="section-kicker">DEBUG CONTENT EDITOR / VIDEOS</span>
          <h1>Add useful YouTube videos.</h1>
          <p>
            All uploaded videos are shown by default. Use the topic sidebar to
            filter, then edit or remove any video.
          </p>
        </div>
        <div className="editor-actions">
          <button className="button primary" onClick={save}>
            Save video changes
          </button>
          <button className="button secondary" onClick={addVideo}>
            Add video
          </button>
          <Link className="button secondary" to="/editor">
            Back to editor
          </Link>
          <span>Local draft only</span>
        </div>
        <div className="editor-layout">
          <aside className="editor-sidebar">
            <strong>Topics</strong>
            <button
              className={selectedSlug === "all" ? "selected" : ""}
              onClick={() => setSelectedSlug("all")}
            >
              <span>▦</span>All videos
              <i className="on" />
            </button>
            {content.topics.map((topic) => (
              <button
                className={topic.slug === selectedSlug ? "selected" : ""}
                key={topic.slug}
                onClick={() => setSelectedSlug(topic.slug)}
              >
                <span>{topic.icon}</span>
                {topic.name}
                <i className={topic.show ? "on" : ""} />
              </button>
            ))}
          </aside>
          <section className="editor-workspace">
            <div className="editor-question-heading">
              <div>
                <span className="section-kicker">VIDEOS</span>
                <h2>
                  {selectedSlug === "all"
                    ? "All uploaded videos"
                    : content.topics.find(
                        (topic) => topic.slug === selectedSlug,
                      )?.name}
                </h2>
              </div>
              <strong className="result-count">
                {videos.length} video{videos.length === 1 ? "" : "s"}
              </strong>
            </div>
            {videos.length ? (
              videos.map((video) => (
                <div
                  className="editor-video-row"
                  key={`${video.topic.slug}-${video.id}`}
                >
                  <span className="editor-video-topic">{video.topic.name}</span>
                  <input
                    aria-label="Video title"
                    value={video.title}
                    onChange={(event) =>
                      update(video.topic.slug, video.id, {
                        title: event.target.value,
                      })
                    }
                    placeholder="Video title"
                  />
                  <input
                    aria-label="YouTube URL"
                    value={video.url}
                    onChange={(event) =>
                      update(video.topic.slug, video.id, {
                        url: event.target.value,
                      })
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                  <button
                    className="delete-button"
                    onClick={() => remove(video.topic.slug, video.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <h2>No videos uploaded</h2>
                <p>
                  Use Add video to create the first resource for this topic.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
function VideosPage() {
  const [selectedSlug, setSelectedSlug] = useState("all");
  const resources = topics.flatMap((topic) =>
    (topicVideos[topic.slug] ?? []).map((video) => ({ topic, video })),
  );
  const filteredResources = (selectedSlug === "all"
    ? resources
    : resources.filter(({ topic }) => topic.slug === selectedSlug)
  ).slice(0, 10);
  return (
    <>
      <main className="page-width page-main videos-page">
        <div className="page-intro">
          <span className="section-kicker">VIDEO LIBRARY</span>
          <h1>Useful YouTube videos.</h1>
          <p>
            Watch focused technical explainers, organized by interview topic.
          </p>
        </div>
        <div className="video-library-layout">
          <aside className="video-library-sidebar">
            <strong>Topics</strong>
            <button className={selectedSlug === "all" ? "selected" : ""} onClick={() => setSelectedSlug("all")}>All videos</button>
            {topics.map((topic) => <button className={selectedSlug === topic.slug ? "selected" : ""} key={topic.slug} onClick={() => setSelectedSlug(topic.slug)}>{topic.icon} {topic.name}</button>)}
          </aside>
          {filteredResources.length ? (
          <div className="video-grid">
            {filteredResources.map(({ topic, video }) => (
              <article className="video-card" key={`${topic.slug}-${video.id}`}>
                <div className="video-frame">
                  {youtubeEmbedUrl(video.url) && (
                    <iframe
                      src={youtubeEmbedUrl(video.url) ?? undefined}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
                <div
                  className="video-card-topic"
                  style={{ color: topic.color }}
                >
                  {topic.icon} {topic.name}
                </div>
                <h4>{video.title}</h4>
                <a href={video.url} target="_blank" rel="noreferrer">
                  Watch on YouTube <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>Videos coming soon</h2>
            <p>New videos will appear here as they are added to topics.</p>
          </div>
        )}
        </div>
      </main>
      <Footer />
    </>
  );
}
function youtubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const videoId =
      parsed.searchParams.get("v") ??
      parsed.pathname.split("/").filter(Boolean).pop();
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}
function VideoSection({ videos }: { videos: VideoResource[] }) {
  const validVideos = videos
    .map((video) => ({ ...video, embedUrl: youtubeEmbedUrl(video.url) }))
    .filter((video) => video.embedUrl);
  if (!validVideos.length) return null;
  return (
    <section className="video-section">
      <div className="question-section-title">
        <span className="section-number">▶</span>
        <div>
          <h3>Useful YouTube videos</h3>
          <p>Hand-picked visual resources for this topic</p>
        </div>
      </div>
      <div className="video-grid">
        {validVideos.map((video) => (
          <article className="video-card" key={video.id}>
            <div className="video-frame">
              <iframe
                src={video.embedUrl ?? undefined}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h4>{video.title}</h4>
            <a href={video.url} target="_blank" rel="noreferrer">
              Watch on YouTube <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
function TopicContent({ topic }: { topic: Topic }) {
  const bank: QuestionBank | undefined = questionBanks[topic.slug];
  const allQuestions = useMemo(
    () =>
      bank?.sections.flatMap((section) =>
        section.questions.map((question) => ({
          question,
          section: section.title,
        })),
      ) ?? [],
    [bank],
  );
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const [bookmarks, setBookmarks] = useBookmarks();
  const filtered = allQuestions.filter(
    ({ question, section }) =>
      (difficulty === "all" || question.difficulty === difficulty) &&
      `${question.question} ${question.answer} ${section} ${topic.name}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const random = () => {
    if (filtered.length)
      setOpen(
        filtered[Math.floor(Math.random() * filtered.length)].question.id,
      );
  };
  return (
    <>
      <main className="page-width topic-page">
        <section className="topic-hero">
          <div className="topic-hero-copy">
            <div className="eyebrow">
              <span style={{ background: topic.color }} />{" "}
              {topic.category.toUpperCase()} / INTERVIEW PREP
            </div>
            <h1>
              Top {topic.name}
              <br />
              <em>interview questions.</em>
            </h1>
            <p>
              {topic.shortDescription}. Build confidence with a focused set of
              concepts, practical questions, and scenario prompts.
            </p>
            <div className="topic-stats">
              <span>
                <strong>{topic.totalQuestions}</strong> Questions
              </span>
              <span>
                <strong>{topic.beginnerCount + topic.intermediateCount}</strong>{" "}
                Core concepts
              </span>
              <span>
                <strong>{topic.scenarioCount}</strong> Scenarios
              </span>
            </div>
          </div>
          <div
            className="topic-visual"
            style={{ "--topic-color": topic.color } as React.CSSProperties}
          >
            <TechLogo topic={topic} size={72} />
            <small>FOCUS AREA</small>
            <strong>{topic.name}</strong>
          </div>
        </section>
        <div className="question-toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={`Search ${topic.name} questions...`}
          />
          <button className="button secondary random-button" onClick={random}>
            <Shuffle size={16} /> Random question
          </button>
        </div>
        <div className="filter-row difficulty-filters">
          {(Object.keys(difficultyLabels) as Array<Difficulty | "all">).map(
            (item) => (
              <button
                className={difficulty === item ? "active" : ""}
                key={item}
                onClick={() => setDifficulty(item)}
              >
                {difficultyLabels[item]}
              </button>
            ),
          )}
        </div>
        <div className="question-header">
          <div>
            <span className="section-kicker">YOUR PROGRESS</span>
            <h2>Question bank</h2>
          </div>
          <span className="result-count">
            Showing {filtered.length} questions
          </span>
        </div>
        {bank ? (
          bank.sections.map((section) => {
            const questions = section.questions.filter((question) =>
              filtered.some((item) => item.question.id === question.id),
            );
            return questions.length ? (
              <section className="question-section" key={section.id}>
                <div className="question-section-title">
                  <span className="section-number">
                    {String(bank.sections.indexOf(section) + 1).padStart(
                      2,
                      "0",
                    )}
                  </span>
                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.subtitle}</p>
                  </div>
                </div>
                <div className="questions">
                  {questions.map((question) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      open={open === question.id}
                      onToggle={() =>
                        setOpen(open === question.id ? null : question.id)
                      }
                      bookmarked={bookmarks.includes(
                        `${topic.slug}-${question.id}`,
                      )}
                      onBookmark={() =>
                        setBookmarks(`${topic.slug}-${question.id}`)
                      }
                    />
                  ))}
                </div>
              </section>
            ) : null;
          })
        ) : (
          <div className="empty-state">
            <h2>Questions coming soon</h2>
            <p>Check back when this topic's question bank has been added.</p>
          </div>
        )}
        {!filtered.length && (
          <div className="empty-state">
            <h2>No questions found.</h2>
            <button
              className="button secondary"
              onClick={() => {
                setSearch("");
                setDifficulty("all");
              }}
            >
              Clear search
            </button>
          </div>
        )}
        <VideoSection videos={topicVideos[topic.slug] ?? []} />
        <WebsiteSection websites={topicWebsites[topic.slug] ?? []} />
      </main>
      <Footer />
    </>
  );
}
function QuestionCard({
  question,
  open,
  onToggle,
  bookmarked,
  onBookmark,
}: {
  question: Question;
  open: boolean;
  onToggle: () => void;
  bookmarked: boolean;
  onBookmark: () => void;
}) {
  return (
    <article className={`question-card ${open ? "is-open" : ""}`}>
      <div className="question-row">
        <span className={`question-number ${question.difficulty}`}>
          Q{question.id}
        </span>
        <button
          className="question-toggle"
          onClick={onToggle}
          aria-expanded={open}
        >
          <span>{question.question}</span>
        </button>
        <DifficultyBadge difficulty={question.difficulty} />
        <button
          className={`bookmark-button ${bookmarked ? "saved" : ""}`}
          onClick={onBookmark}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark question"}
        >
          {bookmarked ? (
            <Bookmark fill="currentColor" size={18} />
          ) : (
            <Bookmark size={18} />
          )}
        </button>
        <button
          className="expand-button"
          onClick={onToggle}
          aria-label={open ? "Collapse answer" : "Expand answer"}
        >
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>
      {open && <AnswerContent question={question} />}
    </article>
  );
}
function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`difficulty-badge ${difficulty}`}>
      {difficulty === "scenario"
        ? "Scenario"
        : difficulty[0].toUpperCase() + difficulty.slice(1)}
    </span>
  );
}
function AnswerContent({ question }: { question: Question }) {
  return (
    <div className="answer-content">
      <div className="answer-label">ANSWER</div>
      <p>{question.answer}</p>
      {question.keyPoints?.length ? (
        <>
          <h4>Key points</h4>
          <ul>
            {question.keyPoints.map((point) => (
              <li key={point}>
                <Check size={15} />
                {point}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {question.interviewTip && (
        <div className="tip">
          <strong>Interview tip</strong>
          <span>{question.interviewTip}</span>
        </div>
      )}
      {question.codeExample && (
        <pre>
          <code>{question.codeExample}</code>
        </pre>
      )}
      {question.followUpQuestions?.length ? (
        <>
          <h4>Common follow-ups</h4>
          <ul>
            {question.followUpQuestions.map((point) => (
              <li key={point}>
                <ArrowRight size={15} />
                {point}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

function useBookmarks(): [string[], (id: string) => void] {
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("interviewPrepBookmarks") ?? "[]"),
  );
  useEffect(
    () =>
      localStorage.setItem("interviewPrepBookmarks", JSON.stringify(bookmarks)),
    [bookmarks],
  );
  return [
    bookmarks,
    (id) =>
      setBookmarks((current) =>
        current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id],
      ),
  ];
}
function PracticePage() {
  const practiceQuestions = topics.flatMap(
    (topic) =>
      questionBanks[topic.slug]?.sections.flatMap((section) =>
        section.questions.map((question) => ({ topic, question })),
      ) ?? [],
  );
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [bookmarks] = useBookmarks();
  if (!practiceQuestions.length) {
    return (
      <>
        <main className="page-width empty-state">
          <h1>No practice questions yet</h1>
          <p>Add topics and questions to start practicing.</p>
          <Link className="button primary" to="/topics">
            Browse topics
          </Link>
        </main>
        <Footer />
      </>
    );
  }
  const current = practiceQuestions[index % practiceQuestions.length];
  return (
    <>
      <main className="page-width practice-page">
        <div className="page-intro">
          <span className="section-kicker">INTERVIEW PRACTICE</span>
          <h1>Think it through.</h1>
          <p>
            Practice out loud, reveal the answer, and build the reflexes that
            matter in the room.
          </p>
        </div>
        <section className="practice-card">
          <div className="practice-top">
            <span>
              QUESTION {index + 1} / {practiceQuestions.length}
            </span>
            <span>{current.topic.name}</span>
          </div>
          <h2>{current.question.question}</h2>
          <div className="think-box">
            <span>Take a moment to structure your answer.</span>
            <button
              className="button primary"
              onClick={() => setRevealed(!revealed)}
            >
              {revealed ? "Hide answer" : "Reveal answer"}{" "}
              <ChevronDown size={16} />
            </button>
          </div>
          {revealed && <AnswerContent question={current.question} />}
          <div className="practice-controls">
            <button
              className="button secondary"
              disabled={index === 0}
              onClick={() => {
                setIndex(index - 1);
                setRevealed(false);
              }}
            >
              Previous
            </button>
            <button
              className="button primary"
              onClick={() => {
                setIndex((index + 1) % practiceQuestions.length);
                setRevealed(false);
              }}
            >
              Next question <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <div className="bookmark-summary">
          <Bookmark size={18} />
          <strong>{bookmarks.length} saved questions</strong>
          <span>Bookmarks are stored in this browser.</span>
        </div>
      </main>
      <Footer />
    </>
  );
}
function About() {
  return (
    <>
      <main className="page-width page-main about-page">
        <span className="section-kicker">ABOUT THE PLATFORM</span>
        <h1>Preparation with less noise.</h1>
        <p className="lead">
          Interview Prep 100 is a focused, content-driven workspace for
          technical interviews. Browse by technology, practice in small loops,
          and turn the topics you know into answers you can explain.
        </p>
        <div className="about-grid">
          <div>
            <span className="about-number">01</span>
            <h2>Structured by topic</h2>
            <p>
              Every question bank follows the same clear shape, so adding a new
              technology never means learning a new interface.
            </p>
          </div>
          <div>
            <span className="about-number">02</span>
            <h2>Built for practice</h2>
            <p>
              Search, filter, bookmark, and reveal answers at your own pace.
              Your saved questions stay in your browser.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
function Roadmaps() {
  return (
    <>
      <main className="page-width page-main roadmaps-page">
        <div className="page-intro">
          <span className="section-kicker">LEARNING PATHS</span>
          <h1>Explore roadmaps.</h1>
          <p>
            Plan your next technical learning path with the interactive roadmaps
            from roadmap.sh.
          </p>
        </div>
        <section className="roadmap-link-card">
          <div className="roadmap-link-mark">↗</div>
          <div>
            <span className="section-kicker">EXTERNAL RESOURCE</span>
            <h2>roadmap.sh</h2>
            <p>
              Explore developer roadmaps for DevOps, QA, cloud, backend,
              frontend, and more.
            </p>
            <a
              className="button primary"
              href="https://roadmap.sh"
              target="_blank"
              rel="noreferrer"
            >
              Open roadmap.sh <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="page-width footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">IP</span>
            <span>Interview Prep 100</span>
          </Link>
          <p>A clearer way to prepare for technical interviews.</p>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <Link to="/topics">All topics</Link>
            <Link to="/practice">Practice</Link>
            <Link to="/roadmaps">Roadmaps</Link>
          </div>
          <div>
            <strong>Popular</strong>
            {popular.slice(0, 5).map((slug) => (
              <Link key={slug} to={`/topic/${slug}`}>
                {topics.find((topic) => topic.slug === slug)?.name}
              </Link>
            ))}
          </div>
          <div>
            <strong>Platform</strong>
            <Link to="/about">About</Link>
            <a href="mailto:hello@example.com">Contact</a>
            <a href="#privacy">Privacy</a>
          </div>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© 2026 Interview Prep 100</span>
        <span>Made for curious engineers.</span>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}
function NotFound() {
  return (
    <>
      <main className="page-width empty-state">
        <span className="section-kicker">404</span>
        <h1>Page not found</h1>
        <p>The page you tried to open does not exist.</p>
        <Link className="button primary" to="/">
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
function App() {
  return (
    <>
      <ScrollToTop />
      <Layout />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/topic/:slug" element={<TopicPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/videos" element={<VideosPage />} />
        <Route path="/roadmaps" element={<Roadmaps />} />
        {editingDebug && (
          <>
            <Route path="/editor" element={<EditorPage />} />
            <Route path="/editor/videos" element={<VideoEditorPage />} />
          </>
        )}
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
function WebsiteSection({ websites }: { websites: WebsiteResource[] }) {
  return (
    <section className="website-section">
      <div className="question-section-title">
        <span className="section-number">↗</span>
        <div>
          <h3>Useful websites</h3>
          <p>Official documentation and helpful references</p>
        </div>
      </div>
      <div className="website-list">
        {websites.map((website) => (
          <a
            className="website-card"
            href={website.url}
            target="_blank"
            rel="noreferrer"
            key={website.id}
          >
            <span className="website-icon">↗</span>
            <span>
              <strong>{website.title}</strong>
              <small>{website.description}</small>
            </span>
            <ArrowRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
function TopicExperience({ topic }: { topic: Topic }) {
  return <TopicContent topic={topic} />;
}
function EditorPage() {
  return (
    <>
      <EditorContentPage />
      <Link className="editor-page-shortcut button primary" to="/editor/videos">
        Edit videos <ArrowRight size={16} />
      </Link>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
