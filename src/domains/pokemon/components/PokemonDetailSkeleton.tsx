export function PokemonDetailSkeleton() {
    return (
        <article className="rounded-2xl bg-slate-700 p-8 shadow">
            <div className="grid gap-8 md:grid-cols-2">
                {/* Imagen — misma celda que el <img max-h-80 object-contain> */}
                <div className="flex items-center justify-center">
                    <div className="h-80 w-full max-w-80 animate-pulse rounded-2xl bg-slate-600" />
                </div>

                {/* Info — misma estructura que el bloque de texto */}
                <div>
                    {/* #xxx  — text-md text-gray-400 mb-2 */}
                    <div className="mb-2 h-5 w-12 animate-pulse rounded bg-slate-600" />

                    {/* nombre — text-4xl font-semibold mb-6 */}
                    <div className="mb-6 h-10 w-48 animate-pulse rounded bg-slate-600 md:w-56" />

                    {/* "Tipo" — text-2xl font-semibold mb-2 */}
                    <div className="mb-2 h-7 w-16 animate-pulse rounded bg-slate-600" />

                    {/* type badges — rounded-full px-3 py-1 text-sm */}
                    <div className="flex gap-2">
                        <div className="h-7 w-20 animate-pulse rounded-full bg-slate-600" />
                        <div className="h-7 w-20 animate-pulse rounded-full bg-slate-600" />
                    </div>

                    {/* stats grid — mt-8 grid grid-cols-2 gap-4 */}
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div>
                            {/* label text-sm */}
                            <div className="mb-1 h-4 w-14 animate-pulse rounded bg-slate-600" />
                            {/* value text-base */}
                            <div className="h-5 w-10 animate-pulse rounded bg-slate-600" />
                        </div>
                        <div>
                            <div className="mb-1 h-4 w-14 animate-pulse rounded bg-slate-600" />
                            <div className="h-5 w-10 animate-pulse rounded bg-slate-600" />
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}