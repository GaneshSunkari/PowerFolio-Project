import React from 'react';
import { Sparkles, Search, Filter } from 'lucide-react';
import ProjectCard from '../projects/ProjectCard';

const HomeView = ({ publicProjects, search, setSearch }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="text-center py-20 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Where Ideas <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Take Flight</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Discover ground-breaking projects from our community of developers, designers, and innovators.
        </p>
        
        <div className="max-w-xl mx-auto relative group">
          <Search className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text"
            placeholder="Search by title, tag, or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 shadow-lg shadow-gray-200/50 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-lg"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Sparkles className="text-amber-400 mr-2" fill="currentColor" />
            Featured Projects
          </h2>
          <div className="flex gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-900 bg-white rounded-lg border border-gray-200"><Filter size={20} /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publicProjects.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        
        {publicProjects.length === 0 && (
           <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No projects found matching "{search}"</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default HomeView;