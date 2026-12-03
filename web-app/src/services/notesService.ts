import { apiClient, getUserQueryParams, toFormUrlEncoded } from './apiClient';
import type { ApiResponse, NoteItem } from '../types/api';

export interface CreateNotePayload {
  subject_id: string | number;
  chapter_id?: number;
  chapter_title: string;
  note_content: string;
}

export interface UpdateNotePayload {
  note_id: number;
  chapter_title?: string;
  note_content: string;
}

export const notesService = {
  async getNotesSummary() {
    const params = getUserQueryParams();
    const { data } = await apiClient.get<ApiResponse>('auth/notes.php?action=home_summary', { params });
    return data;
  },

  async getNotesList(filters?: {
    type?: 'all' | 'subject' | 'common' | 'saved' | 'downloaded';
    subject_id?: number;
    search?: string;
  }) {
    const user = getUserQueryParams();
    const { data } = await apiClient.get<{ status: string; notes: NoteItem[] }>(
      'auth/notes.php?action=list',
      { params: { ...filters, ...user } }
    );
    return data;
  },

  async createNote(payload: CreateNotePayload) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post('auth/notes.php?action=create', payload, { params: user });
    return data;
  },

  async saveNote(payload: CreateNotePayload) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post('auth/notes.php?action=save', payload, { params: user });
    return data;
  },

  async updateNote(payload: UpdateNotePayload) {
    const user = getUserQueryParams();
    const { data } = await apiClient.post('auth/notes.php?action=update', payload, { params: user });
    return data;
  },

  async deleteNote(noteId: number) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({ note_id: noteId });
    const { data } = await apiClient.post('auth/notes.php?action=delete', body, {
      params: user,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async toggleSave(noteId: number) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({ note_id: noteId });
    const { data } = await apiClient.post('auth/notes.php?action=toggle_save', body, {
      params: user,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },

  async toggleDownload(noteId: number) {
    const user = getUserQueryParams();
    const body = toFormUrlEncoded({ note_id: noteId });
    const { data } = await apiClient.post('auth/notes.php?action=toggle_download', body, {
      params: user,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },
};
