import React, { useState, useMemo } from 'react';
import { Zap, LogOut, ArrowRight } from 'lucide-react';

// Components
import Button from './components/ui/Button';
import AuthModal from './components/auth/AuthModal';
import ProjectModal from './components/projects/ProjectModal';

// Views
import HomeView from './components/views/HomeView';
import UserDashboard from './components/views/UserDashboard';
import AdminDashboard from './components/views/AdminDashboard';

// Data
import { MOCK_USERS, MOCK_PROJECTS } from './data/mockData';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [users, setUsers] = useState(MOCK_USERS);
  const [view, setView] = useState('home'); // home, dashboard, admin
  const [search, setSearch] = useState('');
  
  // Modal States
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // --- DERIVED STATE ---
  const publicProjects = useMemo(() => 
    projects.filter(p => p.status === 'approved' && (
      p.title.toLowerCase().includes(search.toLowerCase()) || 
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    )), 
  [projects, search]);

  const myProjects = useMemo(() => 
    currentUser ? projects.filter(p => p.authorId === currentUser.id) : [],
  [projects, currentUser]);

  const pendingProjects = useMemo(() => 
    projects.filter(p => p.status === 'pending'),
  [projects]);

  // Analytics Data
  const stats = useMemo(() => ({
    total: projects.length,
    pending: projects.filter(p => p.status === 'pending').length,
    users: users.length,
    views: 12450 // Mock
  }), [projects, users]);

  const chartData = [
    { label: 'Jan', value: 12 },
    { label: 'Feb', value: 19 },
    { label: 'Mar', value: 3 },
    { label: 'Apr', value: 5 },
    { label: 'May', value: 25 },
    { label: 'Jun', value: 15 },
  ];

  // --- ACTIONS ---
  const handleLogin = (user) => {
    setCurrentUser(user);
    setView(user.role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  };

  const saveProject = (data) => {
    if (editingProject) {
      setProjects(prev => prev.map(p => p.id === editingProject.id ? { ...p, ...data } : p));
    } else {
      const newProject = {
        id: Date.now(),
        ...data,
        status: 'pending',
        authorId: currentUser.id,
        authorName: currentUser.name,
        likes: 0,
        date: new Date().toISOString().split('T')[0]
      };
      setProjects([newProject, ...projects]);
    }
    setEditingProject(null);
  };

  const deleteProject = (id) => {
    if (confirm('Delete this project permanently?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  };

  const updateStatus = (id, status) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setIsProjectModalOpen(true);
  };

  const openNew = () => {
    setEditingProject(null);
    setIsProjectModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-blue-100">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Zap size={20} fill="currentColor" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">PowerFolio</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
                onClick={() => setView('home')} 
                className={`text-sm font-medium transition-colors ${view === 'home' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
            >
                Explore
            </button>
            
            {currentUser ? (
              <>
                 <button 
                    onClick={() => setView(currentUser.role === 'admin' ? 'admin' : 'dashboard')} 
                    className={`text-sm font-medium transition-colors ${view !== 'home' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    {currentUser.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                </button>
                <div className="h-6 w-px bg-gray-200 mx-2"></div>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-900 leading-none">{currentUser.name}</p>
                        <p className="text-xs text-gray-500 mt-1 capitalize">{currentUser.role}</p>
                    </div>
                    <img src={currentUser.avatar} alt="Avatar" className="w-9 h-9 rounded-full border-2 border-white shadow-sm" />
                    <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <LogOut size={18} />
                    </button>
                </div>
              </>
            ) : (
              <Button onClick={() => setIsAuthOpen(true)}>Get Started <ArrowRight size={16} className="ml-2" /></Button>
            )}
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'home' && (
            <HomeView 
                publicProjects={publicProjects} 
                search={search} 
                setSearch={setSearch} 
            />
        )}
        {view === 'dashboard' && currentUser && (
            <UserDashboard 
                myProjects={myProjects} 
                openNew={openNew} 
                openEdit={openEdit} 
                deleteProject={deleteProject} 
            />
        )}
        {view === 'admin' && currentUser?.role === 'admin' && (
            <AdminDashboard 
                stats={stats} 
                pendingProjects={pendingProjects} 
                updateStatus={updateStatus} 
                chartData={chartData} 
            />
        )}
      </main>

      {/* MODALS */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} />
      
      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onSave={saveProject}
        editingProject={editingProject} 
      />
    </div>
  );
}