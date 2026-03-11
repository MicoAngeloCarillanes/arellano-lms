export const COURSES = {
  itc129: {
    title: "Computer Organization", code: "ITC-129",
    time: "Lecture 8:00AM – 10:00AM", instructor: "Prof. R. Santos",
    color: "#e03535", grade: "84%", tasks: 4, pending: 1, days: "Mon / Wed",
    periods: [
      {
        name: "Prelim Period", dot: "#e03535", tasks: [
          { name: "Learning Task No. 1 – Number Systems", due: "Feb 10, 11:59 PM", type: "Written Activity", tc: "rgba(26,79,138,.1)", tt: "#1a4f8a", icon: "✔", ib: "rgba(22,163,74,.1)", score: "48/50" },
          { name: "Learning Task No. 2 – Logic Gates", due: "Feb 20, 11:59 PM", type: "Lab Activity", tc: "rgba(147,51,234,.1)", tt: "#7c3aed", icon: "✔", ib: "rgba(22,163,74,.1)", score: "45/50" },
          { name: "Learning Task No. 3 – Jose Rizal the Movie", due: "Oct 05, 11:59 PM", type: "Grade Submission", tc: "rgba(202,138,4,.1)", tt: "#92400e", icon: "✔", ib: "rgba(22,163,74,.1)", score: "50/50" },
          { name: "Learning Task No. 4 – CPU Architecture Report", due: "Mar 10, 11:59 PM", type: "Grade Submission", tc: "rgba(192,40,42,.1)", tt: "#c0282a", icon: "⏳", ib: "rgba(202,138,4,.1)", score: null },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#16a34a", tasks: [] },
      { name: "Final Period", dot: "#9333ea", tasks: [] },
    ],
  },
  dcit26: {
    title: "Data Structures & Algorithms", code: "DCIT-26",
    time: "Lecture 10:00AM – 12:00PM", instructor: "Prof. M. Dela Cruz",
    color: "#16a34a", grade: "91%", tasks: 4, pending: 2, days: "Tue / Thu",
    periods: [
      {
        name: "Prelim Period", dot: "#16a34a", tasks: [
          { name: "Problem Set No. 1 – Arrays & Linked Lists", due: "Feb 08, 11:59 PM", type: "Problem Set", tc: "rgba(22,163,74,.1)", tt: "#16a34a", icon: "✔", ib: "rgba(22,163,74,.1)", score: "47/50" },
          { name: "Problem Set No. 2 – Stacks & Queues", due: "Feb 22, 11:59 PM", type: "Problem Set", tc: "rgba(22,163,74,.1)", tt: "#16a34a", icon: "✔", ib: "rgba(22,163,74,.1)", score: "49/50" },
          { name: "Coding Exercise – Binary Search Tree", due: "Mar 06, 11:59 PM", type: "Coding Activity", tc: "rgba(99,102,241,.1)", tt: "#4f46e5", icon: "⏳", ib: "rgba(202,138,4,.1)", score: null },
          { name: "Coding Exercise – Sorting Algorithms", due: "Mar 10, 11:59 PM", type: "Coding Activity", tc: "rgba(99,102,241,.1)", tt: "#4f46e5", icon: "⏳", ib: "rgba(202,138,4,.1)", score: null },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#ca8a04", tasks: [] },
      { name: "Final Period", dot: "#9333ea", tasks: [] },
    ],
  },
  itc135: {
    title: "Web Systems & Technologies", code: "ITC-135",
    time: "Lecture + Lab 1:00PM – 3:00PM", instructor: "Prof. K. Uy",
    color: "#9333ea", grade: "95%", tasks: 3, pending: 0, days: "Mon / Fri",
    periods: [
      {
        name: "Prelim Period", dot: "#9333ea", tasks: [
          { name: "Lab Exercise 1 – HTML & CSS Basics", due: "Feb 05, 11:59 PM", type: "Lab Activity", tc: "rgba(147,51,234,.1)", tt: "#7c3aed", icon: "✔", ib: "rgba(22,163,74,.1)", score: "50/50" },
          { name: "Lab Exercise 2 – JavaScript DOM", due: "Feb 15, 11:59 PM", type: "Lab Activity", tc: "rgba(147,51,234,.1)", tt: "#7c3aed", icon: "✔", ib: "rgba(22,163,74,.1)", score: "48/50" },
          { name: "Project – Personal Portfolio Website", due: "Feb 28, 11:59 PM", type: "Project", tc: "rgba(234,88,12,.1)", tt: "#c2410c", icon: "✔", ib: "rgba(22,163,74,.1)", score: "98/100" },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#16a34a", tasks: [] },
      { name: "Final Period", dot: "#e03535", tasks: [] },
    ],
  },
  math2: {
    title: "Mathematics in the Modern World", code: "GE-MMW",
    time: "Lecture 7:30AM – 9:00AM", instructor: "Prof. L. Bautista",
    color: "#ca8a04", grade: "87%", tasks: 2, pending: 0, days: "Tue / Thu",
    periods: [
      {
        name: "Prelim Period", dot: "#ca8a04", tasks: [
          { name: "Activity 1 – Fibonacci & Nature", due: "Feb 10, 11:59 PM", type: "Written Activity", tc: "rgba(202,138,4,.1)", tt: "#92400e", icon: "✔", ib: "rgba(22,163,74,.1)", score: "44/50" },
          { name: "Activity 2 – Statistics & Probability", due: "Feb 24, 11:59 PM", type: "Written Activity", tc: "rgba(202,138,4,.1)", tt: "#92400e", icon: "✔", ib: "rgba(22,163,74,.1)", score: "43/50" },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#9333ea", tasks: [] },
      { name: "Final Period", dot: "#16a34a", tasks: [] },
    ],
  },
  hci: {
    title: "Human-Computer Interaction", code: "ITC-142",
    time: "Lecture 3:00PM – 5:00PM", instructor: "Prof. A. Torres",
    color: "#ea580c", grade: "90%", tasks: 2, pending: 0, days: "Wed / Fri",
    periods: [
      {
        name: "Prelim Period", dot: "#ea580c", tasks: [
          { name: "Research Paper – UI/UX Principles", due: "Feb 12, 11:59 PM", type: "Research", tc: "rgba(234,88,12,.1)", tt: "#c2410c", icon: "✔", ib: "rgba(22,163,74,.1)", score: "88/100" },
          { name: "Prototype – Lo-Fi Wireframe", due: "Feb 26, 11:59 PM", type: "Project", tc: "rgba(234,88,12,.1)", tt: "#c2410c", icon: "✔", ib: "rgba(22,163,74,.1)", score: "92/100" },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#ca8a04", tasks: [] },
      { name: "Final Period", dot: "#16a34a", tasks: [] },
    ],
  },
  rizal: {
    title: "Life & Works of Rizal", code: "GE-RIZ",
    time: "Lecture 9:00AM – 10:30AM", instructor: "Prof. C. Navarro",
    color: "#6366f1", grade: "93%", tasks: 3, pending: 0, days: "Mon / Thu",
    periods: [
      {
        name: "Prelim Period", dot: "#6366f1", tasks: [
          { name: "Reaction Paper – Noli Me Tangere", due: "Feb 07, 11:59 PM", type: "Written Activity", tc: "rgba(99,102,241,.1)", tt: "#4f46e5", icon: "✔", ib: "rgba(22,163,74,.1)", score: "46/50" },
          { name: "Learning Task – Jose Rizal the Movie Reflection", due: "Feb 18, 11:59 PM", type: "Grade Submission", tc: "rgba(202,138,4,.1)", tt: "#92400e", icon: "✔", ib: "rgba(22,163,74,.1)", score: "50/50" },
          { name: "Essay – Rizal's Relevance Today", due: "Mar 02, 11:59 PM", type: "Written Activity", tc: "rgba(99,102,241,.1)", tt: "#4f46e5", icon: "✔", ib: "rgba(22,163,74,.1)", score: "48/50" },
        ],
      },
      { name: "Midterm Period", dot: "#2563ad", tasks: [] },
      { name: "Semi-Final Period", dot: "#ea580c", tasks: [] },
      { name: "Final Period", dot: "#ca8a04", tasks: [] },
    ],
  },
};

export const COURSE_LIST_META = [
  { key: "itc129", icon: "💻", iconBg: "rgba(224,53,53,.1)", color: "#e03535", name: "Computer Organization", code: "ITC-129 · Lecture 8:00AM – 10:00AM", days: "Mon / Wed", pending: "1 activity pending", progress: 60 },
  { key: "dcit26", icon: "🗃️", iconBg: "rgba(22,163,74,.1)", color: "#16a34a", name: "Data Structures & Algorithms", code: "DCIT-26 · Lecture 10:00AM – 12:00PM", days: "Tue / Thu", pending: "2 activities pending", progress: 45 },
  { key: "itc135", icon: "🌐", iconBg: "rgba(147,51,234,.1)", color: "#9333ea", name: "Web Systems & Technologies", code: "ITC-135 · Lecture + Lab 1:00PM – 3:00PM", days: "Mon / Fri", pending: null, progress: 80 },
  { key: "math2", icon: "📐", iconBg: "rgba(202,138,4,.1)", color: "#ca8a04", name: "Mathematics in the Modern World", code: "GE-MMW · Lecture 7:30AM – 9:00AM", days: "Tue / Thu", pending: null, progress: 70 },
  { key: "hci", icon: "🖱️", iconBg: "rgba(234,88,12,.1)", color: "#ea580c", name: "Human-Computer Interaction", code: "ITC-142 · Lecture 3:00PM – 5:00PM", days: "Wed / Fri", pending: null, progress: 55 },
  { key: "rizal", icon: "📜", iconBg: "rgba(99,102,241,.1)", color: "#6366f1", name: "Life & Works of Rizal", code: "GE-RIZ · Lecture 9:00AM – 10:30AM", days: "Mon / Thu", pending: null, progress: 90 },
];
