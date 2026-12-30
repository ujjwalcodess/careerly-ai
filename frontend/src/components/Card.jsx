function Card({ title, description, image, action }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-cyan-500">
      <div className="text-cyan-400">{image}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-slate-400">{description}</p>
      {action}
    </div>
  )
}

export default Card
