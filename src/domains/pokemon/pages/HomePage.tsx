import { useState } from "react"
import { useGetPokemonListQuery } from "@domains-pokemon/api/pokemonApi"
import { GeneralLoading } from "@components/ui/GeneralLoading"
import { GeneralError } from "@components/ui/GeneralError"
import { PokemonHero } from "@domains-pokemon/components/PokemonHero"
import { PokemonSearch } from "@domains-pokemon/components/PokemonSearch"
import { PokemonList } from "@domains-pokemon/components/PokemonList"
import { PokemonPagination } from "@domains-pokemon/components/PokemonPagination"

export function HomePage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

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
        setPage((prevPage) => prevPage - 1);
    }

    const handleNextPage = () => {
        setPage((prevPage) => prevPage + 1);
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
                {(isLoading || isFetching) && <GeneralLoading />}
                {isError && <GeneralError />}
            </div>
        </>
    )
}