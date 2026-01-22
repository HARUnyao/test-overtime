
import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, WorkLog } from '../types';

interface EntryPageProps {
  profile: UserProfile;
  onAddLog: (log: Omit<WorkLog, 'id' | 'totalMinutes' | 'overtimeMinutes'>) => void;
  onNavigateToLogs: () => void;
}

const EntryPage: React.FC<EntryPageProps> = ({ profile, onAddLog, onNavigateToLogs }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    checkIn: '09:00',
    checkOut: '18:00',
    breakMinutes: 60,
    description: ''
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const calculation = useMemo(() => {
    const checkIn = new Date(`1970-01-01T${formData.checkIn}`);
    const checkOut = new Date(`1970-01-01T${formData.checkOut}`);
    
    let diff = (checkOut.getTime() - checkIn.getTime()) / (1000 * 60);
    if (diff < 0) diff += 24 * 60;
    
    const actual = diff - formData.breakMinutes;
    const standard = profile.baseWorkHours * 60;
    const overtime = Math.max(0, actual - standard);

    return {
      total: (actual / 60).toFixed(1),
      overtime: (overtime / 60).toFixed(1),
      isOvertime: overtime > 0
    };
  }, [formData, profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog(formData);
    alert('勤務ログを保存しました');
    onNavigateToLogs();
  };

  const setNowAsCheckOut = () => {
    const hours = currentTime.getHours().toString().padStart(2, '0');
    const minutes = currentTime.getMinutes().toString().padStart(2, '0');
    setFormData(prev => ({ ...prev, checkOut: `${hours}:${minutes}` }));
  };

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Clock and Status */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-lg flex flex-col items-center justify-center text-center">
            <p className="text-indigo-200 text-sm font-medium mb-2">現在の時刻</p>
            <h3 className="text-4xl font-bold mb-1">
              {currentTime.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}
            </h3>
            <p className="text-indigo-100 text-xs">
              {currentTime.toLocaleDateString('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' })}
            </p>
            <button 
              onClick={setNowAsCheckOut}
              className="mt-8 w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl transition-all font-bold"
            >
              今すぐ退勤時間をセット
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h4 className="text-slate-800 font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-calculator text-indigo-500"></i>
              本日の計算（概算）
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                <span className="text-slate-500 text-sm">実労働時間</span>
                <span className="text-xl font-bold text-slate-800">{calculation.total} <span className="text-xs font-normal">時間</span></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">残業時間</span>
                <span className={`text-xl font-bold ${calculation.isOvertime ? 'text-rose-500' : 'text-slate-400'}`}>
                  {calculation.overtime} <span className="text-xs font-normal">時間</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Input Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6">勤務状況を入力</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">日付</label>
                  <input 
                    type="date" 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">休憩時間 (分)</label>
                  <input 
                    type="number" 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    value={formData.breakMinutes}
                    onChange={e => setFormData({...formData, breakMinutes: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">出勤時刻</label>
                  <input 
                    type="time" 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    value={formData.checkIn}
                    onChange={e => setFormData({...formData, checkIn: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">退勤時刻</label>
                  <input 
                    type="time" 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    value={formData.checkOut}
                    onChange={e => setFormData({...formData, checkOut: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1">業務内容・メモ</label>
                <textarea 
                  rows={3}
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
                  placeholder="本日の主な作業内容..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transform active:scale-[0.98] transition-all shadow-lg"
                >
                  この内容で保存する
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryPage;
