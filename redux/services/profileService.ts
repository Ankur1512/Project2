import apiClient from './apiClient'

// 🔥 GET PROFILE
export const getProfileApi = async () => {
    const response = await apiClient.get(
        '/me'
    );

    return response.data;
};

// 🔥 UPDATE PROFILE
export const updateProfile = async (
    token: string,
    profileData: any
) => {

    const response = await apiClient.post(
        '/auth/sync',
        profileData,

        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};