import { Link } from 'react-router-dom'

export default function NoEncontrado({ mensaje = 'La página que buscas no existe.' }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-7xl font-extrabold text-lima-oscuro">404</p>
      <h1 className="mt-4 text-2xl font-bold">Página no encontrada</h1>
      <p className="mt-2 text-zinc-600">{mensaje}</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white">Volver a entrenamientos</Link>
    </div>
  )
}
