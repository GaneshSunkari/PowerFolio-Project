export const MOCK_USERS = [
  { id: 1, name: "Admin User", email: "admin@demo.com", role: "admin", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" },
  { id: 2, name: "Alex Creator", email: "alex@demo.com", role: "user", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  { id: 3, name: "Sarah Builder", email: "sarah@demo.com", role: "user", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" }
];

export const MOCK_PROJECTS = [
  { 
    id: 101, 
    title: "EcoTrack AI", 
    description: "An AI-powered application to track carbon footprints using image recognition on grocery receipts.", 
    tags: ["AI", "Green Tech", "Mobile"], 
    status: "approved", 
    authorId: 2,
    authorName: "Alex Creator",
    likes: 124,
    date: "2023-10-15"
  },
  { 
    id: 102, 
    title: "DeFi Dashboard", 
    description: "Real-time cryptocurrency dashboard with predictive analytics for day traders.", 
    tags: ["Blockchain", "Finance", "React"], 
    status: "pending", 
    authorId: 3,
    authorName: "Sarah Builder",
    likes: 0,
    date: "2023-11-02"
  },
  { 
    id: 103, 
    title: "Virtual Classroom VR", 
    description: "Immersive VR environment for remote learning with 3D spatial audio.", 
    tags: ["VR", "Education", "Unity"], 
    status: "approved", 
    authorId: 2,
    authorName: "Alex Creator",
    likes: 89,
    date: "2023-09-20"
  },
  { 
    id: 104, 
    title: "SpamGuard Extension", 
    description: "Browser extension that uses NLP to filter out spam comments on social media platforms.", 
    tags: ["ML", "Security", "Extension"], 
    status: "rejected", 
    authorId: 3,
    authorName: "Sarah Builder",
    likes: 5,
    date: "2023-11-10"
  }
];