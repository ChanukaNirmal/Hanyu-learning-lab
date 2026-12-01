import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Download,
  Edit3,
  ExternalLink,
  FileText,
  GraduationCap,
  Headphones,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  MoreHorizontal,
  NotebookPen,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  X,
  type LucideIcon,
} from "lucide-react";

type Page = "home" | "classes" | "hsk" | "al" | "notes" | "exercises" | "dictionary" | "admin";
type HSKCourse = "HSK Level 1" | "HSK Level 2" | "HSK Level 3";
type Course = HSKCourse | "A/L Chinese";
type ExerciseType =
  | "Multiple Choice"
  | "Fill in the Blanks"
  | "Matching"
  | "Sentence Arrange"
  | "Translation"
  | "Listening";

type ClassItem = {
  id: number;
  title: string;
  course: Course;
  date: string;
  time: string;
  type: "Group" | "Individual";
  status: "Upcoming" | "Completed" | "Cancelled";
  description: string;
  thumbnail?: string;
  thumbnailName?: string;
};

const courseOptions: Course[] = ["HSK Level 1", "HSK Level 2", "HSK Level 3", "A/L Chinese"];
const courseFilters: ("All" | Course)[] = ["All", ...courseOptions];
const isHskCourse = (course: Course) => course.startsWith("HSK");

type NoteItem = {
  id: number;
  title: string;
  course: Course;
  category: string;
  description: string;
  updated: string;
  fileName?: string;
  fileUrl?: string;
};

