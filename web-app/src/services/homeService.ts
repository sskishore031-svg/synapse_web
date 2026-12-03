import { apiClient, getUserQueryParams } from './apiClient';
import type { ApiResponse, LearningTask } from '../types/api';

export const homeService = {
  async getHomeDashboard(userId?: number, email?: string) {
    const params = getUserQueryParams(userId, email);
    const { data } = await apiClient.get<ApiResponse>('auth/home.php', { params });
    return data;
  },

  async getDashboard(userId?: number, email?: string) {
    const params = getUserQueryParams(userId, email);
    const { data } = await apiClient.get<ApiResponse>('auth/dashboard.php', { params });
    return data;
  },

  async getLearningPlan(userId?: number, email?: string) {
    const params = getUserQueryParams(userId, email);
    const { data } = await apiClient.get<{ status: string; tasks: LearningTask[] }>(
      'auth/tasks.php',
      { params }
    );
    return data;
  },

  async addLearningTask(title: string, _category = 'Lesson', _duration = '15 min') {
    const { user_id, email } = getUserQueryParams();
    const { data } = await apiClient.post('auth/tasks.php?action=create', {
      title,
      user_id,
      email,
    });
    return data;
  },

  async toggleLearningTask(taskId: number, isCompleted: boolean) {
    const { user_id, email } = getUserQueryParams();
    const { data } = await apiClient.post('auth/tasks.php?action=toggle', {
      task_id: taskId,
      is_completed: isCompleted,
      user_id,
      email,
    });
    return data;
  },

  async deleteLearningTask(taskId: number) {
    const { user_id, email } = getUserQueryParams();
    const { data } = await apiClient.post('auth/tasks.php?action=delete', {
      task_id: taskId,
      user_id,
      email,
    });
    return data;
  },
};
