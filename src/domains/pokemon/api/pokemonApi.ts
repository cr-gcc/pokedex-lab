import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getPokemonId } from "@domains-pokemon/utils/getPokemonId";
import type {
    PokemonDetail,
    PokemonListResponse,
    PokemonPage
} from "../types/pokemon.types";

export const pokemonApi = createApi({
    reducerPath: 'pokemonApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
    endpoints: (builder) => ({

        // Get a list of pokemons
        getPokemonList: builder.query<PokemonPage, number>({
            query: (page) => {
                const limit = 20;
                const offset = (page - 1) * limit;
                return `pokemon?limit=${limit}&offset=${offset}`;
            },
            transformResponse: (response: PokemonListResponse): PokemonPage => {
                return {
                    count: response.count,
                    pokemons: response.results.map((pokemon) => ({
                        id: getPokemonId(pokemon.url),
                        name: pokemon.name,
                        url: pokemon.url,
                    })),
                };
            },
        }),

        // Get a pokemon detail
        getPokemonDetail: builder.query<PokemonDetail, string>({
            query: (id: string) => `pokemon/${id}`,
        }),
    }),
});

export const {
    useGetPokemonListQuery,
    useGetPokemonDetailQuery
} = pokemonApi;