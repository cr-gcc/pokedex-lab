import { Link } from "react-router";

export function AboutPage() {
    return (
        <>
            <div className='mb-2'>
                <Link to="/" className="text-slate-200 hover:underline">
                    Regresar
                </Link>
            </div>
            <div className='mb-4'>
                <h1 className='text-6xl text-yellow-400 capitalize'>La App</h1>
            </div>
            <div className='bg-slate-700 rounded-2xl px-4 pb-4 pt-2 w-full'>
                <p className='text-slate-300 text-lg leading-relaxed mb-6 pt-2'>
                    Aplicación web de busqueda, detalle y gestión de pokémones construida con el stack moderno de{' '}
                    <span className='text-yellow-400 font-semibold'>React 19</span>, demuestra arquitectura escalable, estado global persistente y consumo
                    de API real en un dominio concreto y funcional.
                </p>
                <h2 className='text-lg font-semibold text-yellow-300 mb-3 flex items-center gap-2'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    Lo que resuelve
                </h2>
                <ul className='text-slate-300 space-y-2 list-disc list-inside text-lg mb-6'>
                    <li>Arquitectura escalable con <span className="text-slate-100 font-semibold">Feature-Sliced Design</span>: dominios desacoplados, fácil de extender.</li>
                    <li>Estado global persistente con <span className="text-slate-100 font-semibold">Redux Persist</span>: favoritos sobreviven al cierre del navegador.</li>
                    <li>Formularios robustos con <span className="text-slate-100 font-semibold">React Hook Form + Zod</span>: validación tipada en tiempo real.</li>
                    <li>Routing declarativo con <span className="text-slate-100 font-semibold">React Router v8</span>: navegación limpia sin recargas.</li>
                    <li>Integración con REST API externa (<span className="text-slate-100 font-semibold">PokéAPI</span>) con tipado estricto en TypeScript.</li>
                </ul>
                <h2 className='text-lg font-semibold text-slate-200 mb-3'>Stack tecnológico</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 w-full'>
                    {/* React */}
                    <a href="https://reactjs.org/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-cyan-500 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" className='w-8 h-8 text-cyan-400 shrink-0' fill="currentColor">
                            <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                            <g stroke="currentColor" strokeWidth="1" fill="none">
                                <ellipse rx="11" ry="4.2" />
                                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                            </g>
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>React 19</p>
                            <p className='text-slate-400 text-sm'>UI Library</p>
                        </div>
                    </a>

                    {/* Redux Toolkit */}
                    <a href="https://redux-toolkit.js.org/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-purple-500 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-purple-400 shrink-0' fill="currentColor">
                            <path d="M16.634 16.504c.87-.075 1.543-.84 1.5-1.754-.043-.914-.796-1.648-1.709-1.648h-.061a1.71 1.71 0 0 0-1.648 1.769c.043.463.23.85.503 1.129-1.057 2.09-2.66 3.627-5.07 4.91-1.625.87-3.32 1.192-5.015.955-1.39-.199-2.48-.83-3.168-1.89-.988-1.55-1.088-3.227-.3-4.883.578-1.208 1.48-2.09 2.031-2.48a9.777 9.777 0 0 1-.578-1.881c-4.591 3.323-4.118 7.81-2.735 9.95 1.039 1.598 3.168 2.59 5.49 2.59.63 0 1.27-.075 1.9-.224 4.066-.786 7.15-3.168 8.86-6.543zm5.08-3.981c-2.418-2.84-5.975-4.405-10.043-4.405h-.524c-.27-.578-.863-.987-1.546-.987h-.06c-.943 0-1.695.778-1.648 1.721.042.914.796 1.648 1.709 1.648h.06c.715 0 1.323-.45 1.587-1.082h.572c2.408 0 4.688.695 6.752 2.07 1.587 1.037 2.723 2.394 3.383 4.019.548 1.307.524 2.59-.06 3.684-.9 1.648-2.408 2.544-4.403 2.544-1.284 0-2.52-.39-3.145-.678-.43.378-.9.717-1.43 1.01.79.414 2.49 1.072 4.436 1.072 1.99 0 3.865-.615 5.278-1.726 1.593-1.267 2.475-3.158 2.396-5.18.011-.815-.18-2.167-1.314-3.51z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>Redux Toolkit</p>
                            <p className='text-slate-400 text-sm'>State Management</p>
                        </div>
                    </a>

                    {/* TypeScript */}
                    <a href="https://www.typescriptlang.org/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-blue-500 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-blue-400 shrink-0' fill="currentColor">
                            <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zM17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H2.25V9.938z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>TypeScript</p>
                            <p className='text-slate-400 text-sm'>Type Safety</p>
                        </div>
                    </a>

                    {/* Tailwind CSS */}
                    <a href="https://tailwindcss.com/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-teal-500 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-teal-400 shrink-0' fill="currentColor">
                            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>Tailwind CSS v4</p>
                            <p className='text-slate-400 text-sm'>Styling</p>
                        </div>
                    </a>

                    {/* React Router */}
                    <a href="https://reactrouter.com/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-red-400 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-red-400 shrink-0' fill="currentColor">
                            <path d="M12.118 5.466a2.306 2.306 0 0 0-.623.08c-1.53.423-2.374 2.163-2.35 3.76.024 1.055-.007 8.332-.007 8.332L12 19.21l2.862-1.572V9.306c0-1.917-.811-3.165-2.744-3.84z" />
                            <path d="M12 0C5.373 0 0 5.372 0 12c0 6.628 5.372 12 12 12 6.627 0 12-5.372 12-12 0-6.628-5.373-12-12-12zm5.448 16.997l-5.4 2.967-5.4-2.967V9.306c0-2.035.87-4.04 2.625-4.877a5.89 5.89 0 0 1 2.775-.631c1.158 0 2.258.336 3.168.915C16.452 5.73 17.448 7.548 17.448 9.306v7.691z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>React Router v8</p>
                            <p className='text-slate-400 text-sm'>Routing</p>
                        </div>
                    </a>

                    {/* Vite */}
                    <a href="https://vitejs.dev/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-violet-400 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-violet-400 shrink-0' fill="currentColor">
                            <path d="M23.49 3.19 13.14 21.44a.73.73 0 0 1-1.27 0L1.52 3.19a.74.74 0 0 1 .75-1.09l10.72 1.85 10.74-1.85a.74.74 0 0 1 .76 1.09z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>Vite</p>
                            <p className='text-slate-400 text-sm'>Build Tool</p>
                        </div>
                    </a>

                    {/* Zod + React Hook Form */}
                    <a href="https://zod.dev/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-emerald-400 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-emerald-400 shrink-0' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4" />
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>Zod + RHF</p>
                            <p className='text-slate-400 text-sm'>Validación</p>
                        </div>
                    </a>

                    {/* Redux Persist */}
                    <a href="https://redux-toolkit.js.org/usage/persisting-state" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-orange-400 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-orange-400 shrink-0' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                            <polyline points="17 21 17 13 7 13 7 21" />
                            <polyline points="7 3 7 8 15 8" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>Redux Persist</p>
                            <p className='text-slate-400 text-sm'>Persistencia local</p>
                        </div>
                    </a>

                    {/* PokéAPI */}
                    <a href="https://pokeapi.co/" target="_blank" className='flex items-center gap-3 bg-slate-700/60 border border-slate-600 rounded-xl p-3 hover:border-yellow-400 transition-colors cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-8 h-8 text-yellow-400 shrink-0' fill="currentColor">
                            <path d="M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0zm0 2a10 10 0 0 1 9.95 9H15a3 3 0 0 0-3-3 3 3 0 0 0-3 3H2.05A10 10 0 0 1 12 2zm0 20a10 10 0 0 1-9.95-9H9a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6.95A10 10 0 0 1 12 22zm0-9a1 1 0 0 1-1-1 1 1 0 0 1 1-1 1 1 0 0 1 1 1 1 1 0 0 1-1 1z" />
                        </svg>
                        <div>
                            <p className='text-white text-lg font-medium'>PokéAPI</p>
                            <p className='text-slate-400 text-sm'>REST API</p>
                        </div>
                    </a>
                </div>
            </div>
        </>
    )
}