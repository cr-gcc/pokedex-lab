import heroImage from '@/assets/images/hero/pokemon_hero.png';

export const PokemonHero = () => {
    return (
        <div
            className='mt-4 mb-8 rounded-3xl overflow-hidden relative min-h-[400px] flex flex-col justify-center items-center text-center p-8 shadow-2xl'
            style={{
                backgroundImage: `url(${heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'top',
            }}
        >
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className="relative z-10 max-w-3xl">
                <h1 className='text-6xl md:text-7xl text-yellow-400 font-semibold capitalize drop-shadow-lg mb-4'>
                    Pokémon Trading Card
                </h1>
                <p className='text-slate-100 text-xl md:text-2xl mt-1 font-medium drop-shadow-md'>
                    ¡Elige un Pokémon para comenzar y coleccionalos todos!
                </p>
            </div>
        </div>
    );
};
