import { Link, useNavigate } from 'react-router'
import { DropdownButton } from '@/components/ui/DropdownButton'
import pokebolaLogo from '@/assets/images/logos/pokebola_logo.png'

export function Header() {
    const navigate = useNavigate()
    return (
        <header className="bg-slate-900">
            <div className="mx-auto flex h-20 items-center gap-8 px-4 sm:px-6 lg:px-8">
                <Link to="/" className="block">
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
                            <li>
                                <Link to="/favorites" className="text-[#c85048] transition hover:text-[#a82028]"> Favoritos </Link>
                            </li>
                            <li>
                                <DropdownButton
                                    label="Usuario"
                                    className="cursor-pointer text-[#c85048] transition hover:text-[#a82028]"
                                    options={[
                                        {
                                            label: 'Login',
                                            onClick: () => navigate('/login')
                                        },
                                        {
                                            label: 'Registro',
                                            onClick: () => navigate('/register')
                                        }
                                    ]}
                                />
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}