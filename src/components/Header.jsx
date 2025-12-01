import { Link } from "react-router";
export const Header = ( { title = "Pokédex — Mario M." } )=>{
    return (
        <header className="p-4 flex items-center justify-between pokedex-header">
            <div className="flex items-center gap-4">
                <div className="pokeball w-12 h-12" aria-hidden></div>
                <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
            </div>
            <nav>
                <ul className="flex gap-2 items-center">
                    <li><Link to="/" className="nav-link">Inicio</Link></li>
                    <li><Link to="/about" className="nav-link">Acerca</Link></li>
                </ul>
            </nav>
        </header>
    );
}