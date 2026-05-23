import { getProfileApi, updateProfileApi } from '@/redux/services/profileService';
import {
    createAsyncThunk,
} from '@reduxjs/toolkit';


// 🔥 FETCH PROFILE
export const fetchProfile =
    createAsyncThunk(

        'profile/fetchProfile',

        async (_, { rejectWithValue }) => {

            try {

                const response =
                    await getProfileApi();

                console.log(
                    '✅ PROFILE FETCH SUCCESS:',
                    response
                );

                return response;

            } catch (error: any) {

                console.log(
                    '❌ PROFILE FETCH ERROR:',
                    error.response?.data || error
                );

                return rejectWithValue(
                    error.response?.data ||
                    error.message
                );
            }
        }
    );


// 🔥 UPDATE PROFILE
export const updateProfile =
    createAsyncThunk(

        'profile/updateProfile',

        async (
            profileData: any,
            { rejectWithValue }
        ) => {

            try {

                console.log(
                    '🔥 SENDING PROFILE DATA:',
                    profileData
                );

                const response =
                    await updateProfileApi(
                        profileData
                    );

                console.log(
                    '✅ PROFILE UPDATED:',
                    response
                );

                return response;

            } catch (error: any) {

                console.log(
                    '❌ PROFILE UPDATE ERROR:',
                    error.response?.data || error
                );

                return rejectWithValue(
                    error.response?.data ||
                    error.message
                );
            }
        }
    );