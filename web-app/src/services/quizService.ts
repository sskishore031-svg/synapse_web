import { apiClient, getUserQueryParams } from './apiClient';

export interface QuizSubmitPayload {
  user_id?: number;
  email?: string;
  subject_id?: string | number;
  chapter_id?: number;
  score: number;
  total_questions: number;
  answers?: Record<string, string>;
}

export const quizService = {
  async getQuizSubjects() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/quiz.php?action=subjects', { params });
    return data;
  },

  async getSubjectQuizzes(params: { subject_id?: number; subject_slug?: string }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/quiz.php?action=subject_quizzes', {
      params: { ...params, ...user },
    });
    return data;
  },

  async getQuizQuestions(chapterId: number) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/quiz.php?action=questions', {
      params: { chapter_id: chapterId, ...user },
    });
    return data;
  },

  async submitQuiz(chapterId: number, payload: QuizSubmitPayload) {
    const user = getUserQueryParams(payload.user_id, payload.email);
    const { data } = await apiClient.post(
      'auth/quiz.php?action=submit',
      { ...payload, user_id: user.user_id, email: user.email },
      { params: { chapter_id: chapterId, ...user } }
    );
    return data;
  },
};
