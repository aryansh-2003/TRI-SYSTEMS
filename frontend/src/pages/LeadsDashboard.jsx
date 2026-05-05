import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Download, LogOut, ArrowLeft, Loader2, Database, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import adminService from '../../service/admin.service.js';

export default function LeadsDashboard() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check authentication
    const adminData = localStorage.getItem("adminData");
    if (!adminData) {
      navigate('/login');
      return;
    }
    fetchLeads();
  }, [navigate]);

  const fetchLeads = async () => {
    try {
      setIsLoading(true);
      const data = await adminService.getLeads();
      setLeads(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load leads from the server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    
    try {
      await adminService.deleteLead(id);
      setLeads(leads.filter(lead => lead._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete lead.');
    }
  };

  const handleLogout = () => {
    adminService.logout();
    navigate('/login');
  };

  const exportToCSV = () => {
    if (leads.length === 0) return;
    
    const headers = ['Name', 'Email', 'Phone Number', 'Date Captured'];
    const csvRows = [headers.join(',')];
    
    leads.forEach(lead => {
      const date = new Date(lead.createdAt).toLocaleDateString();
      const row = [
        `"${lead.name || ''}"`,
        `"${lead.email || ''}"`,
        `"${lead.phoneNo || ''}"`,
        `"${date}"`
      ];
      csvRows.push(row.join(','));
    });
    
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "leads_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative flex flex-col">
      {/* Background Ambience */}
      <div className="fixed top-0 left-1/4 w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Header */}
      <header className="border-b border-white/5 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center shadow-inner">
              <Database className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white tracking-tight">Leads Database</h1>
              <p className="text-xs text-slate-400 font-light">Admin Access Level</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Live Site
            </button>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 rounded-lg text-rose-400 text-sm font-medium transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-10">
        
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-medium text-white">Captured Leads</h2>
            <p className="text-sm text-slate-400 mt-1">Total Records: <span className="text-indigo-400 font-medium">{leads.length}</span></p>
          </div>
          
          <button 
            onClick={exportToCSV}
            disabled={leads.length === 0}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed rounded-xl text-white text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        {/* Data Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              <p className="text-slate-400">Decrypting database...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-rose-400">
              <AlertCircle className="w-8 h-8" />
              <p>{error}</p>
            </div>
          ) : leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Database className="w-12 h-12 text-slate-600" />
              <p className="text-slate-400 text-lg">No leads captured yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/5 text-xs uppercase tracking-wider text-slate-400 font-medium">
                    <th className="px-6 py-4">Lead Name</th>
                    <th className="px-6 py-4">Corporate Email</th>
                    <th className="px-6 py-4">Direct Phone</th>
                    <th className="px-6 py-4">Date Captured</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white">{lead.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-300">{lead.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-300">{lead.phoneNo || '-'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-400">
                          {new Date(lead.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric', month: 'short', day: 'numeric',
                            hour: '2-digit', minute: '2-digit'
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button 
                          onClick={() => handleDelete(lead._id)}
                          className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

      </main>
    </div>
  );
}
