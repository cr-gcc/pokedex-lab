import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface FavoritePokemon {
    id: number
    name: string
}

interface FavoritesState {
    items: FavoritePokemon[]
}

const initialState: FavoritesState = {
    items: [],
}

const favoritesSlice = createSlice({
    name: 'favorites',

    initialState,

    reducers: {
        addFavorite: (
            state,
            action: PayloadAction<FavoritePokemon>,
        ) => {
            const alreadyExists = state.items.some(
                (pokemon) => pokemon.id === action.payload.id,
            )

            if (!alreadyExists) {
                state.items.push(action.payload)
            }
        },

        removeFavorite: (
            state,
            action: PayloadAction<number>,
        ) => {
            state.items = state.items.filter(
                (pokemon) => pokemon.id !== action.payload,
            )
        },
    },
})

export const {
    addFavorite,
    removeFavorite,
} = favoritesSlice.actions

export default favoritesSlice.reducer