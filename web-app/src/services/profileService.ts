import { apiClient, getUserQueryParams } from './apiClient';
import type { ApiResponse, UserProfile } from '../types/api';
import { getStoredUser, setStoredUser } from '../utils/storage';
import { resolveMediaUrl } from '../utils/media';

export interface ProfileUpdatePayload {
  user_id?: number;
  email?: string;
  name?: string;
  phone?: string;
  bio?: string;
  course?: string;
  study_goal?: string;
}

export interface ProfileSetupPayload {
  user_id?: number;
  email?: string;
  selected_interests: string[];
  study_goal?: string;
}

export const profileService = {
  async getProfile(userId?: number, email?: string) {
    const params = getUserQueryParams(userId, email);
    const { data } = await apiClient.get<ApiResponse<{ user?: UserProfile; profile?: UserProfile }>>(
      'auth/profile.php',
      { params }
    );
    return data;
  },

  async updateProfile(payload: ProfileUpdatePayload) {
    const user = getStoredUser();
    const { data } = await apiClient.post<ApiResponse<UserProfile>>('auth/profile.php', {
      user_id: payload.user_id ?? user?.id,
      email: payload.email ?? user?.email,
      ...payload,
    });
    return data;
  },

  async completeProfileSetup(payload: ProfileSetupPayload) {
    const user = getStoredUser();
    const { data } = await apiClient.post<ApiResponse>('auth/profile_setup.php', {
      user_id: payload.user_id ?? user?.id,
      email: payload.email ?? user?.email,
      ...payload,
    });
    return data;
  },

  async uploadProfilePhoto(params: {
    file?: File | null;
    name?: string;
    phone?: string;
    bio?: string;
    removePhoto?: boolean;
  }) {
    const user = getStoredUser();
    const formData = new FormData();
    if (user?.id) formData.append('user_id', String(user.id));
    if (user?.email) formData.append('email', user.email);
    if (params.file) formData.append('photo', params.file);
    if (params.name !== undefined) formData.append('name', params.name);
    if (params.phone !== undefined) formData.append('phone', params.phone);
    if (params.bio !== undefined) formData.append('bio', params.bio);
    if (params.removePhoto) formData.append('remove_photo', '1');

    const { data } = await apiClient.post<ApiResponse<{ avatar_url?: string }>>(
      'auth/upload_profile.php',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    const newAvatar = resolveMediaUrl(data.data?.avatar_url);
    if (user && (newAvatar !== null || params.removePhoto)) {
      setStoredUser({
        ...user,
        avatar_url: params.removePhoto ? null : newAvatar,
      });
    }
    return data;
  },
};
