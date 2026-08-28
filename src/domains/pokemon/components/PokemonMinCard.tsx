import { Link } from "react-router";
import type { PokemonMini } from "@domains-pokemon/types/pokemon.types";

interface PokemonCardProps {
    pokemon: PokemonMini;
}

export const PokemonMinCard = ({ pokemon }: PokemonCardProps) => {
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${pokemon.id}.png`;

    return (
        <article className="relative rounded-xl border border-slate-600 px-4">
            <Link to={`/pokemon/${pokemon.id}`}>
                <div className="flex flex-row justify-between items-center">
                    <span className="text-lg text-gray-300">
                        #{pokemon.id.toString().padStart(3, '0')}
                    </span>
                    <span className="text-lg text-white capitalize">
                        {pokemon.name}
                    </span>
                    <div className="flex flex-col justify-center items-center">
                        <img src={imgUrl} alt={pokemon.name} className="w-12 h-12 object-contain" />
                    </div>
                </div>
            </Link>
        </article>
    )

}