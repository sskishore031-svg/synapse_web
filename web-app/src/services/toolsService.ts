import { apiClient, getUserQueryParams } from './apiClient';

export const toolsService = {
  async getBrainMap() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/brainmap.php', { params });
    return data;
  },

  async getFlashcards(params?: { deck?: string; subject_id?: number }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/flashcards.php?action=list', {
      params: { ...params, ...user },
    });
    return data;
  },

  async markFlashcardDifficult(cardId: number) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post(
      'auth/flashcards.php?action=mark_difficult',
      { card_id: cardId },
      { params: user }
    );
    return data;
  },

  async getAnalytics(timeFilter = 'this_week', month?: string) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/analytics.php', {
      params: { ...user, time_filter: timeFilter, month },
    });
    return data;
  },

  async logStudySession(payload: { subject_id?: string; duration_minutes: number; activity?: string }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post(
      'auth/analytics.php',
      { ...payload, user_id: user.user_id, email: user.email },
      { params: { action: 'log_session' } }
    );
    return data;
  },

  async getAchievements() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/achievements.php', { params });
    return data;
  },

  async getNotifications() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/notifications.php', { params });
    return data;
  },

  async updateSettings(settings: {
    study_goal?: string;
    preferred_language?: string;
    notifications_enabled?: boolean;
  }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post('auth/update_settings.php', settings, { params: user });
    return data;
  },

  async pullProgress() {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/sync_progress.php', {
      params: { action: 'pull', ...user },
    });
    return data;
  },

  async pushProgress(payload: Record<string, unknown>) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post('auth/sync_progress.php', {
      action: 'push',
      user_id: user.user_id,
      email: user.email,
      ...payload,
    });
    return data;
  },
};
