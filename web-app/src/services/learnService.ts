import { apiClient, getUserQueryParams, toFormUrlEncoded } from './apiClient';

export const learnService = {
  async getActiveSubjects(userId?: number, email?: string) {
    const params = getUserQueryParams(userId, email);
    const { data } = await apiClient.get('auth/subjects.php', { params });
    return data;
  },

  async addSubject(subjectId: string) {
    const { user_id, email } = getUserQueryParams();
    const body = toFormUrlEncoded({ subject_id: subjectId, user_id, email });
    const { data } = await apiClient.post('auth/subjects.php?action=add_subject', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async removeSubject(subjectId: string) {
    const { user_id, email } = getUserQueryParams();
    const body = toFormUrlEncoded({ subject_id: subjectId, user_id, email });
    const { data } = await apiClient.post('auth/subjects.php?action=remove_subject', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async getSubjectChapters(params: { subject_id?: number; subject_slug?: string }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/chapters.php?action=list', {
      params: { ...params, ...user },
    });
    return data;
  },

  async getLessonDetails(params: {
    chapter_id?: number;
    subject_id?: number;
    subject_slug?: string;
    part?: number;
  }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get('auth/lesson.php?action=get', {
      params: { ...params, ...user },
    });
    return data;
  },

  async completeChapter(chapterId: number, subjectId?: string | number) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({
      chapter_id: chapterId,
      subject_id: subjectId,
      user_id: user.user_id,
      email: user.email,
    });
    const { data } = await apiClient.post('auth/chapters.php?action=complete', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async completeLesson(chapterId: number) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({ chapter_id: chapterId });
    const { data } = await apiClient.post('auth/lesson.php?action=complete', body, {
      params: user,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async toggleLessonBookmark(chapterId: number, part = 1) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({ chapter_id: chapterId, part });
    const { data } = await apiClient.post('auth/lesson.php?action=toggle_bookmark', body, {
      params: user,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async getUnifiedProgress() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get('auth/progress.php?action=summary', { params });
    return data;
  },

  async recordProgress(
    action: 'complete_lesson' | 'complete_quiz',
    chapterId: number,
    subjectId?: string | number
  ) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post(
      `auth/progress.php?action=${action}`,
      {
        chapter_id: chapterId,
        subject_id: subjectId ? Number(subjectId) || Math.floor(chapterId / 100) : Math.floor(chapterId / 100),
        user_id: user.user_id,
        email: user.email,
      },
      { params: user }
    );
    return data;
  },
};
