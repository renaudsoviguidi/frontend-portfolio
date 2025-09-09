import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authReducer from './providers/authSlice';
import storage from 'redux-persist/lib/storage';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import { persistReducer, persistStore } from 'redux-persist';

// Configuration de stockage
const persistConfig = {
  key: 'root',
  storage,
  stateReconciler: autoMergeLevel2,
}

// Déclaration des reducers
const rootReducer = combineReducers({
  auth: authReducer,
})

// Sauvegarde persistante
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Création du store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // utile pour redux-persist
    }),
})

export const persistor = persistStore(store)
