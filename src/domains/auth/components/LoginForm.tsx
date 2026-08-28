import { useState } from "react"

export function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <div className="relative w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 z-10">
            <div className="text-center mb-8">
                <h1 className="text-5xl text-white mb-2">Bienvenido</h1>
                <p className="text-indigo-200 text-md">Por favor, inicia sesión en tu cuenta</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="email">
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="tu@correo.com"
                        required
                    />
                </div>
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="••••••••"
                        required
                    />
                </div>
                <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-white/20 text-indigo-500 focus:ring-indigo-500 bg-white/5"
                        />
                        <span className="ml-2 text-sm text-indigo-200">Recordarme</span>
                    </label>
                    <a href="#" className="text-sm text-indigo-300 hover:text-indigo-200 transition-colors">
                        ¿Olvidaste tu contraseña?
                    </a>
                </div>
                <button
                    type="submit"
                    className="w-full cursor-pointer bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-600 hover:to-rose-600 text-white font-semibold py-2 px-4 rounded-xl shadow-lg hover:shadow-red-600/30 transition-all duration-300 transform"
                >
                    Iniciar Sesión
                </button>
            </form>
        </div>
    )
}