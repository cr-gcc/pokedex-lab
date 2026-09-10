import pokemonBg from '@/assets/images/banners/pokemon_wp.png';
import { RegisterForm } from '@domains-auth/components/RegisterForm';
import { Analytics } from "@vercel/analytics/react"

export function RegisterPage() {
    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
            style={{ backgroundImage: `url(${pokemonBg})` }}
        >
            <Analytics />
            <div className="absolute inset-0 bg-black/40"></div>
            <RegisterForm />
        </div>
    )
}
