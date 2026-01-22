
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell
} from 'recharts';
import { WorkLog, SummaryStats, UserProfile } from '../types';

interface DashboardProps {
  logs: WorkLog[];
  stats: SummaryStats;
  profile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ logs, stats, profile }) => {
  const chartData = logs.map(log => ({
    date: log.date.split('-').slice(2).join('/'),
    overtime: Math.round(log.overtimeMinutes / 60 * 10) / 10,
    total: Math.round(log.totalMinutes / 60 * 10) / 10,
  }));

  const overtimeHours = (stats.totalOvertimeThisMonth / 60).toFixed(1);
  const limitPercent = Math.min(100, (Number(overtimeHours) / profile.monthlyLimit) * 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">今月の総労働時間</span>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-slate-800">{(stats.totalWorkedThisMonth / 60).toFixed(1)}</span>
            <span className="text-slate-400 mb-1">時間</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">今月の残業時間</span>
          <div className="flex items-end gap-2 mt-2">
            <span className={`text-3xl font-bold ${Number(overtimeHours) > profile.monthlyLimit * 0.8 ? 'text-rose-500' : 'text-indigo-600'}`}>
              {overtimeHours}
            </span>
            <span className="text-slate-400 mb-1">時間</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${Number(overtimeHours) > profile.monthlyLimit * 0.8 ? 'bg-rose-500' : 'bg-indigo-500'}`}
              style={{ width: `${limitPercent}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">1日平均残業</span>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-slate-800">{(stats.averageOvertimePerDay / 60).toFixed(1)}</span>
            <span className="text-slate-400 mb-1">時間</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">上限までの残り</span>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-3xl font-bold text-emerald-600">{(stats.remainingLimit / 60).toFixed(1)}</span>
            <span className="text-slate-400 mb-1">時間</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">残業時間の推移 (直近)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorOvertime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="overtime" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorOvertime)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">日別・労働時間の内訳</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="date" type="category" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.overtime > 0 ? '#6366f1' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
