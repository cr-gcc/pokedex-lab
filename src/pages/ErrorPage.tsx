import { Analytics } from "@vercel/analytics/react"
import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router';
import pokemonBg from '@/assets/images/banners/pokemon_wp.png';

export function ErrorPage() {
    const error = useRouteError();
    const navigate = useNavigate();

    let statusCode = 404;
    let title = 'Página no encontrada';
    let description = 'La página que buscas no existe o fue movida a otra dirección.';

    if (isRouteErrorResponse(error)) {
        statusCode = error.status;
        if (error.status === 404) {
            title = 'Página no encontrada';
            description = 'La página que buscas no existe o fue movida a otra dirección.';
        } else if (error.status === 403) {
            title = 'Acceso denegado';
            description = 'No tienes permiso para acceder a esta página.';
        } else if (error.status === 401) {
            title = 'No autorizado';
            description = 'Debes iniciar sesión para ver esta página.';
        } else {
            statusCode = error.status;
            title = 'Algo salió mal';
            description = 'Ocurrió un error inesperado. Por favor, intenta de nuevo más tarde.';
        }
    } else if (error instanceof Error) {
        statusCode = 500;
        title = 'Error inesperado';
        description = error.message || 'Ocurrió un error inesperado. Por favor, intenta de nuevo más tarde.';
    }

    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
            style={{ backgroundImage: `url(${pokemonBg})` }}
        >
            <Analytics />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-white/20 z-10 text-center">
                <div className="relative mb-6">
                    <div className="text-5xl font-bold text-white/20 tabular-nums mt-1">
                        Error {statusCode}
                    </div>
                </div>
                <h1 className="text-4xl text-white mb-3">{title}</h1>
                <p className="text-indigo-200 text-md mb-8 leading-relaxed">{description}</p>
                <div className="flex items-center gap-3 mb-8">
                    <div className="flex-1 h-px bg-white/10" />
                    <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-600" />
                        <span className="w-2 h-2 rounded-full bg-white/30" />
                        <span className="w-2 h-2 rounded-full bg-white/30" />
                    </div>
                    <div className="flex-1 h-px bg-white/10" />
                </div>
                <div className="flex flex-col gap-3">
                    <button
                        id="error-go-home"
                        onClick={() => navigate('/')}
                        className="w-full cursor-pointer bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-red-600/40 transition-all duration-300"
                    >
                        Ir al inicio
                    </button>
                    <button
                        id="error-go-back"
                        onClick={() => navigate(-1)}
                        className="w-full cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 text-indigo-200 hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300"
                    >
                        Volver atrás
                    </button>
                </div>
            </div>
        </div>
    );
}
