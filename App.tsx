
import React, { useState, useEffect, useMemo } from 'react';
import { WorkLog, UserProfile, SummaryStats } from './types';
import { INITIAL_USER, MOCK_LOGS } from './constants';
import Dashboard from './components/Dashboard';
import LogTable from './components/LogTable';
import AIInsights from './components/AIInsights';
import EntryPage from './components/EntryPage';

const App: React.FC = () => {
  const [logs, setLogs] = useState<WorkLog[]>(() => {
    const saved = localStorage.getItem('overtime_logs');
    return saved ? JSON.parse(saved) : MOCK_LOGS;
  });
  
  const [profile] = useState<UserProfile>(INITIAL_USER);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'logs' | 'entry'>('dashboard');

  useEffect(() => {
    localStorage.setItem('overtime_logs', JSON.stringify(logs));
  }, [logs]);

  const stats: SummaryStats = useMemo(() => {
    const totalWorked = logs.reduce((acc, log) => acc + log.totalMinutes, 0);
    const totalOvertime = logs.reduce((acc, log) => acc + log.overtimeMinutes, 0);
    const avgOvertime = logs.length > 0 ? totalOvertime / logs.length : 0;
    const remaining = Math.max(0, (profile.monthlyLimit * 60) - totalOvertime);

    return {
      totalWorkedThisMonth: totalWorked,
      totalOvertimeThisMonth: totalOvertime,
      averageOvertimePerDay: avgOvertime,
      remainingLimit: remaining
    };
  }, [logs, profile]);

  const addLog = (data: Omit<WorkLog, 'id' | 'totalMinutes' | 'overtimeMinutes'>) => {
    const checkIn = new Date(`1970-01-01T${data.checkIn}`);
    const checkOut = new Date(`1970-01-01T${data.checkOut}`);
    
    let totalMinutes = (checkOut.getTime() - checkIn.getTime()) / (1000 * 60);
    if (totalMinutes < 0) totalMinutes += 24 * 60; // Handle overnight shifts if needed
    
    const actualWorkMinutes = totalMinutes - data.breakMinutes;
    const standardMinutes = profile.baseWorkHours * 60;
    const overtimeMinutes = Math.max(0, actualWorkMinutes - standardMinutes);

    const newLog: WorkLog = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      totalMinutes: actualWorkMinutes,
      overtimeMinutes: overtimeMinutes
    };

    setLogs(prev => [newLog, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const deleteLog = (id: string) => {
    setLogs(prev => prev.filter(log => log.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f8fafc]">
      {/* Sidebar - Desktop */}
      <aside className="w-full lg:w-72 bg-white border-r border-slate-100 p-6 flex flex-col hidden lg:flex">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl">
            <i className="fas fa-clock"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">TimePro</h1>
        </div>

        <nav className="space-y-2 flex-grow">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fas fa-chart-line"></i>
            <span className="font-semibold">ダッシュボード</span>
          </button>
          <button 
            onClick={() => setActiveTab('entry')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'entry' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fas fa-edit"></i>
            <span className="font-semibold">勤務入力</span>
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'logs' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fas fa-calendar-alt"></i>
            <span className="font-semibold">勤務ログ一覧</span>
          </button>
        </nav>

        <div className="mt-auto p-4 bg-slate-50 rounded-2xl">
          <div className="flex items-center gap-3 mb-3">
            <img src={`https://picsum.photos/seed/${profile.name}/40/40`} className="rounded-full" alt="User" />
            <div>
              <p className="text-sm font-bold text-slate-800">{profile.name}</p>
              <p className="text-xs text-slate-500">{profile.role}</p>
            </div>
          </div>
          <button className="text-xs text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1">
            <i className="fas fa-sign-out-alt"></i>
            ログアウト
          </button>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <nav className="lg:hidden bg-white border-b border-slate-100 p-4 sticky top-0 z-50 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <i className="fas fa-clock"></i>
          </div>
          <span className="font-bold text-slate-800">TimePro</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setActiveTab('dashboard')} className={`p-2 rounded-lg ${activeTab === 'dashboard' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}>
            <i className="fas fa-chart-line"></i>
          </button>
          <button onClick={() => setActiveTab('entry')} className={`p-2 rounded-lg ${activeTab === 'entry' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}>
            <i className="fas fa-edit"></i>
          </button>
          <button onClick={() => setActiveTab('logs')} className={`p-2 rounded-lg ${activeTab === 'logs' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}>
            <i className="fas fa-calendar-alt"></i>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 lg:p-12 overflow-y-auto max-w-7xl mx-auto w-full">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'ダッシュボード' : activeTab === 'entry' ? '勤怠入力' : '勤務ログ管理'}
            </h2>
            <p className="text-slate-500 mt-1">
              {new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium">
              <i className="fas fa-download"></i>
              CSV出力
            </button>
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium">
              <i className="fas fa-cog"></i>
              設定
            </button>
          </div>
        </header>

        <div className="space-y-10">
          {activeTab === 'dashboard' && (
            <>
              <Dashboard logs={logs} stats={stats} profile={profile} />
              <AIInsights logs={logs} profile={profile} />
            </>
          )}
          {activeTab === 'entry' && (
            <EntryPage 
              profile={profile} 
              onAddLog={addLog} 
              onNavigateToLogs={() => setActiveTab('logs')} 
            />
          )}
          {activeTab === 'logs' && (
            <div className="animate-fadeIn">
               <LogTable logs={logs} onAddLog={addLog} onDeleteLog={deleteLog} />
            </div>
          )}
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
          <p>© 2024 OvertimeManager Pro. Powered by Gemini AI</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
