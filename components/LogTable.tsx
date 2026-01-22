
import React, { useState } from 'react';
import { WorkLog } from '../types';

interface LogTableProps {
  logs: WorkLog[];
  onAddLog: (log: Omit<WorkLog, 'id' | 'totalMinutes' | 'overtimeMinutes'>) => void;
  onDeleteLog: (id: string) => void;
}

const LogTable: React.FC<LogTableProps> = ({ logs, onAddLog, onDeleteLog }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    checkIn: '09:00',
    checkOut: '18:00',
    breakMinutes: 60,
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog(formData);
    setIsAdding(false);
    setFormData({ ...formData, description: '' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">勤務ログ一覧</h3>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <i className={`fas ${isAdding ? 'fa-times' : 'fa-plus'}`}></i>
          {isAdding ? 'キャンセル' : 'ログを追加'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="p-6 bg-slate-50 border-b border-slate-100 animate-slideDown">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">日付</label>
              <input 
                type="date" 
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">出勤</label>
              <input 
                type="time" 
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.checkIn}
                onChange={e => setFormData({...formData, checkIn: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">退勤</label>
              <input 
                type="time" 
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.checkOut}
                onChange={e => setFormData({...formData, checkOut: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">休憩(分)</label>
              <input 
                type="number" 
                required
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.breakMinutes}
                onChange={e => setFormData({...formData, breakMinutes: parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="lg:pt-5">
              <button type="submit" className="w-full h-full bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-900 transition-colors">
                保存する
              </button>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">備考</label>
            <input 
              type="text" 
              placeholder="作業内容など"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">日付</th>
              <th className="px-6 py-4">勤務時間</th>
              <th className="px-6 py-4">休憩</th>
              <th className="px-6 py-4">実労働</th>
              <th className="px-6 py-4">残業</th>
              <th className="px-6 py-4">内容</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                  ログがありません。上のボタンから追加してください。
                </td>
              </tr>
            ) : (
              logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-slate-800">{log.date}</td>
                  <td className="px-6 py-4 text-slate-600">{log.checkIn} - {log.checkOut}</td>
                  <td className="px-6 py-4 text-slate-600">{log.breakMinutes}分</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{(log.totalMinutes / 60).toFixed(1)}h</td>
                  <td className="px-6 py-4">
                    {log.overtimeMinutes > 0 ? (
                      <span className="px-2 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold">
                        +{(log.overtimeMinutes / 60).toFixed(1)}h
                      </span>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-500 max-w-xs truncate">{log.description}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onDeleteLog(log.id)}
                      className="p-2 text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;
