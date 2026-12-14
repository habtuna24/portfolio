/* =====================================================
   EDIT THIS FILE to update links, skills, learning and projects.
   You do not need to touch index.html or script.js.
   ===================================================== */
window.PORTFOLIO = {
  contact: {
    email: "hteklye005@gmail.com",
    /* Optional form service, e.g. "https://formspree.io/f/xxxxxxx".
       Empty = the form opens the visitor's email app instead. */
    formEndpoint: ""
  },

  skills: [
    { title: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
    { title: "Programming", items: ["C++"] },
    /* Add a backend technology once a project on this page shows it. */
    { title: "Backend", items: [], note: "Currently learning. I will list tools here once a project shows them." },
    { title: "Databases", items: ["SQL", "SQLite", "Microsoft SQL Server"] },
    { title: "Tools", items: ["Git", "GitHub", "Termux"] },
    { title: "Computer Science", items: ["Data Structures", "Algorithms", "Database Design", "Problem Solving"] }
  ],

  learning: [
    { name: "Advanced JavaScript", note: "Going beyond the basics I already use in my web projects." },
    { name: "Backend development", note: "Servers, APIs and how web apps store shared data." },
    { name: "Database management", note: "Building on the SQL I already use." },
    { name: "Data structures and algorithms", note: "Deepening what I practised in C++." },
    { name: "Software engineering", note: "Planning, structuring and maintaining software." },
    { name: "Application development", note: "Turning ideas into complete, usable apps." }
  ],

  /* PROJECTS
     repo / demo : paste a URL to show the button; "" hides it.
     categories  : used by the filter buttons ("web", "cpp", "dsa").
     type        : "phone" or "terminal" (how screenshots are framed).
     shots       : [file name in images/projects/ without .webp, description] */
  projects: [
    {
      id: "campusdesk", featured: true, type: "phone", categories: ["web", "dsa"],
      title: "University Student Management System",
      status: "Web app · browser storage",
      summary: "The web version of our C++ Student Management System, rebuilt to be visual and interactive.",
      problem: "A console program is hard to explore. This version lets people manage records and see the data structure ideas on screen.",
      features: ["Add, search, update and remove student records", "Operation history shown as a stack (peek and pop)", "Service requests and ID index views", "Export student records as CSV"],
      tech: ["HTML", "CSS", "JavaScript"],
      contribution: "I rebuilt our C++ console project as this web application.",
      repo: "", demo: "",
      shots: [["campus-1", "Dashboard"], ["campus-2", "Student records"], ["campus-3", "Operation history"], ["campus-4", "Navigation menu"]]
    },
    {
      id: "shopease", type: "terminal", categories: ["web"],
      title: "ShopEase Shopping Cart",
      status: "Internship project · demo checkout",
      summary: "A storefront that loads product data from FakeStoreAPI, with a slide-out cart. Built for the Datheon internship.",
      problem: "Practising how a shop loads, filters and totals products in the browser.",
      features: ["Product data fetched from an API, with error handling", "Search, category filters and sorting", "Cart saved in the browser with tax and shipping totals", "Simulated checkout (no real payments)"],
      tech: ["HTML", "CSS", "JavaScript", "Fetch API"],
      contribution: "Built during my Datheon internship.",
      repo: "https://github.com/habtuna24/Datheon_Full_Stack_Web_Development_Internship/tree/main/task-4-shopping-cart",
      demo: "https://habtuna24.github.io/Datheon_Full_Stack_Web_Development_Internship/task-4-shopping-cart/",
      shots: [["shop-1", "Product grid with sample products"], ["shop-2", "Cart with sample products"]],
      note: "Screenshots use sample products. The live app loads its products from FakeStoreAPI."
    },
    {
      id: "tasks", type: "terminal", categories: ["web"],
      title: "Task Manager",
      status: "Internship project · browser storage",
      summary: "A to-do app for creating, organising and tracking tasks. Built for the Datheon internship.",
      problem: "Keeping track of work, study and personal tasks and their due dates.",
      features: ["Add, edit, complete and delete tasks", "Categories, due dates and overdue highlighting", "Search, filters and drag-and-drop ordering", "Saved in the browser with localStorage"],
      tech: ["HTML", "CSS", "JavaScript"],
      contribution: "Built during my Datheon internship.",
      repo: "https://github.com/habtuna24/Task-manager",
      demo: "https://habtuna24.github.io/Datheon_Full_Stack_Web_Development_Internship/task-2-task-manager/",
      shots: [["tasks-1", "Task list with sample tasks"]]
    },
    {
      id: "dsa", type: "terminal", categories: ["cpp", "dsa"],
      title: "Student Management System (C++ DSA)",
      status: "Stage 1 complete · in progress",
      summary: "A console application that manages student records with data structures built from scratch.",
      problem: "Organising and displaying student records while putting course data structures into practice.",
      features: ["Add at the beginning, end or a chosen position", "Update and delete student records", "Display forward and backward with a doubly linked list", "Planned next: stack history, service queue and BST search"],
      tech: ["C++", "Doubly linked list"],
      contribution: "Built by a two-person team.",
      repo: "https://github.com/habtuna24/Student-management-system", demo: "",
      shots: [["dsa-1", "Main menu"], ["dsa-2", "Student table"], ["dsa-3", "Adding a student"], ["dsa-4", "Add options"], ["dsa-5", "Display options"]]
    },
    {
      id: "notes", type: "phone", categories: ["web"],
      title: "Personal Notes Management Web Application",
      status: "Web app · browser storage",
      summary: "A web application for creating and organising personal notes.",
      problem: "Keeping study, work and personal notes in one place that is easy to search.",
      features: ["Create and edit notes, saved in the browser", "Folders such as Study, Work and Personal", "Pin important notes", "Search by title or content"],
      tech: ["HTML", "CSS", "JavaScript"],
      contribution: "",
      repo: "", demo: "",
      shots: [["notes-1", "All notes"], ["notes-2", "Folders"], ["notes-3", "Note editor"]]
    },
    {
      id: "smartcare", type: "phone", categories: ["web"],
      title: "SmartCare Ethiopia",
      status: "Prototype · demo data",
      summary: "A hospital management dashboard prototype, and a visual web take on my Easy-Pharma console app.",
      problem: "Exploring how patient registration and medicine stock could be seen in one dashboard.",
      features: ["Overview of sample hospital figures", "Patient registration form", "Medicine inventory with stock status", "Rule-based low-stock alerts (not AI)"],
      tech: ["Web", "Dashboard UI"],
      contribution: "I rebuilt the Easy-Pharma idea as a web dashboard.",
      note: "A prototype with fictional data. It is not for real patient records or medical decisions.",
      repo: "", demo: "",
      shots: [["smartcare-1", "Overview"], ["smartcare-2", "Patient registration"], ["smartcare-3", "Medicine inventory"], ["smartcare-4", "Operational alerts"]]
    },
    {
      id: "pharma", type: "terminal", categories: ["cpp"],
      title: "Easy-Pharma Inventory System",
      status: "Academic project",
      summary: "Our second-year Intermediate Programming course project for managing medicine stock.",
      problem: "Keeping medicine records that remain after the program closes.",
      features: ["Add and delete medicines", "View inventory in a table with totals", "Save records using file handling"],
      tech: ["C++", "File handling", "Console"],
      contribution: "Built as a group course project.",
      repo: "", demo: "",
      shots: [["pharma-1", "Inventory table"], ["pharma-2", "Main menu"], ["pharma-3", "Adding a medicine"]]
    }
  ]
};
