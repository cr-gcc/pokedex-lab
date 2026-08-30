import pokemonBg from '@/assets/images/banners/pokemon_wp.png';
import { RegisterForm } from '@domains-auth/components/RegisterForm';

export function RegisterPage() {
    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
            style={{ backgroundImage: `url(${pokemonBg})` }}
        >
            <div className="absolute inset-0 bg-black/40"></div>
            <RegisterForm />
        </div>
    )
}
