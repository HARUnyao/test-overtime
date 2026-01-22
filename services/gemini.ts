
import { GoogleGenAI, Type } from "@google/genai";
import { WorkLog, UserProfile } from "../types";

export class AIService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeOvertime(logs: WorkLog[], profile: UserProfile) {
    const context = `
      ユーザー: ${profile.name} (${profile.role})
      標準勤務時間: 1日 ${profile.baseWorkHours}時間
      月間残業上限: ${profile.monthlyLimit}時間
      最近のログ: ${JSON.stringify(logs.slice(-7))}
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `
          残業管理のアドバイザーとして、以下の勤務状況を分析し、日本語で具体的なアドバイスを提供してください。
          1. 現在の残業ペースの評価（過剰か、適切か）
          2. 健康へのリスク指摘
          3. 業務効率化や休息の提案
          
          コンテキスト: ${context}
        `,
        config: {
          temperature: 0.7,
        }
      });
      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "アドバイスの生成中にエラーが発生しました。";
    }
  }
}
