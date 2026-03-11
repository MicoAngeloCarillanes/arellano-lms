export const EXAM_QUESTIONS = [
  { id: 1, type: "Multiple Choice", pts: 2, text: "What is the primary function of the ALU (Arithmetic Logic Unit) in a CPU?", options: ["Store data permanently", "Perform arithmetic and logical operations", "Manage memory allocation", "Handle input/output operations"], correct: 1 },
  { id: 2, type: "True / False", pts: 1, text: "The Von Neumann architecture stores both program instructions and data in the same memory.", tf: true },
  { id: 3, type: "Multiple Choice", pts: 2, text: "Which number system uses base-16?", options: ["Binary", "Octal", "Decimal", "Hexadecimal"], correct: 3 },
  { id: 4, type: "Short Answer", pts: 5, text: "Explain the difference between RISC and CISC processor architectures. Include at least two key characteristics of each." },
  { id: 5, type: "Multiple Choice", pts: 2, text: "In binary, what is the result of 1011 + 0110?", options: ["10001", "10010", "10011", "10100"], correct: 0 },
  { id: 6, type: "True / False", pts: 1, text: "Cache memory is slower than RAM but faster than hard disk storage." },
  { id: 7, type: "Multiple Choice", pts: 2, text: "Which gate produces an output of 1 only when all inputs are 1?", options: ["OR gate", "AND gate", "NOT gate", "XOR gate"], correct: 1 },
  { id: 8, type: "Short Answer", pts: 3, text: "Describe what happens during the fetch-decode-execute cycle of a CPU." },
  { id: 9, type: "Multiple Choice", pts: 2, text: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Module", "Read Arithmetic Memory"], correct: 1 },
  { id: 10, type: "Multiple Choice", pts: 2, text: "Which of the following is a secondary storage device?", options: ["RAM", "Cache", "Hard Disk Drive", "Register"], correct: 2 },
];

export const CHAT_CONVERSATIONS = [
  {
    id: 1, name: "Mico Angelo M. Carillanes", initials: "MC", color: "#3b82f6", online: true, time: "10:32 AM", preview: "Sure, I'll send the notes later.", unread: 0,
    messages: [
      { from: "them", text: "Hey! Did you finish the CPU Architecture report?", time: "10:20 AM" },
      { from: "me", text: "Almost done, just reviewing the last part. How about you?", time: "10:22 AM" },
      { from: "them", text: "Done na! I'll send you my draft if you want to compare.", time: "10:28 AM" },
      { from: "me", text: "Yes please, that would be very helpful!", time: "10:30 AM" },
      { from: "them", text: "Sure, I'll send the notes later.", time: "10:32 AM" },
    ],
  },
  {
    id: 2, name: "Ana Reyes", initials: "AR", color: "#ef4444", online: true, time: "9:14 AM", preview: "Meeting at 2pm today pls dont forget", unread: 2,
    messages: [
      { from: "them", text: "Hi! Are you joining the study group tonight?", time: "9:10 AM" },
      { from: "me", text: "Yes, what time?", time: "9:12 AM" },
      { from: "them", text: "Meeting at 2pm today pls dont forget", time: "9:14 AM" },
    ],
  },
  {
    id: 3, name: "Prof. Santos (ITC-129)", initials: "PS", color: "#8b5cf6", online: false, time: "Yesterday", preview: "Please submit your reports by Friday.", unread: 0,
    messages: [
      { from: "them", text: "Class, please review Chapter 5 for tomorrow's quiz.", time: "Yesterday" },
      { from: "me", text: "Yes professor, noted!", time: "Yesterday" },
      { from: "them", text: "Please submit your reports by Friday.", time: "Yesterday" },
    ],
  },
  {
    id: 4, name: "ITC-129 Class Group", initials: "CG", color: "#10b981", online: true, time: "8:45 AM", preview: "Anyone has the slide for CPU chapter?", unread: 5,
    messages: [
      { from: "them", text: "Anyone has the slide for CPU chapter?", time: "8:45 AM" },
      { from: "me", text: "I'll share mine in a bit!", time: "8:47 AM" },
    ],
  },
  {
    id: 5, name: "Alex Santos", initials: "AS", color: "#f59e0b", online: false, time: "Mon", preview: "Thanks for the help earlier!", unread: 0,
    messages: [
      { from: "me", text: "Did you understand the binary conversion examples?", time: "Mon" },
      { from: "them", text: "Yes! It finally clicked. Thanks for the help earlier!", time: "Mon" },
    ],
  },
];

export const ACTIVITY_MANAGER_DATA = [
  { id: 1, icon: "✏️", iconBg: "#fef3c7", name: "Learning Task No. 1 – Number Systems", course: "ITC-129 · Computer Organization", type: "Written Activity", submitted: 38, total: 40, status: "graded", due: "Feb 10, 2026" },
  { id: 2, icon: "🔬", iconBg: "#dbeafe", name: "Lab Exercise 1 – HTML & CSS Basics", course: "ITC-135 · Web Systems & Technologies", type: "Lab Activity", submitted: 40, total: 40, status: "graded", due: "Feb 05, 2026" },
  { id: 3, icon: "📝", iconBg: "#dcfce7", name: "Problem Set No. 2 – Stacks & Queues", course: "DCIT-26 · Data Structures", type: "Problem Set", submitted: 35, total: 40, status: "published", due: "Feb 22, 2026" },
  { id: 4, icon: "💻", iconBg: "#ede9fe", name: "Coding Exercise – Binary Search Tree", course: "DCIT-26 · Data Structures", type: "Coding Activity", submitted: 18, total: 40, status: "published", due: "Mar 06, 2026" },
  { id: 5, icon: "📊", iconBg: "#fee2e2", name: "Online Quiz – ITC-129 Midterm Prep", course: "ITC-129 · Computer Organization", type: "Quiz", submitted: 0, total: 40, status: "draft", due: "Mar 12, 2026" },
  { id: 6, icon: "📋", iconBg: "#fef3c7", name: "Research Paper – UI/UX Principles", course: "ITC-142 · HCI", type: "Research", submitted: 40, total: 40, status: "graded", due: "Feb 12, 2026" },
];

export const ACCOUNTS = [
  { id: "2021-00124", name: "Mico Angelo M. Carillanes", email: "m.carillanes@au.edu.ph", role: "student", year: "3rd Year BSIT", status: "active" },
  { id: "2020-00088", name: "Ana Reyes", email: "a.reyes@au.edu.ph", role: "student", year: "3rd Year BSIT", status: "active" },
  { id: "2021-00211", name: "Alex Santos", email: "a.santos@au.edu.ph", role: "student", year: "3rd Year BSIT", status: "active" },
  { id: "F-2018-004", name: "Prof. R. Santos", email: "r.santos@au.edu.ph", role: "teacher", year: "Faculty", status: "active" },
  { id: "F-2019-012", name: "Prof. M. Dela Cruz", email: "m.delacruz@au.edu.ph", role: "teacher", year: "Faculty", status: "active" },
  { id: "ADM-001", name: "Dr. Admin User", email: "admin@au.edu.ph", role: "admin", year: "Admin", status: "active" },
  { id: "2022-00055", name: "Andrea Cruz", email: "a.cruz@au.edu.ph", role: "student", year: "2nd Year BSIT", status: "pending" },
];

export const QUIZ_QUESTIONS_BUILDER = [
  { id: 1, text: "What is the binary representation of 42?", type: "Multiple Choice", pts: 2 },
  { id: 2, text: "Explain the fetch-decode-execute cycle.", type: "Short Answer", pts: 5 },
  { id: 3, text: "The CPU is the brain of the computer.", type: "True / False", pts: 1 },
  { id: 4, text: "Match the component to its function.", type: "Matching", pts: 4 },
];
