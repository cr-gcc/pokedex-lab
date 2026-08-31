import { Link } from 'react-router'
import { useAppSelector } from '@/app/store/hooks'
import { selectIsAuthenticated } from '@/domains/auth/feautures/session/authSelectors'
import pokemonLogo from '@/assets/images/logos/pokemon_logo.png'

export function Footer() {
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const goToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="bg-slate-950 text-base">
            <div className="relative mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:pt-24">
                <div className="absolute end-4 top-4 sm:end-6 sm:top-6 lg:end-8 lg:top-8">
                    <button
                        type='button'
                        onClick={goToTop}
                        className="cursor-pointer inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#c85048] text-white shadow-sm transition hover:bg-[#c85048]/80 sm:h-10 sm:w-10 lg:h-14 lg:w-14"
                    >
                        <span className="sr-only">Back to top</span>
                        <i className="fa-solid fa-chevron-up leading-none" aria-hidden="true"></i>
                    </button>
                </div>
                <div className="lg:flex lg:items-end lg:justify-between">
                    <div>
                        <Link to="/">
                            <div className="flex justify-center lg:justify-start">
                                <img src={pokemonLogo} alt="Logo Pokemon" className="w-auto h-16" />
                            </div>
                        </Link>
                        <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-300 lg:text-left">
                            Pokemon Traiding Cards
                        </p>
                        <p className="mx-auto mt-3 max-w-md text-center leading-relaxed text-gray-300 lg:text-left">
                            Página demo de Pokemón Trading Cards, para simulacion de coleccionismo, compra y venta de cartas pokemon. Los datos son obtenidos desde la API de{" "}
                            <Link to="https://pokeapi.co/" target='_blank' className='text-[#c85048] transition hover:text-[#a82028]'>PokeAPI</Link>
                        </p>
                    </div>
                    <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:mt-0 lg:justify-end lg:gap-12">
                        <li>
                            <Link
                                to="/about"
                                onClick={goToTop}
                                className="text-[#c85048] transition hover:text-[#a82028]">
                                La App
                            </Link>
                        </li>

                        <li>
                            {isAuthenticated && (
                                <Link
                                    to="/favorites"
                                    onClick={goToTop}
                                    className="text-[#c85048] transition hover:text-[#a82028]"
                                >
                                    Favoritos
                                </Link>
                            )}
                        </li>
                    </ul>
                </div>
                <p className="mt-12 text-center text-gray-500 lg:text-right">
                    <span className='text-gray-200'>Made with ❤️ by </span> <Link to="https://github.com/cr-gcc" className="text-[#a82028] transition hover:text-white"> @cr-gcc </Link>
                    <br />
                    Copyright &copy; 2026. All rights reserved.
                </p>
            </div>
        </footer>
    )
}