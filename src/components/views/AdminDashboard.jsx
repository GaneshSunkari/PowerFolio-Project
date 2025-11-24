import React from 'react';
import { Layers, Zap, Users, TrendingUp, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import ProjectCard from '../projects/ProjectCard';
import SimpleBarChart from '../charts/SimpleBarChart';

const AdminDashboard = ({ stats, pendingProjects, updateStatus, chartData }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', val: stats.total, icon: Layers, color: 'bg-blue-500' },
          { label: 'Pending Review', val: stats.pending, icon: Zap, color: 'bg-amber-500' },
          { label: 'Total Users', val: stats.users, icon: Users, color: 'bg-emerald-500' },
          { label: 'Platform Views', val: stats.views.toLocaleString(), icon: TrendingUp, color: 'bg-indigo-500' },
        ].map((stat, i) => (
          <Card key={i} className="p-6 flex items-center space-x-4 border-l-4 border-l-transparent hover:border-l-blue-500 transition-all">
            <div className={`p-3 rounded-full ${stat.color} bg-opacity-10 text-${stat.color.split('-')[1]}-600`}>
              <stat.icon size={24} className={`text-${stat.color.split('-')[1]}-600`} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <h4 className="text-2xl font-bold text-gray-900">{stat.val}</h4>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Review Queue */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Pending Approval</h2>
            <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium">{pendingProjects.length} Waiting</span>
          </div>
          {pendingProjects.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border border-dashed border-gray-300">
              <CheckCircle size={40} className="mx-auto text-emerald-400 mb-2" />
              <p className="text-gray-500">All caught up! No pending projects.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {pendingProjects.map(p => (
                <ProjectCard 
                  key={p.id} 
                  project={p} 
                  showActions 
                  onStatusChange={updateStatus}
                />
              ))}
            </div>
          )}
        </div>

        {/* Analytics Chart */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Growth</h2>
          
          <Card className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Project Submissions</h3>
                    <p className="text-sm text-gray-500">Monthly breakdown of new ideas</p>
                </div>
                <div className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100">
                    +12% vs last month
                </div>
            </div>
            <SimpleBarChart data={chartData} />
          </Card>
          
          <Card className="p-6 mt-4">
              <h3 className="text-lg font-bold text-gray-900 mb-6">User Distribution</h3>
              <div className="space-y-5">
                 {/* Admin Bar */}
                 <div>
                     <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-gray-700">Admins</span>
                        <span className="font-bold text-gray-900">1</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-purple-600 h-3 rounded-full shadow-sm shadow-purple-200" style={{ width: '10%' }}></div>
                     </div>
                 </div>
                 
                 {/* Creator Bar */}
                 <div>
                     <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-gray-700">Creators</span>
                        <span className="font-bold text-gray-900">{stats.users - 1}</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-blue-600 h-3 rounded-full shadow-sm shadow-blue-200" style={{ width: '90%' }}></div>
                     </div>
                 </div>
              </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;