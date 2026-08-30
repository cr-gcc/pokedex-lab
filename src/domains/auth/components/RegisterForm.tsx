import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema, type RegisterFormValues } from "../schemas/register.schema"
import { Link } from "react-router"

export function RegisterForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
    })

    function onSubmit(data: RegisterFormValues) {
        console.log(data)
    }

    return (
        <div className="relative w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 z-10">
            <div className="text-center mb-8">
                <h1 className="text-5xl text-white mb-2">Crear Cuenta</h1>
                <p className="text-indigo-200 text-md">Únete y comienza tu aventura Pokémon</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="name">
                        Nombre
                    </label>
                    <input
                        id="name"
                        type="text"
                        {...register('name')}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="Tu nombre"
                    />
                    {errors.name?.message && (
                        <p className="text-red-800 text-md mt-2 text-center">
                            {errors.name.message}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="email">
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register('email')}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="tu@correo.com"
                    />
                    {errors.email?.message && (
                        <p className="text-red-800 text-md mt-2 text-center">
                            {errors.email.message}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        type="password"
                        {...register('password')}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="••••••••"
                    />
                    {errors.password?.message && (
                        <p className="text-red-800 text-md mt-2 text-center">
                            {errors.password.message}
                        </p>
                    )}
                </div>
                <div>
                    <label className="block text-md font-medium text-indigo-100 mb-2" htmlFor="confirmPassword">
                        Confirmar contraseña
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        {...register('confirmPassword')}
                        className="w-full text-md px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                        placeholder="••••••••"
                    />
                    {errors.confirmPassword?.message && (
                        <p className="text-red-800 text-md mt-2 text-center">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>
                <button
                    type="submit"
                    className="w-full cursor-pointer bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-600 hover:to-rose-600 text-white font-semibold py-2 px-4 rounded-xl shadow-lg hover:shadow-red-600/30 transition-all duration-300 transform"
                >
                    Crear Cuenta
                </button>
                <div className="flex items-center justify-center">
                    <p className="text-md text-indigo-300">
                        ¿Ya tienes una cuenta?{' '}
                        <Link to="/login" className="text-white hover:text-indigo-200 font-semibold transition-colors">
                            Inicia sesión
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    )
}
