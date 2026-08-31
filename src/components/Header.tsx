import { useState } from 'react'
import { useDispatch } from "react-redux"
import { useAppSelector } from "@app/store/hooks"
import { logout } from "@/domains/auth/features/session/authSlice"
import { selectIsAuthenticated, selectUser } from '@/domains/auth/features/session/authSelectors'
import { Link, useNavigate } from 'react-router'
import { DropdownButton } from '@/components/ui/DropdownButton'
import { ProfileModal } from '@/domains/auth/components/ProfileModal'
import pokebolaLogo from '@/assets/images/logos/pokebola_logo.png'
import pokedexLogo from '@/assets/images/logos/pokedex.png'

export function Header() {
    /*Redux store*/
    const dispatch = useDispatch()
    /*Router*/
    const navigate = useNavigate()
    /*Selectors*/
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const user = useAppSelector(selectUser)
    /*Local state*/
    const [mobileOpen, setMobileOpen] = useState(false)
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    /*Closures*/
    function closeMobile() {
        setMobileOpen(false)
    }

    function mobileNavigate(path: string) {
        navigate(path)
        closeMobile()
    }

    function handleLogout() {
        dispatch(logout())
    }

    function handleProfile() {
        setIsProfileOpen(true)
    }

    return (
        <>
            {/* Desktop nav */}
            <header className="bg-slate-900 relative z-40">
                <div className="mx-auto flex h-20 items-center gap-8 px-4 sm:px-6 lg:px-8">
                    <Link to="/" className="block" onClick={closeMobile}>
                        <span className="sr-only">Home</span>
                        <img src={pokebolaLogo} alt="Logo Pokemon" className="w-12 h-12" />
                    </Link>
                    <div className="flex flex-1 items-center justify-end gap-4">
                        <nav aria-label="Global" className="hidden md:block">
                            <ul className="flex items-center gap-6 text-lg">
                                <li>
                                    <Link to="/" className="text-[#c85048] transition hover:text-[#a82028]"> Home </Link>
                                </li>
                                <li>
                                    <Link to="/about" className="text-[#c85048] transition hover:text-[#a82028]"> La App </Link>
                                </li>
                                {isAuthenticated && (
                                    <li>
                                        <Link to="/favorites" className="text-[#c85048] transition hover:text-[#a82028]"> Favoritos </Link>
                                    </li>
                                )}
                                <li>
                                    <DropdownButton
                                        label={user?.username ?? 'Usuario'}
                                        className="cursor-pointer text-[#c85048] transition hover:text-[#a82028]"
                                        options={[
                                            !isAuthenticated && {
                                                label: 'Login',
                                                iconClassName: "fa-solid fa-right-to-bracket",
                                                onClick: () => { navigate('/login') }
                                            },
                                            !isAuthenticated && {
                                                label: 'Registro',
                                                iconClassName: "fa-solid fa-user-plus",
                                                onClick: () => { navigate('/register') }
                                            },
                                            isAuthenticated && {
                                                label: 'Mi Perfil',
                                                iconClassName: "fa-solid fa-user",
                                                onClick: () => { handleProfile() }
                                            },
                                            isAuthenticated && {
                                                label: 'Logout',
                                                iconClassName: "fa-solid fa-right-to-bracket",
                                                onClick: () => { handleLogout() }
                                            }
                                        ].filter(Boolean) as { label: string; iconClassName?: string; onClick: () => void }[]}
                                    />
                                </li>
                            </ul>
                        </nav>

                        {/* Hamburger button — mobile only */}
                        <button
                            id="mobile-menu-toggle"
                            aria-label="Abrir menú"
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-drawer"
                            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-md focus:outline-none"
                            onClick={() => setMobileOpen(prev => !prev)}
                        >
                            <span
                                className={`block h-0.5 w-6 bg-[#c85048] transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
                            />
                            <span
                                className={`block h-0.5 w-6 bg-[#c85048] transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`}
                            />
                            <span
                                className={`block h-0.5 w-6 bg-[#c85048] transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
                            />
                        </button>
                    </div>
                </div>
            </header>
            {/* Mobile drawer backdrop */}
            <div
                className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={closeMobile}
                aria-hidden="true"
            />
            <nav
                id="mobile-drawer"
                aria-label="Menú móvil"
                className={`fixed top-0 right-0 z-50 h-full w-72 bg-slate-900 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Drawer header */}
                <div className="flex items-center justify-between px-6 h-20 border-b border-slate-700">
                    <img src={pokedexLogo} alt="Logo Pokemon" className="w-10 h-10" />
                    <button
                        aria-label="Cerrar menú"
                        onClick={closeMobile}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <i className="fa-solid fa-xmark text-2xl" aria-hidden="true" />
                    </button>
                </div>
                {/* Drawer links */}
                <div className="px-6 py-3 border-b border-slate-700">
                    <h3 className='text-blue-400 text-xl'>Hola {user?.username ? user.username : 'Invitado'}!</h3>
                </div>
                <ul className="flex flex-col px-6 py-3 gap-2 text-lg flex-1">
                    <li>
                        <Link
                            to="/"
                            onClick={closeMobile}
                            className="flex items-center gap-3 py-2 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                        >
                            <i className="fa-solid fa-house w-5 text-center" aria-hidden="true" />
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/about"
                            onClick={closeMobile}
                            className="flex items-center gap-3 py-2 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                        >
                            <i className="fa-solid fa-circle-info w-5 text-center" aria-hidden="true" />
                            La App
                        </Link>
                    </li>
                    {isAuthenticated && (
                        <li>
                            <Link
                                to="/favorites"
                                onClick={closeMobile}
                                className="flex items-center gap-3 py-2 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                            >
                                <i className="fa-solid fa-heart w-5 text-center" aria-hidden="true" />
                                Favoritos
                            </Link>
                        </li>
                    )}
                    <li className="mt-auto pt-6 border-t border-slate-700">
                        <p className="text-slate-500 text-sm uppercase tracking-widest mb-3 px-4">Cuenta</p>
                        {!isAuthenticated && (
                            <button
                                onClick={() => mobileNavigate('/login')}
                                className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                            >
                                <i className="fa-solid fa-right-to-bracket w-5 text-center" aria-hidden="true" />
                                Login
                            </button>
                        )}
                        {!isAuthenticated && (
                            <button
                                onClick={() => mobileNavigate('/register')}
                                className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                            >
                                <i className="fa-solid fa-user-plus w-5 text-center" aria-hidden="true" />
                                Registro
                            </button>
                        )}
                        {isAuthenticated && (
                            <button
                                onClick={() => handleProfile()}
                                className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                            >
                                <i className="fa-solid fa-user w-5 text-center" aria-hidden="true" />
                                Mi Perfil
                            </button>
                        )}
                        {isAuthenticated && (
                            <button
                                onClick={() => handleLogout()}
                                className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-[#c85048] hover:bg-slate-800 transition-colors"
                            >
                                <i className="fa-solid fa-right-to-bracket w-5 text-center" aria-hidden="true" />
                                Logout
                            </button>
                        )}
                    </li>
                </ul>
            </nav>

            <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

        </>
    )
}
