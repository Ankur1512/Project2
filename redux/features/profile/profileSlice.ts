import {
    createSlice,
} from '@reduxjs/toolkit';

import {
    fetchProfile,
    updateProfile,
} from './profileThunk';


interface ProfileState {
    profile: any;
    loading: boolean;
    error: string | null;
}

const initialState: ProfileState = {
    profile: null,
    loading: false,
    error: null,
};

const profileSlice = createSlice({

    name: 'profile',

    initialState,

    reducers: {},

    extraReducers: (builder) => {

        builder

            // 🔥 FETCH PROFILE
            .addCase(
                fetchProfile.pending,
                (state) => {

                    state.loading = true;
                }
            )

            .addCase(
                fetchProfile.fulfilled,
                (state, action) => {

                    state.loading = false;

                    state.profile =
                        action.payload;

                    console.log(
                        '✅ PROFILE STORED IN REDUX'
                    );
                }
            )

            .addCase(
                fetchProfile.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error =
                        action.payload as string;
                }
            )


            // 🔥 UPDATE PROFILE
            .addCase(
                updateProfile.pending,
                (state) => {

                    state.loading = true;
                }
            )

            .addCase(
                updateProfile.fulfilled,
                (state, action) => {

                    state.loading = false;

                    state.profile =
                        action.payload;

                    console.log(
                        '✅ PROFILE UPDATED IN REDUX'
                    );
                }
            )

            .addCase(
                updateProfile.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error =
                        action.payload as string;
                }
            );
    },
});

export default profileSlice.reducer;