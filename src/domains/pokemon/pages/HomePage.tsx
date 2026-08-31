import { useState } from "react"
import { useSearchParams } from 'react-router'
import { useGetPokemonListQuery } from "@domains-pokemon/api/pokemonApi"
import { SplashScreenLoading } from "@components/ui/SplashScreenLoading"
import { GeneralError } from "@components/ui/GeneralError"
import { PokemonHero } from "@domains-pokemon/components/PokemonHero"
import { PokemonSearch } from "@domains-pokemon/components/PokemonSearch"
import { PokemonList } from "@domains-pokemon/components/PokemonList"
import { PokemonPagination } from "@domains-pokemon/components/PokemonPagination"

export function HomePage() {
    const [search, setSearch] = useState('');
    const [searchParams, setSearchParams] = useSearchParams()
    //const [page, setPage] = useState(1);
    const page = Number(
        searchParams.get('page') ?? 1
    )
    const {
        data,
        isLoading,
        isFetching,
        isError
    } = useGetPokemonListQuery(page);

    const pokemons = data?.pokemons || [];

    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    const totalPages = data
        ? Math.ceil(data.count / 20)
        : 0

    const handlePrevPage = () => {
        if (page > 1) {
            setSearchParams({ page: String(page - 1) })
        }
    }

    const handleNextPage = () => {
        if (page < totalPages) {
            setSearchParams({ page: String(page + 1) })
        }
    }

    return (
        <>
            <PokemonHero />
            <PokemonSearch value={search} onChange={setSearch} />
            <div className="bg-slate-700 rounded-2xl p-4">
                {
                    !isLoading && !isError &&
                    <>
                        <PokemonList pokemons={filteredPokemons} />
                        <PokemonPagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPrevPage={handlePrevPage}
                            onNextPage={handleNextPage}
                        />
                    </>
                }
                {(isLoading || isFetching) && <SplashScreenLoading />}
                {isError && <GeneralError />}
            </div>
        </>
    )
}