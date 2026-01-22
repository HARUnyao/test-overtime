
import React, { useState } from 'react';
import { AIService } from '../services/gemini';
import { WorkLog, UserProfile } from '../types';

interface AIInsightsProps {
  logs: WorkLog[];
  profile: UserProfile;
}

const AIInsights: React.FC<AIInsightsProps> = ({ logs, profile }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const aiService = new AIService();

  const getInsight = async () => {
    setLoading(true);
    const result = await aiService.analyzeOvertime(logs, profile);
    setInsight(result || "分析結果を取得できませんでした。");
    setLoading(false);
  };

  return (
    <div className="bg-indigo-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <i className="fas fa-robot text-9xl"></i>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-500/30 p-2 rounded-xl">
            <i className="fas fa-magic"></i>
          </div>
          <h2 className="text-xl font-bold">AI ワークライフバランス診断</h2>
        </div>
        
        <p className="text-indigo-200 mb-8 max-w-2xl">
          あなたの勤務データをGeminiが分析し、健康管理や業務効率化についてのアドバイスを生成します。
        </p>

        {insight ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fadeIn mb-6 whitespace-pre-wrap text-indigo-50 leading-relaxed">
            {insight}
          </div>
        ) : null}

        <button 
          onClick={getInsight}
          disabled={loading}
          className={`px-8 py-3 bg-white text-indigo-900 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {loading ? (
            <>
              <i className="fas fa-circle-notch fa-spin"></i>
              分析中...
            </>
          ) : (
            <>
              <i className="fas fa-brain"></i>
              診断を開始
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AIInsights;
