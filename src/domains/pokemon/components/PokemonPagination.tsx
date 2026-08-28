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
            <div className="grid grid-cols-3 gap-4 w-auto max-w-sm">
                <button
                    onClick={onPrevPage}
                    disabled={currentPage === 1}
                    className="cursor-pointer bg-slate-600 text-white w-10 h-10 flex items-center justify-center rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <i className="fa-solid fa-chevron-left"></i>
                </button>
                <div className="flex justify-center items-center">
                    <span className="text-center text-lg text-white">
                        {currentPage} / {totalPages}
                    </span>
                </div>
                <button
                    onClick={onNextPage}
                    disabled={currentPage === totalPages}
                    className="cursor-pointer bg-slate-600 text-white w-10 h-10 flex items-center justify-center rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <i className="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </div>
    )
}