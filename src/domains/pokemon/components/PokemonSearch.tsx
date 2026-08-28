interface Props {
    value: string;
    onChange: (value: string) => void;
}

export function PokemonSearch({ value, onChange }: Props) {
    return (
        <div className="mx-auto max-w-3xl relative z-20 -mt-14 mb-8 px-4">
            <input
                type="text"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Buscar Pokémon..."
                className="w-full rounded-2xl border-1 border-slate-800 bg-slate-700 text-white px-6 pt-1.25 pb-2 outline-none shadow-2xl focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all text-xl placeholder-slate-400"
            />
        </div>
    )
}