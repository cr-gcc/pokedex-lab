import type { RootState } from '@app/store/store'

export const selectFavorites = (state: RootState) => state.favorites.items

export const selectIsFavorite = (pokemonId: number) => (state: RootState) =>
    state.favorites.items.some((pokemon) => pokemon.id === pokemonId)

export const selectFavoriteCount = (state: RootState) => state.favorites.items.length