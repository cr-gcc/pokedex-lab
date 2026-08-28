import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import { pokemonApi } from '@domains-pokemon/api/pokemonApi';
import favoritesReducer from '@/domains/pokemon/features/favorites/favoritesSlice';

// Custom storage wrapper to avoid Vite module resolution issues with redux-persist/lib/storage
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

const favoritesPersistConfig = {
    key: 'favorites',
    storage
}

const persistedFavoritesReducer = persistReducer(favoritesPersistConfig, favoritesReducer);

export const store = configureStore({
    reducer: {
        /*  Pokemons */
        // RTK Query: Cache
        [pokemonApi.reducerPath]: pokemonApi.reducer,
        // Redux Toolkit: Logic
        favorites: persistedFavoritesReducer,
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
