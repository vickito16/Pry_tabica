import { Link } from "react-router-dom";
export default function NavBar(){
    return(
        <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">MY GOTIC</h1>
            <div className="space-x-4">
                <Link to="/">INICIO</Link>
                <Link to="/cart">Tus Goticas</Link>
            </div>
        </nav>
    );
}