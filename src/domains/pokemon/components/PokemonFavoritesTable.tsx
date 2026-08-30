import type { PokemonMini } from '@domains-pokemon/types/pokemon.types'

export interface PokemonTableProps {
    pokemons: PokemonMini[]
}

export function PokemonFavoritesTable({ pokemons }: PokemonTableProps) {

    return (
        <div className="rounded-xl border border-slate-600 px-4 pt-2 pb-3 overflow-x-auto">
            <table className="min-w-full text-left">
                <thead className="border-b border-slate-600">
                    <tr className="text-blue-500">
                        <th className="p-2">#</th>
                        <th className="p-2">ID Lista</th>
                        <th className="p-2">Nombre</th>
                        <th className="p-2">Imagen</th>
                        <th className="p-2">Acción</th>
                    </tr>
                </thead>
                <tbody className="text-blue-300">
                    {pokemons.map((pokemon, index) => (
                        <tr key={pokemon.id}>
                            <td className="p-2">{index + 1}</td>
                            <td className="p-2">{pokemon.id}</td>
                            <td className="p-2 capitalize">{pokemon.name}</td>
                            <td className="p-2">
                                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${pokemon.id}.png`} alt={pokemon.name} className="w-12 h-12 object-contain" />
                            </td>
                            <td className="p-2">
                                <button className="text-red-400 hover:underline">
                                    Quitar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
