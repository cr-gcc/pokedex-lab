import type { Pokemon } from '@domains-pokemon/types/pokemon.types'
import { PokemonCard } from '@domains-pokemon/components/PokemonCard'

interface PokemonListProps {
    pokemons: Pokemon[]
}

export function PokemonList({ pokemons }: PokemonListProps) {
    return (
        <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pokemons.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                />
            ))}
        </section>
    )
}