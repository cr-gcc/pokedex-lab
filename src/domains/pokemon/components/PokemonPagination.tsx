interface PokemonPaginationProps {
    currentPage: number
    totalPages: number
    onPrevPage: () => void
    onNextPage: () => void
}

export function PokemonPagination({
    currentPage,
    totalPages,
    onPrevPage,
    onNextPage,
}: PokemonPaginationProps) {
    return (
        <div className="flex justify-center items-center mt-4">
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
                <button
                    onClick={onPrevPage}
                    disabled={currentPage === 1}
                    className="cursor-pointer bg-slate-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Previous
                </button>
                <div className="flex justify-center items-center">
                    <span className="text-center text-lg text-white">
                        Página {currentPage} de {totalPages}
                    </span>
                </div>
                <button
                    onClick={onNextPage}
                    disabled={currentPage === totalPages}
                    className="cursor-pointer bg-slate-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            </div>
        </div>
    )
}