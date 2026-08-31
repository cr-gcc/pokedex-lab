import { useEffect, useState } from "react"
import { Link, useParams } from 'react-router'
import { skipToken } from '@reduxjs/toolkit/query'
import { useGetPokemonDetailQuery } from '@domains-pokemon/api/pokemonApi'
import { PokemonDetailSkeleton } from '@domains-pokemon/components/PokemonDetailSkeleton'
import { GeneralError } from "@/components/ui/GeneralError"

export function PokemonDetailPage() {
    const [delayFinished, setDelayFinished] = useState(false)
    const { id } = useParams()
    const {
        data: pokemon,
        isLoading,
        isError
    } = useGetPokemonDetailQuery(id ?? skipToken)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDelayFinished(true)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <div className='mb-4'>
                <Link to="/" className="text-slate-200 hover:underline">
                    Regresar
                </Link>
            </div>
            {isError && <GeneralError />}
            {!isError && !isLoading && delayFinished && !pokemon && (
                <h1 className="mb-3 text-4xl text-white">
                    Pokémon no encontrado
                </h1>
            )}
            {!isError && (isLoading || !delayFinished) && (
                <PokemonDetailSkeleton />
            )}
            {!isError && !isLoading && delayFinished && pokemon && (
                <article className="rounded-2xl bg-slate-700 p-8 shadow">
                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="flex items-center justify-center">
                            <img
                                src={
                                    pokemon.sprites.other['official-artwork']
                                        .front_default ?? ''
                                }
                                alt={pokemon.name}
                                className="max-h-80 object-contain"
                            />
                        </div>
                        <div>
                            <span className="text-md text-gray-400 mb-2">
                                #{pokemon.id.toString().padStart(3, '0')}
                            </span>
                            <h2 className="text-slate-200 text-4xl font-semibold capitalize mb-6">
                                {pokemon.name}
                            </h2>
                            <h3 className="text-slate-300 text-2xl font-semibold capitalize mb-2">Tipo</h3>
                            <div className="flex gap-2">
                                {pokemon.types.map(({ type }) => (
                                    <span
                                        key={type.name}
                                        className="rounded-full bg-gray-200 px-3 py-1 text-sm capitalize"
                                    >
                                        {type.name}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-slate-400 text-sm">
                                        Altura
                                    </p>
                                    <p className="text-slate-200 text-base">
                                        {pokemon.height}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm">
                                        Peso
                                    </p>
                                    <p className="text-slate-200 text-base">
                                        {pokemon.weight}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            )}
        </>
    )
}