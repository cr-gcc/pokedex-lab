import { Link } from "react-router";

export function AboutPage() {
    return (
        <>
            <div className='mb-2'>
                <Link to="/" className="text-slate-200 hover:underline">
                    Regresar
                </Link>
            </div>
            <div className='mb-2'>
                <h1 className='text-6xl text-yellow-400 capitalize'>La App</h1>
            </div>
            <div className='mb-2'>
                <p className='text-slate-300 text-lg'>Esta app es un ejemplo de cómo usar Redux Toolkit con React.</p>
            </div>
        </>
    )
}