import {
    createSlice
} from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

const initialState = {
    user: null,
    token: "",
    refreshToken: "",
    isAuthenticate: false,
    roles: [],
};

export const auth = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        // authentification 
        loginUser(state, action) {
            state.token = "";
            state.user = null;
            state.isAuthenticate = false;
            state.roles = [];
            const loginRequest = action.payload;
            state.user = loginRequest.userDTO;
            state.token = loginRequest.accessToken;
            state.refreshToken = loginRequest.refreshToken || ""; 
            state.isAuthenticate = true;
            
        },


        //Mettre à jour le token
        updateToken(state, action) {
            state.token = "";
            state.isAuthenticate = false;
            const loginRequest = action.payload;

            state.token = loginRequest.token;
            state.refreshToken = loginRequest.refreshToken;
            state.isAuthenticate = true;
        },

        
        // authentification 
        resetAuthData(state) {
            state.user = null;
            state.token = '';
            state.isAuthenticate = false;
            state.refreshToken = '';
        },

        // authentification 
        checkAuthenticate(state) {
            let statut = false;
            if (state.token) {
                const decodedToken = jwtDecode(state.token);
                const currentDate = new Date().getTime() / 1000; // Convertir la date actuelle en secondes 
                if ((decodedToken.exp < currentDate) && !state.refreshToken) {
                    // Le token a expiré
                    statut = false;
                } else {
                    statut = true
                }
            } else {
                statut = false;
            }

            state.isAuthenticate = statut;

            if (!statut) {
                state.user = null;
                state.token = "";
                state.isAuthenticate = false;
                state.refreshToken = '';
            }

            // redirect to dashboard         
        },
    },
});

export const {
    loginUser,
    checkAuthenticate,
    resetAuthData,
    updateToken
} = auth.actions;

export default auth.reducer;