import React from 'react';
import { Layers, Plus } from 'lucide-react';
import Button from '../ui/Button';
import ProjectCard from '../projects/ProjectCard';

const UserDashboard = ({ myProjects, openNew, openEdit, deleteProject }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-2xl text-white shadow-xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
          <p className="text-blue-100">Manage your innovations and track their status.</p>
        </div>
        <Button 
              onClick={openNew} 
              className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 shadow-xl"
            >
              <Plus size={20} className="mr-2" /> New Project
        </Button>
      </div>

      {myProjects.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
             <Layers className="text-gray-400" size={32} />
          </div>
          <h3 className="text-lg font-medium text-gray-900">No projects yet</h3>
          <p className="text-gray-500 mb-6">Start your journey by submitting your first project.</p>
          <Button onClick={openNew}>Create Project</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myProjects.map(p => (
            <ProjectCard 
              key={p.id} 
              project={p} 
              showActions 
              onEdit={openEdit}
              onDelete={deleteProject}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;