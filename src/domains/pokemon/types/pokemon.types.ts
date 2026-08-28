export interface PokemonListItem {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
}

export interface Pokemon {
    id: number;
    name: string;
    url: string;
}

export interface PokemonPage {
    count: number
    pokemons: Pokemon[]
}

export interface PokemonMini {
    id: number;
    name: string;
}

export interface PokemonType {
    slot: number
    type: {
        name: string
        url: string
    }
}

export interface PokemonStat {
    base_stat: number
    effort: number
    stat: {
        name: string
        url: string
    }
}

export interface PokemonAbility {
    ability: {
        name: string
        url: string
    }
    is_hidden: boolean
    slot: number
}

export interface PokemonDetail {
    id: number
    name: string
    height: number
    weight: number
    types: PokemonType[]
    stats: PokemonStat[]
    abilities: PokemonAbility[]
    sprites: {
        other: {
            ['official-artwork']: {
                front_default: string | null
            }
        }
    }
}