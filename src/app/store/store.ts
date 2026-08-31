import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import { pokemonApi } from '@domains-pokemon/api/pokemonApi';
import favoritesReducer from '@/domains/pokemon/features/favorites/favoritesSlice';
import authReducer from '@/domains/auth/feautures/session/authSlice';

const storage = {
    getItem: (key: string) => Promise.resolve(window.localStorage.getItem(key)),
    setItem: (key: string, value: string) => {
        window.localStorage.setItem(key, value);
        return Promise.resolve(value);
    },
    removeItem: (key: string) => {
        window.localStorage.removeItem(key);
        return Promise.resolve();
    },
};

/* Favorites */
const favoritesPersistConfig = {
    key: 'favorites',
    storage
}
const persistedFavoritesReducer = persistReducer(favoritesPersistConfig, favoritesReducer);

/* Auth */
const authPersistConfig = {
    key: 'auth',
    storage,
}
const persistedAuthReducer = persistReducer(authPersistConfig, authReducer);

export const store = configureStore({
    reducer: {
        /*  Pokemons */
        // RTK Query: Cache
        [pokemonApi.reducerPath]: pokemonApi.reducer,
        // Redux Toolkit: Logic
        favorites: persistedFavoritesReducer,
        /*  Users */
        auth: persistedAuthReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(pokemonApi.middleware),
})

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
