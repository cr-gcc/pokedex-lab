import { Link } from "react-router";
import type { Pokemon } from "@domains-pokemon/types/pokemon.types";
import { addFavorite, removeFavorite } from "@/domains/pokemon/features/favorites/favoritesSlice";
import { useAppDispatch, useAppSelector } from "@app/store/hooks";
import { selectIsFavorite } from "@/domains/pokemon/features/favorites/favoritesSelectors";

interface PokemonCardProps {
    pokemon: Pokemon;
}

export const PokemonCard = ({ pokemon }: PokemonCardProps) => {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector(selectIsFavorite(pokemon.id));
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${pokemon.id}.png`;

    function handleFavorite() {
        if (isFavorite) {
            dispatch(removeFavorite(pokemon.id));
            return;
        }

        dispatch(
            addFavorite({
                id: pokemon.id,
                name: pokemon.name
            })
        );
    }

    return (
        <article className="relative rounded-xl border border-slate-600 px-4 pt-1 pb-2">
            <Link to={`/pokemon/${pokemon.id}`}>
                <div className="flex justify-center items-center">
                    <img src={imgUrl} alt={pokemon.name} className="w-40 h-40 object-contain" />
                </div>
                <span className="text-sm text-gray-300">
                    #{pokemon.id.toString().padStart(3, '0')}
                </span>
                <h3 className="text-2xl text-white capitalize">
                    {pokemon.name}
                </h3>
            </Link>
            <div className="flex justify-between items-center">
                <div></div>
                <button
                    type="button"
                    onClick={handleFavorite}
                    className="text-3xl cursor-pointer text-red-400"
                    aria-label={
                        isFavorite
                            ? `Quitar ${pokemon.name} de favoritos`
                            : `Agregar ${pokemon.name} a favoritos`
                    }
                >
                    {isFavorite ? '♥' : '♡'}
                </button>
            </div>
        </article>
    );
};
