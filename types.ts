
export type ExplanationLevel = 'beginner' | 'intermediate' | 'expert';

export interface ExplanationHistoryItem {
  id: string;
  code: string;
  language: string;
  explanation: string;
  timestamp: number;
}

export interface ExplanationRequest {
  code: string;
  language: string;
  level: ExplanationLevel;
}
