export function PokemonDetailSkeleton() {
    return (
        <article className="rounded-2xl bg-slate-700 p-8 shadow">
            <div className="grid gap-8 md:grid-cols-2">
                <div className="flex items-center justify-center">
                    <div className="h-80 w-80 animate-pulse rounded-2xl bg-slate-600" />
                </div>
                <div>
                    <div className="mb-2 h-5 w-12 animate-pulse rounded bg-slate-600" />
                    <div className="mb-6 h-10 w-48 animate-pulse rounded bg-slate-600" />
                    <div className="mb-2 h-7 w-20 animate-pulse rounded bg-slate-600" />
                    <div className="flex gap-2">
                        <div className="h-7 w-20 animate-pulse rounded-full bg-slate-600" />
                        <div className="h-7 w-20 animate-pulse rounded-full bg-slate-600" />
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div>
                            <div className="mb-2 h-4 w-14 animate-pulse rounded bg-slate-600" />
                            <div className="h-6 w-10 animate-pulse rounded bg-slate-600" />
                        </div>
                        <div>
                            <div className="mb-2 h-4 w-14 animate-pulse rounded bg-slate-600" />

                            <div className="h-6 w-10 animate-pulse rounded bg-slate-600" />
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}