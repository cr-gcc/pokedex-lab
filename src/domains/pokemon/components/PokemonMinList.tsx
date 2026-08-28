import { PokemonMinCard } from '@domains-pokemon/components/PokemonMinCard'
import type { PokemonMini } from '@domains-pokemon/types/pokemon.types'

export interface PokemonMinListProps {
    pokemons: PokemonMini[]
}

export function PokemonMinList({ pokemons }: PokemonMinListProps) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {pokemons.map((pokemon) => (
                <PokemonMinCard key={pokemon.id} pokemon={pokemon} />
            ))}
        </div>
    )

}