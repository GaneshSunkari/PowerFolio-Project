import React, { useState, useEffect } from 'react';
import { X, Sparkles, Shield } from 'lucide-react';
import Button from '../ui/Button';

const ProjectModal = ({ isOpen, onClose, onSave, editingProject }) => {
  const [formData, setFormData] = useState({ title: '', description: '', tags: '' });
  const [isEnhancing, setIsEnhancing] = useState(false);

  useEffect(() => {
    if (editingProject) {
      setFormData({
        title: editingProject.title,
        description: editingProject.description,
        tags: editingProject.tags.join(', ')
      });
    } else {
      setFormData({ title: '', description: '', tags: '' });
    }
  }, [editingProject, isOpen]);

  const handleAiEnhance = () => {
    if (!formData.title) return;
    setIsEnhancing(true);
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        title: `✨ ${prev.title} (Enhanced)`,
        description: `${prev.description} This project leverages cutting-edge technology to solve real-world problems. Designed with scalability and user experience in mind, it bridges the gap between functionality and innovation.`
      }));
      setIsEnhancing(false);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
    onSave({ ...formData, tags: tagsArray });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in zoom-in-95 duration-200">
      <div className="bg-white rounded-xl w-full max-w-2xl p-0 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">{editingProject ? 'Edit Project' : 'Submit New Project'}</h2>
            <button onClick={onClose}><X size={20} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-6 overflow-y-auto">
            <form id="projectForm" onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Title</label>
                <input 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="e.g. EcoTracker 2024"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                required
                />
            </div>
            
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-indigo-900">Description</label>
                    <button 
                        type="button" 
                        onClick={handleAiEnhance}
                        disabled={isEnhancing}
                        className="text-xs flex items-center bg-white px-3 py-1.5 rounded-full text-indigo-600 border border-indigo-200 shadow-sm font-semibold hover:shadow hover:text-indigo-700 transition-all disabled:opacity-50"
                    >
                        <Sparkles size={14} className={`mr-1.5 ${isEnhancing ? 'animate-spin' : ''}`} />
                        {isEnhancing ? 'Optimizing...' : 'AI Enhance'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none h-32 resize-none text-sm"
                    placeholder="Describe your project..."
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    required
                />
                <p className="text-xs text-indigo-400 mt-2 flex items-center">
                    <Shield size={10} className="mr-1" /> AI suggestions are generated based on your title.
                </p>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <input 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="React, AI, Finance (comma separated)"
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
                />
            </div>
            </form>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3 justify-end">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" form="projectForm">
                {editingProject ? 'Save Changes' : 'Submit Project'}
            </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;