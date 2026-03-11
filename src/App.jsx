import { useState } from "react";
import { Sidebar, Topbar } from "./components/UI";
import Login               from "./pages/Login";
import Dashboard           from "./pages/Dashboard";
import { CoursesList, CourseDetail } from "./pages/Courses";
import Chat                from "./pages/Chat";
import Exam                from "./pages/Exam";
import Settings            from "./pages/Settings";
import ActivityManager     from "./pages/ActivityManager";
import QuizBuilder         from "./pages/QuizBuilder";
import AdminCreateAccounts from "./pages/AdminCreateAccounts";

const PAGE_TITLES = {
  dashboard:   ["Dashboard",        "/ News & Announcements"],
  courses:     ["Courses",          "/ Course List"],
  detail:      ["Course Detail",    ""],
  chat:        ["Chats",            "/ Messages"],
  settings:    ["Settings",         "/ Account Settings"],
  activities:  ["Activity Manager", "/ ITC-129"],
  quizbuilder: ["Quiz Builder",     "/ Create Quiz"],
  admin:       ["Admin",            "/ Account Management"],
  exam:        ["Examination",      "/ ITC-129 Prelim"],
};

export default function App() {
  const [loggedIn, setLoggedIn]         = useState(false);
  const [user, setUser]                 = useState(null);
  const [page, setPage]                 = useState("dashboard");
  const [activeCourse, setActiveCourse] = useState(null);

  const handleLogin = (username) => {
    const name   = username === "student" ? "Mico Angelo M. Carillanes" : username;
    const parts  = name.trim().split(" ");
    const initials = (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
    setUser({
      name, initials,
      firstName: parts[0],
      shortName: `${parts[0]} ${parts[parts.length - 1]?.[0] || ""}.`,
      isAdmin: username === "admin",
    });
    setLoggedIn(true);
    setPage("dashboard");
  };

  const handleLogout = () => { setLoggedIn(false); setUser(null); setPage("dashboard"); setActiveCourse(null); };

  const navigateTo = (p) => { setPage(p); if (p !== "detail") setActiveCourse(null); };
  const openCourse = (key) => { setActiveCourse(key); setPage("detail"); };

  if (!loggedIn) return <Login onLogin={handleLogin} />;

  const [title, crumb] = PAGE_TITLES[page] || ["", ""];
  const detailCrumb    = activeCourse ? `/ ${activeCourse.toUpperCase()}` : "";

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'DM Sans', system-ui, sans-serif", background: "#f4f6fb" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, select, textarea, button { font-family: inherit; }
      `}</style>

      <Sidebar page={page} setPage={navigateTo} onLogout={handleLogout} isAdmin={user?.isAdmin} />

      <div style={{ flex: 1, marginLeft: 260, width: "calc(100vw - 260px)", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar title={title} crumb={page === "detail" ? detailCrumb : crumb} user={user} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
          {page === "dashboard"   && <Dashboard   user={user} />}
          {page === "courses"     && <CoursesList user={user} onOpenCourse={openCourse} />}
          {page === "detail"      && activeCourse && <CourseDetail courseKey={activeCourse} onBack={() => setPage("courses")} setPage={navigateTo} />}
          {page === "chat"        && <Chat />}
          {page === "exam"        && <Exam onBack={() => setPage("detail")} />}
          {page === "settings"    && <Settings user={user} />}
          {page === "activities"  && <ActivityManager setPage={navigateTo} />}
          {page === "quizbuilder" && <QuizBuilder setPage={navigateTo} />}
          {page === "admin"       && <AdminCreateAccounts />}
        </div>
      </div>
    </div>
  );
}
