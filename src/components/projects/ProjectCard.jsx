import React from 'react';
import { Zap, User, CheckCircle, XCircle, Edit3, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge';

const ProjectCard = ({ project, showActions, onEdit, onDelete, onStatusChange }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'success';
      case 'rejected': return 'danger';
      default: return 'warning';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group overflow-hidden">
      <div className="p-6 flex-1 relative">
        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
           <Zap size={64} className="text-blue-600" />
        </div>
        
        <div className="flex justify-between items-start mb-4 relative z-10">
          <Badge type={getStatusColor(project.status)}>
            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </Badge>
          <span className="text-xs text-gray-400 font-mono">{project.date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors relative z-10">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 relative z-10">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4 relative z-10">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded-md border border-slate-100">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center text-sm text-gray-500">
          <User size={14} className="mr-2" />
          {project.authorName}
        </div>

        {showActions && (
          <div className="flex gap-2">
            {onStatusChange && (
              <>
                <button onClick={() => onStatusChange(project.id, 'approved')} className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors" title="Approve">
                  <CheckCircle size={16} />
                </button>
                <button onClick={() => onStatusChange(project.id, 'rejected')} className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-md transition-colors" title="Reject">
                  <XCircle size={16} />
                </button>
              </>
            )}
            
            {onEdit && (
              <button onClick={() => onEdit(project)} className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
                <Edit3 size={16} />
              </button>
            )}
            {onDelete && (
              <button onClick={() => onDelete(project.id)} className="p-1.5 text-gray-400 bg-gray-50 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;