type ExerciseItem = {
  id: number;
  title: string;
  course: Course;
  type: ExerciseType;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

const initialClasses: ClassItem[] = [
  {
    id: 4,
    title: "HSK 1 Chinese Foundations",
    course: "HSK Level 1",
    date: "2025-06-19",
    time: "17:00",
    type: "Group",
    status: "Upcoming",
    description: "Greetings, Pinyin, essential characters and simple everyday sentences.",
  },
  {
    id: 5,
    title: "HSK 2 Everyday Communication",
    course: "HSK Level 2",
    date: "2025-06-20",
    time: "17:30",
    type: "Group",
    status: "Upcoming",
    description: "Build wider vocabulary and communicate confidently in familiar situations.",
  },
  {
    id: 1,
    title: "HSK 3 Vocabulary & Conversation",
    course: "HSK Level 3",
    date: "2025-06-21",
    time: "18:00",
    type: "Group",
    status: "Upcoming",
    description: "A guided class focusing on daily vocabulary and confident sentence building.",
  },
  {
    id: 2,
    title: "A/L Chinese Writing Workshop",
    course: "A/L Chinese",
    date: "2025-06-24",
    time: "16:30",
    type: "Group",
    status: "Upcoming",
    description: "Essay structure, useful expressions and guided examination writing practice.",
  },
  {
    id: 3,
    title: "HSK 3 Grammar Revision",
    course: "HSK Level 3",
    date: "2025-06-14",
    time: "18:00",
    type: "Group",
    status: "Completed",
    description: "Revision of common HSK 3 sentence patterns and grammar points.",
  },
];

const initialNotes: NoteItem[] = [
  {
    id: 4,
    title: "HSK 1 First Words",
    course: "HSK Level 1",
    category: "Vocabulary",
    description: "A beginner-friendly introduction to essential words and greetings.",
    updated: "18 Jun 2025",
  },
  {
    id: 5,
    title: "HSK 2 Sentence Patterns",
    course: "HSK Level 2",
    category: "Grammar",
    description: "Useful sentence patterns for everyday conversations.",
    updated: "17 Jun 2025",
  },
  {
    id: 1,
    title: "HSK 3 Essential Vocabulary",
    course: "HSK Level 3",
    category: "Vocabulary",
    description: "Important Chinese words with Pinyin, Sinhala and English meanings.",
    updated: "16 Jun 2025",
  },
  {
    id: 2,
    title: "A/L Essay Writing Structures",
    course: "A/L Chinese",
    category: "Writing",
    description: "Useful structures, linking expressions and sample writing guidance.",
    updated: "14 Jun 2025",
  },
  {
    id: 3,
    title: "HSK 3 Grammar Quick Guide",
    course: "HSK Level 3",
    category: "Grammar",
    description: "Clear explanations and examples for frequently used HSK 3 grammar.",
    updated: "11 Jun 2025",
  },
];

const initialExercises: ExerciseItem[] = [
  {
    id: 4,
    title: "Recognise the greeting",
    course: "HSK Level 1",
    type: "Multiple Choice",
    question: "Which Chinese word means Hello?",
    options: ["谢谢", "你好", "再见", "学校"],
    answer: "你好",
    explanation: "你好 (Nǐ hǎo) is the common Chinese greeting for Hello.",
  },
  {
    id: 5,
    title: "Translate the daily phrase",
    course: "HSK Level 2",
    type: "Translation",
    question: "Translate into English: 我每天去学校。",
    options: [],
    answer: "I go to school every day.",
    explanation: "每天 means every day, and 去学校 means go to school.",
  },
  {
    id: 1,
    title: "Choose the correct meaning",
    course: "HSK Level 3",
    type: "Multiple Choice",
    question: "What does 学生 (xuésheng) mean?",
    options: ["Teacher", "Student", "School", "Thank you"],
    answer: "Student",
    explanation: "学生 means “student” — Sinhala: ශිෂ්‍යයා.",
  },
  {
    id: 2,
    title: "Complete the sentence",
    course: "HSK Level 3",
    type: "Fill in the Blanks",
    question: "你好，我___学生。 (Hello, I am a student.)",
    options: [],
    answer: "是",
    explanation: "Use 是 (shì) to connect the subject with a noun.",
  },
  {
    id: 3,
    title: "Arrange the sentence",
    course: "A/L Chinese",
    type: "Sentence Arrange",
    question: "Arrange these words: 学生 / 我 / 是",
    options: [],
    answer: "我是学生",
    explanation: "The standard order is Subject + 是 + Noun.",
  },
];

const hskRequirements: { name: string; icon: LucideIcon }[] = [
  { name: "Vocabulary", icon: Languages },
  { name: "Grammar", icon: NotebookPen },
  { name: "Papers", icon: FileText },
  { name: "Textbook", icon: BookOpen },
  { name: "Workbook", icon: Edit3 },
  { name: "Mock Test", icon: ClipboardCheck },
  { name: "Audio", icon: Headphones },
];

const pageKeys: Page[] = [
  "home",
  "classes",
  "hsk",
  "al",
  "notes",
  "exercises",
  "dictionary",
  "admin",
];
const pageToHash = (next: Page) => (next === "home" ? "#/" : `#/${next}`);
const pageFromHash = (): Page => {
  const key = window.location.hash.replace(/^#\/?/, "") as Page;
  return pageKeys.includes(key) ? key : "home";
};

// Admin login: only the SHA-256 hash of the password is stored in the code.
// Change ADMIN_PASSWORD_SHA256 to use a different password.
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD_SHA256 = "57e066627ca02b32e8cafcead618b6f943039a98ab79a01d1ca2908e18204d7b";
const ADMIN_SESSION_KEY = "hanyu-admin-session";

async function sha256Hex(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

const words = [
  { zh: "你好", py: "Nǐ hǎo", si: "ආයුබෝවන් / හෙලෝ", en: "Hello", example: "你好，我是学生。" },
  { zh: "谢谢", py: "Xièxie", si: "ස්තුතියි", en: "Thank you", example: "谢谢老师。" },
  { zh: "再见", py: "Zàijiàn", si: "නැවත හමුවෙමු", en: "Goodbye", example: "老师，再见！" },
  { zh: "学生", py: "Xuésheng", si: "ශිෂ්‍යයා", en: "Student", example: "我是学生。" },
  { zh: "老师", py: "Lǎoshī", si: "ගුරුවරයා", en: "Teacher", example: "她是老师。" },
  { zh: "学校", py: "Xuéxiào", si: "පාසල", en: "School", example: "我去学校。" },
];

function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [adminAuthed, setAdminAuthed] = useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) === "1",
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState<"EN" | "中文">("EN");
  const [classes, setClasses] = useState(initialClasses);
  const [notes, setNotes] = useState(initialNotes);
  const [exercises, setExercises] = useState(initialExercises);
  const [toast, setToast] = useState("");

  // Keep the page in sync with the URL hash so every page has its own link.
  useEffect(() => {
    const syncPage = () => setPage(pageFromHash());
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const navigate = (next: Page) => {
    window.location.hash = pageToHash(next);
    setPage(next);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const logoutAdmin = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminAuthed(false);
    navigate("home");
  };
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="site">
      {page !== "admin" && (
        <PublicHeader
          page={page}
          navigate={navigate}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          language={language}
          setLanguage={setLanguage}
        />
      )}

      {page === "home" && (
        <Home navigate={navigate} classes={classes} notes={notes} exercises={exercises} />
      )}
      {page === "classes" && <ClassesPage classes={classes} notify={notify} />}
      {page === "hsk" && (
        <HSKCenter
          classes={classes}
          notes={notes}
          exercises={exercises}
          navigate={navigate}
          notify={notify}
        />
      )}
      {page === "al" && (
        <CourseHub
          course="A/L Chinese"
          classes={classes}
          notes={notes}
          exercises={exercises}
          navigate={navigate}
          notify={notify}
        />
      )}
      {page === "notes" && <NotesPage notes={notes} notify={notify} />}
      {page === "exercises" && <ExercisesPage exercises={exercises} />}
      {page === "dictionary" && <DictionaryPage notify={notify} />}
      {page === "admin" && !adminAuthed && <AdminLogin onLogin={() => setAdminAuthed(true)} />}
      {page === "admin" && adminAuthed && (
        <AdminPortal
          navigate={navigate}
          onLogout={logoutAdmin}
          classes={classes}
          setClasses={setClasses}
          notes={notes}
          setNotes={setNotes}
          exercises={exercises}
          setExercises={setExercises}
          notify={notify}
        />
      )}

      {page !== "admin" && <Footer navigate={navigate} />}
      {toast && (
        <div className="toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function Brand() {
  return (
    <button
      type="button"
      className="brand"
      onClick={() => {
        window.location.hash = "#/";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <img src="/hanyu-logo.png" alt="Hanyu Learning Lab" />
      <span>
        <b>Learning Lab</b>
        <small>中文学习实验室</small>
      </span>
    </button>
  );
}

function PublicHeader({ page, navigate, mobileOpen, setMobileOpen, language, setLanguage }: any) {
  const nav: [Page, string, string][] = [
    ["home", "Home", "首页"],
    ["classes", "Classes", "课程"],
    ["hsk", "HSK Courses", "HSK 课程"],
    ["al", "A/L Corner", "考试专区"],
    ["notes", "Notes", "学习笔记"],
    ["exercises", "Exercises", "练习"],
    ["dictionary", "Dictionary", "中文词典"],
  ];
  return (
    <header className="public-header">
      <Brand />
      <nav className={mobileOpen ? "open" : ""}>
        {nav.map(([key, en, zh]) => (
          <button key={key} className={page === key ? "active" : ""} onClick={() => navigate(key)}>
            {language === "中文" ? zh : en}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="language-button"
          onClick={() => setLanguage(language === "EN" ? "中文" : "EN")}
        >
          <Languages size={16} />
          {language}
        </button>
        <button className="mobile-button" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Home({ navigate, classes, notes, exercises }: any) {
  const upcoming = classes.filter((item: ClassItem) => item.status === "Upcoming").slice(0, 2);
  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={15} /> Chinese learning made clear
          </span>
          <h1>
            Learn Chinese with <em>confidence.</em>
          </h1>
          <p>
            Simple lessons, helpful notes, practical exercises and guided classes for HSK Levels 1–3
            and A/L Chinese learners.
          </p>
          <div className="hero-actions">
            <button className="button primary large" onClick={() => navigate("classes")}>
              View Classes <ArrowRight size={18} />
            </button>
            <button className="button secondary large" onClick={() => navigate("exercises")}>
              Start Practising
            </button>
          </div>
          <div className="hero-points">
            <span>
              <Check /> No student login required
            </span>
            <span>
              <Check /> Open learning resources
            </span>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-circle" />
          <img src="/hanyu-logo.png" alt="Hanyu panda learning Chinese" />
          <div className="word-card">
            <small>TODAY’S WORD</small>
            <b>学习</b>
            <span>xuéxí · to learn</span>
          </div>
          <div className="mini-card">
            <BookOpen />
            <span>
              <b>{notes.length} learning notes</b>
              <small>Available to everyone</small>
            </span>
          </div>
        </div>
      </section>

      <section className="simple-strip">
        <span>Learn 学习</span>
        <i />
        <span>Practice 练习</span>
        <i />
        <span>Improve 进步</span>
      </section>

      <section className="section">
        <SectionTitle
          eyebrow="TWO CLEAR LEARNING PATHS"
          title="Choose the area you want to explore."
          text="All published classes, notes and exercises are open to every learner."
        />
        <div className="path-grid">
          <button className="path-card red" onClick={() => navigate("hsk")}>
            <span className="path-number">03</span>
            <GraduationCap />
            <small>INTERNATIONAL CHINESE</small>
            <h2>HSK Levels 1–3</h2>
            <p>
              Start with strong foundations and progress through practical vocabulary, grammar,
              listening and communication.
            </p>
            <strong>
              Explore HSK levels <ArrowRight />
            </strong>
          </button>
          <button className="path-card dark" onClick={() => navigate("al")}>
            <span className="path-number">A/L</span>
            <NotebookPen />
            <small>EXAM PREPARATION</small>
            <h2>A/L Chinese Corner</h2>
            <p>Access writing guidance, reading practice, vocabulary and focused exam support.</p>
            <strong>
              Explore A/L Corner <ArrowRight />
            </strong>
          </button>
        </div>
      </section>

      <section className="soft-section">
        <div className="section inner">
          <SectionTitle
            eyebrow="UPCOMING CLASSES"
            title="Learn together, online."
            text="Select a class to continue the enquiry or joining process through WhatsApp."
          />
          <div className="class-grid">
            {upcoming.map((item: ClassItem) => (
              <ClassCard key={item.id} item={item} compact />
            ))}
          </div>
          <button className="text-link" onClick={() => navigate("classes")}>
            View all classes <ArrowRight />
          </button>
        </div>
      </section>

      <section className="section resource-summary">
        <div className="resource-copy">
          <span className="section-eyebrow">OPEN LEARNING RESOURCES</span>
          <h2>Everything you need, without an account.</h2>
          <p>
            Browse notes, complete practice activities and search the Chinese dictionary freely.
          </p>
        </div>
        <div className="resource-links">
          <ResourceLink
            icon={FileText}
            title="Notes Library"
            meta={`${notes.length} published notes`}
            onClick={() => navigate("notes")}
          />
          <ResourceLink
            icon={ClipboardCheck}
            title="Exercise Library"
            meta={`${exercises.length} interactive exercises`}
            onClick={() => navigate("exercises")}
          />
          <ResourceLink
            icon={Languages}
            title="Chinese Dictionary"
            meta="Chinese · Pinyin · Sinhala · English"
            onClick={() => navigate("dictionary")}
          />
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span>HANYU LEARNING LAB</span>
          <h2>Find your next Chinese class.</h2>
          <p>View class details and connect through WhatsApp when you are ready.</p>
        </div>
        <button className="button yellow large" onClick={() => navigate("classes")}>
          Browse Classes <ArrowRight />
        </button>
      </section>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }: any) {
  return (
    <div className="section-title">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <p>{text}</p>
    </div>
  );
}

function ResourceLink({ icon: Icon, title, meta, onClick }: any) {
  return (
    <button className="resource-link" onClick={onClick}>
      <span className="icon-box">
        <Icon />
      </span>
      <span>
        <b>{title}</b>
        <small>{meta}</small>
      </span>
      <ArrowRight />
    </button>
  );
}

function PageHero({ eyebrow, title, text }: any) {
  return (
    <section className="page-hero">
      <span className="section-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function ClassesPage({ classes, notify }: { classes: ClassItem[]; notify: (s: string) => void }) {
  const [filter, setFilter] = useState<"All" | Course>("All");
  const visible = classes.filter((item) => filter === "All" || item.course === filter);
  return (
    <main>
      <PageHero
        eyebrow="ONLINE CLASSES · 在线课程"
        title="Find your next class."
        text="Explore HSK Level 1, Level 2, Level 3 and A/L Chinese classes, then connect through WhatsApp for joining details."
      />
      <section className="section page-section">
        <div className="filter-row">
          {courseFilters.map((item) => (
            <button
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="class-grid">
          {visible.map((item) => (
            <ClassCard key={item.id} item={item} notify={notify} />
          ))}
        </div>
        {!visible.length && (
          <EmptyState
            icon={CalendarDays}
            title="No classes yet"
            text="New classes will appear here after the administrator publishes them."
          />
        )}
      </section>
    </main>
  );
}

function ClassCard({
  item,
  compact = false,
  notify,
}: {
  item: ClassItem;
  compact?: boolean;
  notify?: (s: string) => void;
}) {
  const date = new Date(`${item.date}T00:00:00`);
  const whatsapp = () => {
    if (item.status !== "Upcoming") return;
    const message = `Hello Hanyu Learning Lab, I would like details about "${item.title}" on ${item.date} at ${item.time}.`;
    notify?.("Opening WhatsApp with the class details");
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <article className={`class-card ${compact ? "compact" : ""}`}>
      <div className={`class-thumbnail ${item.thumbnail ? "has-image" : ""}`}>
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={`${item.title} class thumbnail`} />
        ) : (
          <>
            <span>
              {item.course.startsWith("HSK") ? item.course.replace("HSK Level ", "HSK ") : "A/L"}
            </span>
            <b>{item.course.startsWith("HSK") ? "汉语水平考试" : "中文考试准备"}</b>
          </>
        )}
      </div>
      <div className="class-date">
        <b>{String(date.getDate()).padStart(2, "0")}</b>
        <span>{date.toLocaleDateString("en-US", { month: "short" }).toUpperCase()}</span>
      </div>
      <div className="class-body">
        <div className="class-labels">
          <Badge tone={isHskCourse(item.course) ? "red" : "yellow"}>{item.course}</Badge>
          <Badge tone={item.status === "Upcoming" ? "green" : "gray"}>{item.status}</Badge>
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="class-meta">
          <span>
            <Clock3 /> {formatTime(item.time)}
          </span>
          <span>
            <MessageCircle /> {item.type} class
          </span>
        </div>
        {!compact && (
          <button
            className="button whatsapp"
            disabled={item.status !== "Upcoming"}
            onClick={whatsapp}
          >
            <MessageCircle size={17} />
            {item.status === "Upcoming" ? "Continue on WhatsApp" : "Class completed"}
            {item.status === "Upcoming" && <ExternalLink size={14} />}
          </button>
        )}
      </div>
    </article>
  );
}

function HSKCenter({ classes, notes, exercises, navigate, notify }: any) {
  const [level, setLevel] = useState<HSKCourse>("HSK Level 1");
  return (
    <main>
      <div className="hsk-level-switch">
        <div>
          <span className="section-eyebrow">CHOOSE YOUR LEVEL</span>
          <h2>HSK learning pathways</h2>
        </div>
        <div>
          {(["HSK Level 1", "HSK Level 2", "HSK Level 3"] as HSKCourse[]).map((item) => (
            <button
              className={level === item ? "active" : ""}
              onClick={() => setLevel(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <CourseHub
        course={level}
        classes={classes}
        notes={notes}
        exercises={exercises}
        navigate={navigate}
        notify={notify}
      />
      <section className="section hub-content">
        <div className="hub-block">
          <div className="hub-heading">
            <div>
              <span className="section-eyebrow">REQUIREMENTS</span>
              <h2>{level} learning resources</h2>
            </div>
          </div>
          <div className="requirement-grid">
            {hskRequirements.map(({ name, icon }) => {
              const count = notes.filter(
                (x: NoteItem) => x.course === level && x.category === name,
              ).length;
              return (
                <ResourceLink
                  key={name}
                  icon={icon}
                  title={name}
                  meta={
                    count ? `${count} published ${count === 1 ? "item" : "items"}` : "Coming soon"
                  }
                  onClick={() => navigate("notes")}
                />
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function CourseHub({ course, classes, notes, exercises, navigate, notify }: any) {
  const relevantClasses = classes.filter((x: ClassItem) => x.course === course);
  const relevantNotes = notes.filter((x: NoteItem) => x.course === course);
  const relevantExercises = exercises.filter((x: ExerciseItem) => x.course === course);
  const isHsk = course.startsWith("HSK");
  return (
    <div>
      <section className={`course-hero ${isHsk ? "hsk" : "al"}`}>
        <div>
          <Badge tone="yellow">{isHsk ? "HSK LEARNING PATH" : "EXAM PREPARATION"}</Badge>
          <h1>{course}</h1>
          <p>
            {isHsk
              ? "Build practical vocabulary, characters, grammar and communication skills through focused learning resources."
              : "Prepare with structured notes, writing support, reading practice and examination-focused exercises."}
          </p>
          <button className="button white" onClick={() => navigate("classes")}>
            View related classes <ArrowRight />
          </button>
        </div>
        <span className="course-symbol">{isHsk ? "学" : "考"}</span>
      </section>
      <section className="section hub-content">
        <div className="hub-block">
          <div className="hub-heading">
            <div>
              <span className="section-eyebrow">CLASSES</span>
              <h2>Upcoming learning sessions</h2>
            </div>
            <button onClick={() => navigate("classes")}>
              View all <ArrowRight />
            </button>
          </div>
          <div className="class-grid">
            {relevantClasses.slice(0, 2).map((item: ClassItem) => (
              <ClassCard key={item.id} item={item} notify={notify} />
            ))}
          </div>
        </div>
        <div className="hub-two-column">
          <div className="hub-block">
            <div className="hub-heading">
              <div>
                <span className="section-eyebrow">NOTES</span>
                <h2>Latest study notes</h2>
              </div>
            </div>
            <div className="mini-list">
              {relevantNotes.map((item: NoteItem) => (
                <button key={item.id} onClick={() => navigate("notes")}>
                  <span className="icon-box">
                    <FileText />
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>
                      {item.category} · {item.updated}
                    </small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          </div>
          <div className="hub-block">
            <div className="hub-heading">
              <div>
                <span className="section-eyebrow">EXERCISES</span>
                <h2>Practice activities</h2>
              </div>
            </div>
            <div className="mini-list">
              {relevantExercises.map((item: ExerciseItem) => (
                <button key={item.id} onClick={() => navigate("exercises")}>
                  <span className="icon-box yellow">
                    <ClipboardCheck />
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.type}</small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function NotesPage({ notes, notify }: { notes: NoteItem[]; notify: (s: string) => void }) {
  const [filter, setFilter] = useState<"All" | Course>("All");
  const [preview, setPreview] = useState<NoteItem | null>(null);
  const visible = notes.filter((item) => filter === "All" || item.course === filter);
  return (
    <main>
      <PageHero
        eyebrow="LEARNING NOTES · 学习笔记"
        title="Helpful notes, open to everyone."
        text="Browse HSK Level 1, Level 2, Level 3 and A/L Chinese notes without creating an account."
      />
      <section className="section page-section">
        <div className="filter-row">
          {courseFilters.map((item) => (
            <button
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="notes-grid">
          {visible.map((item, index) => (
            <article className="note-card" key={item.id}>
              <div className={`note-cover cover-${index % 3}`}>
                <FileText />
                <span>HANYU NOTE</span>
                <b>{item.category}</b>
              </div>
              <div className="note-body">
                <Badge tone={isHskCourse(item.course) ? "red" : "yellow"}>{item.course}</Badge>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>Updated {item.updated}</small>
                <div>
                  <button className="button secondary" onClick={() => setPreview(item)}>
                    Preview
                  </button>
                  <button
                    className="icon-button"
                    onClick={() => {
                      if (item.fileUrl) window.open(item.fileUrl, "_blank");
                      else notify("This sample note has no PDF file attached");
                    }}
                    aria-label="Download note"
                  >
                    <Download />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!visible.length && (
          <EmptyState
            icon={FileText}
            title="No notes found"
            text="Published notes will appear here."
          />
        )}
      </section>
      {preview && (
        <Modal title="Note preview" onClose={() => setPreview(null)}>
          <div className="note-preview">
            <div className="preview-toolbar">
              <span>{preview.fileName || "Sample note preview"}</span>
              {preview.fileUrl && (
                <button onClick={() => window.open(preview.fileUrl, "_blank")}>
                  <ExternalLink /> Open PDF
                </button>
              )}
            </div>
            <div className="preview-paper">
              <small>HANYU LEARNING LAB · {preview.course.toUpperCase()}</small>
              <h1>{preview.title}</h1>
              <p>{preview.description}</p>
              <hr />
              <h2>Learning focus</h2>
              <p>This preview represents the latest note published by the administrator.</p>
              <div className="example-box">
                你好，我是学生。
                <span>Nǐ hǎo, wǒ shì xuésheng.</span>
                <small>හෙලෝ, මම ශිෂ්‍යයෙක්. · Hello, I am a student.</small>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </main>
  );
}

function ExercisesPage({ exercises }: { exercises: ExerciseItem[] }) {
  const [filter, setFilter] = useState<"All" | Course>("All");
  const [active, setActive] = useState<ExerciseItem | null>(null);
  const visible = exercises.filter((item) => filter === "All" || item.course === filter);
  return (
    <main>
      <PageHero
        eyebrow="PRACTICE LIBRARY · 练习"
        title="Practise in different ways."
        text="Try multiple choice, fill-in-the-blank, matching, sentence arrangement, translation and listening exercises."
      />
      <section className="section page-section">
        <div className="filter-row">
          {courseFilters.map((item) => (
            <button
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="exercise-grid">
          {visible.map((item) => (
            <button className="exercise-tile" key={item.id} onClick={() => setActive(item)}>
              <span className="type-icon">{exerciseIcon(item.type)}</span>
              <Badge tone={isHskCourse(item.course) ? "red" : "yellow"}>{item.course}</Badge>
              <h3>{item.title}</h3>
              <p>{item.question}</p>
              <span className="exercise-type">{item.type}</span>
              <strong>
                Start exercise <ArrowRight />
              </strong>
            </button>
          ))}
        </div>
        {!visible.length && (
          <EmptyState
            icon={ClipboardCheck}
            title="No exercises found"
            text="New practice activities will appear here."
          />
        )}
      </section>
      {active && <ExerciseModal item={active} onClose={() => setActive(null)} />}
    </main>
  );
}

function ExerciseModal({ item, onClose }: { item: ExerciseItem; onClose: () => void }) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const correct = answer.trim().toLowerCase() === item.answer.trim().toLowerCase();
  return (
    <Modal title={item.title} onClose={onClose}>
      <div className="exercise-modal">
        <div className="exercise-modal-top">
          <Badge tone="red">{item.course}</Badge>
          <Badge>{item.type}</Badge>
        </div>
        {!submitted ? (
          <>
            <span className="question-label">QUESTION</span>
            <h2>{item.question}</h2>
            {item.type === "Listening" && (
              <button className="listen-button" onClick={() => speak(item.question)}>
                <Headphones /> Play audio
              </button>
            )}
            {item.options.length ? (
              <div className="answer-options">
                {item.options.map((option, index) => (
                  <button
                    className={answer === option ? "selected" : ""}
                    onClick={() => setAnswer(option)}
                    key={option}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                    {answer === option && <Check />}
                  </button>
                ))}
              </div>
            ) : item.type === "Matching" ? (
              <div className="matching-demo">
                <button onClick={() => setAnswer(item.answer)}>学生</button>
                <ArrowRight />
                <button onClick={() => setAnswer(item.answer)}>Student</button>
                <small>Tap both matching items</small>
              </div>
            ) : (
              <label className="answer-input">
                Your answer
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows={3}
                  placeholder="Type your answer here..."
                />
              </label>
            )}
            <button
              className="button primary full large"
              disabled={!answer}
              onClick={() => setSubmitted(true)}
            >
              Check answer <ArrowRight />
            </button>
          </>
        ) : (
          <div className="result-view">
            <span className={`result-icon ${correct ? "correct" : "incorrect"}`}>
              {correct ? <Check /> : <X />}
            </span>
            <h2>{correct ? "Correct — well done!" : "Good try — review the answer."}</h2>
            <p>
              The correct answer is <b>{item.answer}</b>.
            </p>
            <div className="explanation">
              <Sparkles />
              <span>
                <b>Explanation</b>
                {item.explanation}
              </span>
            </div>
            <button
              className="button primary"
              onClick={() => {
                setSubmitted(false);
                setAnswer("");
              }}
            >
              Try again
            </button>
            <button className="button secondary" onClick={onClose}>
              Back to exercises
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function DictionaryPage({ notify }: { notify: (s: string) => void }) {
  const [query, setQuery] = useState("");
  const results = words.filter((word) =>
    Object.values(word).some((value) => value.toLowerCase().includes(query.toLowerCase())),
  );
  return (
    <main>
      <section className="dictionary-hero">
        <span className="section-eyebrow">中文词典</span>
        <h1>Chinese Dictionary</h1>
        <p>Search Chinese words, Pinyin, Sinhala or English meanings.</p>
        <div className="dictionary-search">
          <Search />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a Chinese word, Pinyin or meaning..."
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X />
            </button>
          )}
        </div>
        <div className="search-suggestions">
          Try:
          {["你好", "谢谢", "student", "lǎoshī"].map((item) => (
            <button key={item} onClick={() => setQuery(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>
      <section className="section dictionary-content">
        <div className="dictionary-meta">
          <span>{query ? `${results.length} matching words` : "Featured words"}</span>
          <Badge tone="green">Open access</Badge>
        </div>
        <div className="dictionary-list">
          {(query ? results : words).map((word) => (
            <article className="word-entry" key={word.zh}>
              <div className="word-character">{word.zh}</div>
              <div className="word-details">
                <div className="word-title">
                  <div>
                    <h2>{word.py}</h2>
                    <small>Mandarin Chinese</small>
                  </div>
                  <button
                    className="audio-button"
                    onClick={() => {
                      speak(word.zh);
                      notify(`Playing pronunciation: ${word.zh}`);
                    }}
                  >
                    <Volume2 />
                  </button>
                </div>
                <div className="word-meanings">
                  <span>
                    <small>SINHALA</small>
                    <b>{word.si}</b>
                  </span>
                  <span>
                    <small>ENGLISH</small>
                    <b>{word.en}</b>
                  </span>
                </div>
                <div className="word-example">
                  <small>EXAMPLE</small>
                  <b>{word.example}</b>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!results.length && query && (
          <EmptyState
            icon={Search}
            title="No words found"
            text="Try a different Chinese word, Pinyin syllable or meaning."
          />
        )}
      </section>
    </main>
  );
}

function AdminPortal({
  navigate,
  onLogout,
  classes,
  setClasses,
  notes,
  setNotes,
  exercises,
  setExercises,
  notify,
}: any) {
  const [section, setSection] = useState<"overview" | "classes" | "notes" | "exercises">(
    "overview",
  );
  const [mobile, setMobile] = useState(false);
  const [editor, setEditor] = useState<{ type: "class" | "note" | "exercise"; item?: any } | null>(
    null,
  );

  const remove = (type: "class" | "note" | "exercise", id: number) => {
    if (type === "class") setClasses(classes.filter((x: ClassItem) => x.id !== id));
    if (type === "note") setNotes(notes.filter((x: NoteItem) => x.id !== id));
    if (type === "exercise") setExercises(exercises.filter((x: ExerciseItem) => x.id !== id));
    notify("Item deleted from the prototype");
  };

  const saveClass = (item: ClassItem) => {
    setClasses(
      item.id
        ? classes.map((x: ClassItem) => (x.id === item.id ? item : x))
        : [{ ...item, id: Date.now() }, ...classes],
    );
    setEditor(null);
    notify(item.id ? "Class details updated" : "New class added");
  };
  const saveNote = (item: NoteItem) => {
    setNotes(
      item.id
        ? notes.map((x: NoteItem) => (x.id === item.id ? item : x))
        : [{ ...item, id: Date.now() }, ...notes],
    );
    setEditor(null);
    notify(item.id ? "Note updated" : "New note added");
  };
  const saveExercise = (item: ExerciseItem) => {
    setExercises(
      item.id
        ? exercises.map((x: ExerciseItem) => (x.id === item.id ? item : x))
        : [{ ...item, id: Date.now() }, ...exercises],
    );
    setEditor(null);
    notify(item.id ? "Exercise updated" : "New exercise added");
  };

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${mobile ? "open" : ""}`}>
        <div className="admin-brand">
          <Brand />
        </div>
        <span className="sidebar-label">SIMPLE ADMIN PORTAL</span>
        <nav>
          <AdminNav
            icon={LayoutDashboard}
            label="Overview"
            active={section === "overview"}
            onClick={() => {
              setSection("overview");
              setMobile(false);
            }}
          />
          <AdminNav
            icon={CalendarDays}
            label="Classes"
            count={classes.length}
            active={section === "classes"}
            onClick={() => {
              setSection("classes");
              setMobile(false);
            }}
          />
          <AdminNav
            icon={FileText}
            label="Notes"
            count={notes.length}
            active={section === "notes"}
            onClick={() => {
              setSection("notes");
              setMobile(false);
            }}
          />
          <AdminNav
            icon={ClipboardCheck}
            label="Exercises"
            count={exercises.length}
            active={section === "exercises"}
            onClick={() => {
              setSection("exercises");
              setMobile(false);
            }}
          />
        </nav>
        <div className="admin-tip">
          <Sparkles />
          <b>Keep it simple</b>
          <p>Only classes, notes and exercises are managed here.</p>
        </div>
        <button className="back-site" onClick={() => navigate("home")}>
          <ArrowLeft /> Back to website
        </button>
        <button className="back-site" onClick={onLogout}>
          <LogOut /> Log out
        </button>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <button className="admin-mobile-menu" onClick={() => setMobile(!mobile)}>
            {mobile ? <X /> : <Menu />}
          </button>
          <div>
            <small>HANYU LEARNING LAB</small>
            <h1>
              {section === "overview" ? "Dashboard" : section[0].toUpperCase() + section.slice(1)}
            </h1>
          </div>
          <div className="admin-profile">
            <span>AD</span>
            <div>
              <b>Administrator</b>
              <small>Content manager</small>
            </div>
          </div>
        </header>
        <div className="admin-content">
          {section === "overview" && (
            <>
              <div className="admin-welcome">
                <div>
                  <span className="section-eyebrow">CONTENT OVERVIEW</span>
                  <h2>Simple tools for the content you need.</h2>
                  <p>
                    Add, update or delete class details, learning notes and different exercise
                    types.
                  </p>
                </div>
                <button
                  className="button primary"
                  onClick={() => {
                    setSection("classes");
                    setEditor({ type: "class" });
                  }}
                >
                  <Plus /> Add content
                </button>
              </div>
              <div className="admin-summary">
                <SummaryCard
                  icon={CalendarDays}
                  value={classes.length}
                  label="Classes"
                  action="Manage classes"
                  onClick={() => setSection("classes")}
                />
                <SummaryCard
                  icon={FileText}
                  value={notes.length}
                  label="Learning notes"
                  action="Manage notes"
                  onClick={() => setSection("notes")}
                />
                <SummaryCard
                  icon={ClipboardCheck}
                  value={exercises.length}
                  label="Exercises"
                  action="Manage exercises"
                  onClick={() => setSection("exercises")}
                />
              </div>
              <section className="admin-panel recent-content">
                <div className="panel-heading">
                  <div>
                    <span className="section-eyebrow">PUBLIC CONTENT</span>
                    <h2>What students can see</h2>
                  </div>
                  <Badge tone="green">Open access</Badge>
                </div>
                <div className="content-status">
                  <span>
                    <GraduationCap />
                    <b>HSK Levels 1–3</b>
                    <small>
                      {classes.filter((x: ClassItem) => isHskCourse(x.course)).length} classes ·{" "}
                      {notes.filter((x: NoteItem) => isHskCourse(x.course)).length} notes
                    </small>
                  </span>
                  <span>
                    <NotebookPen />
                    <b>A/L Chinese Corner</b>
                    <small>
                      {classes.filter((x: ClassItem) => x.course === "A/L Chinese").length} classes
                      · {exercises.filter((x: ExerciseItem) => x.course === "A/L Chinese").length}{" "}
                      exercises
                    </small>
                  </span>
                </div>
              </section>
            </>
          )}
          {section === "classes" && (
            <AdminList
              title="Class details"
              text="Manage HSK Level 1, Level 2, Level 3 and A/L Chinese class information with thumbnails."
              button="Add class"
              icon={CalendarDays}
              items={classes}
              columns={["Title", "Course", "Date & time", "Class type", "Status"]}
              render={(item: ClassItem) => [
                item.title,
                item.course,
                `${item.date} · ${formatTime(item.time)}`,
                item.type,
                item.status,
              ]}
              onAdd={() => setEditor({ type: "class" })}
              onEdit={(item: ClassItem) => setEditor({ type: "class", item })}
              onDelete={(id: number) => remove("class", id)}
            />
          )}
          {section === "notes" && (
            <AdminList
              title="Learning notes"
              text="Upload and manage public notes for both learning areas."
              button="Add note"
              icon={FileText}
              items={notes}
              columns={["Title", "Course", "Category", "Updated", "File"]}
              render={(item: NoteItem) => [
                item.title,
                item.course,
                item.category,
                item.updated,
                item.fileName || "Sample preview",
              ]}
              onAdd={() => setEditor({ type: "note" })}
              onEdit={(item: NoteItem) => setEditor({ type: "note", item })}
              onDelete={(id: number) => remove("note", id)}
            />
          )}
          {section === "exercises" && (
            <AdminList
              title="Exercise library"
              text="Create different exercise types for every HSK level and A/L Chinese."
              button="Add exercise"
              icon={ClipboardCheck}
              items={exercises}
              columns={["Title", "Course", "Exercise type", "Question", "Answer"]}
              render={(item: ExerciseItem) => [
                item.title,
                item.course,
                item.type,
                item.question,
                item.answer,
              ]}
              onAdd={() => setEditor({ type: "exercise" })}
              onEdit={(item: ExerciseItem) => setEditor({ type: "exercise", item })}
              onDelete={(id: number) => remove("exercise", id)}
            />
          )}
        </div>
      </main>
      {editor?.type === "class" && (
        <ClassForm item={editor.item} onClose={() => setEditor(null)} onSave={saveClass} />
      )}
      {editor?.type === "note" && (
        <NoteForm item={editor.item} onClose={() => setEditor(null)} onSave={saveNote} />
      )}
      {editor?.type === "exercise" && (
        <ExerciseForm item={editor.item} onClose={() => setEditor(null)} onSave={saveExercise} />
      )}
    </div>
  );
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setError("");
    try {
      const passwordHash = await sha256Hex(password);
      if (username.trim() === ADMIN_USERNAME && passwordHash === ADMIN_PASSWORD_SHA256) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
        onLogin();
      } else {
        setError("Incorrect username or password.");
      }
    } catch {
      setError("Sign-in needs a secure connection (https or localhost). Please try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login-card" onSubmit={submit}>
        <Brand />
        <span className="section-eyebrow">ADMIN PORTAL</span>
        <h1>Sign in to manage content</h1>
        <p>Only the Hanyu Learning Lab administrator can access this area.</p>
        <label>
          Username
          <input
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}
        <button className="button primary full large" disabled={checking}>
          {checking ? "Checking..." : "Sign in"} <ArrowRight />
        </button>
        <button
          type="button"
          className="back-site"
          onClick={() => {
            window.location.hash = "#/";
          }}
        >
          <ArrowLeft /> Back to website
        </button>
      </form>
    </div>
  );
}

function AdminNav({ icon: Icon, label, active, count, onClick }: any) {
  return (
    <button className={active ? "active" : ""} onClick={onClick}>
      <Icon />
      {label}
      {count !== undefined && <span>{count}</span>}
    </button>
  );
}

function SummaryCard({ icon: Icon, value, label, action, onClick }: any) {
  return (
    <button className="summary-card" onClick={onClick}>
      <span className="summary-icon">
        <Icon />
      </span>
      <span>
        <b>{value}</b>
        <small>{label}</small>
      </span>
      <em>
        {action} <ArrowRight />
      </em>
    </button>
  );
}

function AdminList({
  title,
  text,
  button,
  icon: Icon,
  items,
  columns,
  render,
  onAdd,
  onEdit,
  onDelete,
}: any) {
  const [query, setQuery] = useState("");
  const visible = items.filter((item: any) =>
    render(item).join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">CONTENT MANAGEMENT</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <button className="button primary" onClick={onAdd}>
          <Plus /> {button}
        </button>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search">
          <Search />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
          />
        </div>
        <span>{visible.length} items</span>
      </div>
      <section className="admin-panel data-table">
        <div className="table-head">
          {columns.map((column: string) => (
            <span key={column}>{column}</span>
          ))}
          <span>Actions</span>
        </div>
        {visible.map((item: any) => (
          <div className="table-row" key={item.id}>
            {render(item).map((value: string, index: number) => (
              <span data-label={columns[index]} key={index}>
                {index === 0 ? (
                  <b>{value}</b>
                ) : index === 1 ? (
                  <Badge tone={value.startsWith("HSK") ? "red" : "yellow"}>{value}</Badge>
                ) : (
                  value
                )}
              </span>
            ))}
            <span className="row-actions" data-label="Actions">
              <button onClick={() => onEdit(item)} aria-label="Edit">
                <Edit3 />
              </button>
              <button className="delete" onClick={() => onDelete(item.id)} aria-label="Delete">
                <Trash2 />
              </button>
              <button aria-label="More">
                <MoreHorizontal />
              </button>
            </span>
          </div>
        ))}
        {!visible.length && (
          <EmptyState
            icon={Icon}
            title="No matching items"
            text="Try a different search or add new content."
          />
        )}
      </section>
    </>
  );
}

function ClassForm({ item, onClose, onSave }: any) {
  const [form, setForm] = useState<ClassItem>(
    item || {
      id: 0,
      title: "",
      course: "HSK Level 3",
      date: "",
      time: "",
      type: "Group",
      status: "Upcoming",
      description: "",
      thumbnail: "",
      thumbnailName: "",
    },
  );
  const imageChange = (file?: File) => {
    if (!file) return;
    setForm({ ...form, thumbnail: URL.createObjectURL(file), thumbnailName: file.name });
  };
  return (
    <Modal title={item ? "Update class" : "Add a new class"} onClose={onClose}>
      <form
        className="content-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
      >
        <div className="form-grid">
          <label>
            Class title
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. HSK 3 Grammar Class"
            />
          </label>
          <label>
            Learning area
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value as Course })}
            >
              {courseOptions.map((course) => (
                <option key={course}>{course}</option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </label>
          <label>
            Starting time
            <input
              required
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </label>
          <label>
            Class type
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as any })}
            >
              <option>Group</option>
              <option>Individual</option>
            </select>
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as any })}
            >
              <option>Upcoming</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </label>
        </div>
        <label>
          Description
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="What will students learn in this class?"
          />
        </label>
        <label className="thumbnail-upload">
          {form.thumbnail ? (
            <img src={form.thumbnail} alt="Class thumbnail preview" />
          ) : (
            <span className="thumbnail-placeholder">
              <Upload />
              <b>Upload class thumbnail</b>
            </span>
          )}
          <span>{form.thumbnailName || "JPG, PNG or WebP image"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => imageChange(e.target.files?.[0])}
          />
        </label>
        <div className="whatsapp-note">
          <MessageCircle />
          <span>
            <b>WhatsApp connection</b>Students will see a WhatsApp button for upcoming classes. The
            class title, date and time are added to the message automatically.
          </span>
        </div>
        <FormActions onClose={onClose} label={item ? "Update class" : "Add class"} />
      </form>
    </Modal>
  );
}

function NoteForm({ item, onClose, onSave }: any) {
  const [form, setForm] = useState<NoteItem>(
    item || {
      id: 0,
      title: "",
      course: "HSK Level 3",
      category: "Grammar",
      description: "",
      updated: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    },
  );
  const fileChange = (file?: File) => {
    if (!file) return;
    setForm({ ...form, fileName: file.name, fileUrl: URL.createObjectURL(file) });
  };
  return (
    <Modal title={item ? "Update note" : "Add a new note"} onClose={onClose}>
      <form
        className="content-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
      >
        <div className="form-grid">
          <label>
            Note title
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter note title"
            />
          </label>
          <label>
            Learning area
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value as Course })}
            >
              {courseOptions.map((course) => (
                <option key={course}>{course}</option>
              ))}
            </select>
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Grammar</option>
              <option>Vocabulary</option>
              <option>Writing</option>
              <option>Reading</option>
              <option>Translation</option>
              <option>Notices</option>
              <option>Papers</option>
              <option>Textbook</option>
              <option>Workbook</option>
              <option>Mock Test</option>
              <option>Audio</option>
            </select>
          </label>
          <label>
            Updated date
            <input
              value={form.updated}
              onChange={(e) => setForm({ ...form, updated: e.target.value })}
            />
          </label>
        </div>
        <label>
          Description
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="A short description of this note..."
          />
        </label>
        <label className="file-upload">
          <Upload />
          <b>{form.fileName || "Choose a PDF note"}</b>
          <span>PDF files are previewed in the public Notes page.</span>
          <input type="file" accept=".pdf" onChange={(e) => fileChange(e.target.files?.[0])} />
        </label>
        <FormActions onClose={onClose} label={item ? "Update note" : "Add note"} />
      </form>
    </Modal>
  );
}

function ExerciseForm({ item, onClose, onSave }: any) {
  const [form, setForm] = useState<ExerciseItem>(
    item || {
      id: 0,
      title: "",
      course: "HSK Level 3",
      type: "Multiple Choice",
      question: "",
      options: ["", "", "", ""],
      answer: "",
      explanation: "",
    },
  );
  const needsOptions = form.type === "Multiple Choice";
  return (
    <Modal title={item ? "Update exercise" : "Add a new exercise"} onClose={onClose}>
      <form
        className="content-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ ...form, options: needsOptions ? form.options.filter(Boolean) : [] });
        }}
      >
        <div className="form-grid">
          <label>
            Exercise title
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter exercise title"
            />
          </label>
          <label>
            Learning area
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value as Course })}
            >
              {courseOptions.map((course) => (
                <option key={course}>{course}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Exercise type
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as ExerciseType })}
          >
            <option>Multiple Choice</option>
            <option>Fill in the Blanks</option>
            <option>Matching</option>
            <option>Sentence Arrange</option>
            <option>Translation</option>
            <option>Listening</option>
          </select>
        </label>
        <div className="type-help">
          <span>{exerciseIcon(form.type)}</span>
          <div>
            <b>{form.type}</b>
            <p>{exerciseHelp(form.type)}</p>
          </div>
        </div>
        <label>
          Question / instruction
          <textarea
            required
            rows={3}
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            placeholder="Enter the question students will see..."
          />
        </label>
        {needsOptions && (
          <div className="option-editor">
            <span>ANSWER OPTIONS</span>
            <div className="form-grid">
              {form.options.map((option, index) => (
                <label key={index}>
                  Option {String.fromCharCode(65 + index)}
                  <input
                    required
                    value={option}
                    onChange={(e) => {
                      const options = [...form.options];
                      options[index] = e.target.value;
                      setForm({ ...form, options });
                    }}
                  />
                </label>
              ))}
            </div>
          </div>
        )}
        <label>
          Correct answer
          <textarea
            required
            rows={2}
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            placeholder={
              form.type === "Matching" ? "e.g. 学生 = Student" : "Enter the correct answer"
            }
          />
        </label>
        <label>
          Answer explanation
          <textarea
            rows={3}
            value={form.explanation}
            onChange={(e) => setForm({ ...form, explanation: e.target.value })}
            placeholder="Explain why this answer is correct..."
          />
        </label>
        <FormActions onClose={onClose} label={item ? "Update exercise" : "Add exercise"} />
      </form>
    </Modal>
  );
}

function FormActions({ onClose, label }: any) {
  return (
    <div className="form-actions">
      <button type="button" className="button secondary" onClick={onClose}>
        Cancel
      </button>
      <button className="button primary">{label}</button>
    </div>
  );
}

function Modal({ title, onClose, children }: any) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <h2>{title}</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

function Badge({ children, tone = "gray" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function EmptyState({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="empty-state">
      <Icon />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Simple, welcoming Chinese learning for HSK Levels 1–3 and A/L students.</p>
        </div>
        <div>
          <h3>Learn</h3>
          <button onClick={() => navigate("hsk")}>HSK Levels 1–3</button>
          <button onClick={() => navigate("al")}>A/L Chinese Corner</button>
          <button onClick={() => navigate("classes")}>Classes</button>
        </div>
        <div>
          <h3>Resources</h3>
          <button onClick={() => navigate("notes")}>Learning Notes</button>
          <button onClick={() => navigate("exercises")}>Exercises</button>
          <button onClick={() => navigate("dictionary")}>Dictionary</button>
        </div>
        <div>
          <h3>Contact</h3>
          <p>Contact information placeholder</p>
          <p>WhatsApp contact available through class details.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Hanyu Learning Lab · Interactive prototype</span>
      </div>
    </footer>
  );
}

function exerciseIcon(type: ExerciseType) {
  if (type === "Listening") return <Headphones />;
  if (type === "Translation") return <Languages />;
  if (type === "Sentence Arrange") return <ArrowRight />;
  if (type === "Matching") return <Sparkles />;
  if (type === "Fill in the Blanks") return <Edit3 />;
  return <Check />;
}

function exerciseHelp(type: ExerciseType) {
  const content: Record<ExerciseType, string> = {
    "Multiple Choice": "Add four answer options and mark the exact correct option.",
    "Fill in the Blanks": "Create a sentence with a missing word and enter the correct word.",
    Matching: "Ask students to match a Chinese word with its Pinyin or meaning.",
    "Sentence Arrange": "Add shuffled words and enter the correctly ordered sentence.",
    Translation:
      "Create Chinese–Sinhala, Sinhala–Chinese, Chinese–English or English–Chinese practice.",
    Listening: "Students can use device speech playback before entering an answer.",
  };
  return content[type];
}

function formatTime(time: string) {
  if (!time) return "Time not set";
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.78;
  window.speechSynthesis.speak(utterance);
}

export default App;
