import { apiClient, getUserQueryParams } from './apiClient';
import type { AiChatTurn, AiTutorResponse } from '../types/api';

export interface AskTutorPayload {
  question: string;
  stdin?: string;
  history?: AiChatTurn[];
  preferred_name?: string;
  include_formulas?: boolean;
  include_examples?: boolean;
  use_emojis?: boolean;
  available_subjects?: string[];
}

export interface AiEngineStatusResponse {
  status: 'success' | 'error';
  success?: boolean;
  message?: string;
}

export const aiTutorService = {
  async checkStatus(): Promise<AiEngineStatusResponse> {
    const params = getUserQueryParams();
    const { data } = await apiClient.get<AiEngineStatusResponse>('auth/ai_tutor.php', { params });
    return data;
  },

  async askQuestion(payload: AskTutorPayload): Promise<AiTutorResponse> {
    const user = getUserQueryParams();
    const { data } = await apiClient.post<AiTutorResponse>(
      'auth/ai_tutor.php?action=chat',
      {
        ...payload,
        user_id: user.user_id,
        email: user.email,
      },
      { params: user, timeout: 45000 }
    );
    return data;
  },

  async getHistory() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/ai_tutor.php?action=history', { params });
    return data;
  },
};
