import { Link } from 'react-router'
import { useAppSelector } from '@/app/store/hooks'
import { selectFavorites } from '@domains-pokemon/features/favorites/favoritesSelectors'
import { PokemonFavoritesTable } from '@domains-pokemon/components/PokemonFavoritesTable'

function FavoritesPage() {
    const favorites = useAppSelector(selectFavorites)
    return (
        <>
            <div className='mb-2'>
                <Link to="/" className="text-slate-200 hover:underline">
                    Regresar
                </Link>
            </div>
            <div className='mb-2'>
                <h1 className='text-6xl text-yellow-400 capitalize'>Favoritos</h1>
            </div>
            {favorites.length === 0 ? (
                <div className="text-center">
                    <h3 className="text-slate-300 text-2xl">No tienes pokémons favoritos.</h3>
                </div>
            ) : (
                <div className='bg-slate-700 rounded-2xl p-4 w-full'>
                    {/*<PokemonMinList pokemons={favorites} />*/}
                    <PokemonFavoritesTable pokemons={favorites} />
                </div>
            )}
        </>
    )
}

export default FavoritesPage