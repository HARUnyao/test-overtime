
import { WorkLog, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  name: "山田 太郎",
  role: "シニアソフトウェアエンジニア",
  baseWorkHours: 8,
  monthlyLimit: 45
};

export const MOCK_LOGS: WorkLog[] = [
  {
    id: '1',
    date: '2024-05-01',
    checkIn: '09:00',
    checkOut: '19:30',
    breakMinutes: 60,
    description: 'スプリント計画会議、ドキュメント作成',
    totalMinutes: 630,
    overtimeMinutes: 90
  },
  {
    id: '2',
    date: '2024-05-02',
    checkIn: '09:15',
    checkOut: '18:15',
    breakMinutes: 60,
    description: 'コードレビュー、バグ修正',
    totalMinutes: 540,
    overtimeMinutes: 0
  }
];
