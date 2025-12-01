export const Card = ({ id, name, defaultImgUri, types = [] })=>{
    return (
        <article className="bg-white/90 border border-gray-200 rounded-xl shadow-md p-3 w-44 hover:scale-[1.03] transition-transform">
            <div className="w-full flex justify-center">
                <div className="bg-red-600 rounded-full p-2 pokeball-mini">
                    <img src={defaultImgUri} alt={name} className="w-24 h-24 object-contain" />
                </div>
            </div>
            <h3 className="mt-2 text-center font-semibold text-lg truncate">{name}</h3>
            <div className="mt-2 flex justify-center gap-2">
                {types.map(t=>(
                    <span key={t} className="text-xs px-2 py-1 rounded-full border">{t}</span>
                ))}
            </div>
        </article>
    )
}