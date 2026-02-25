import {NavLink} from "react-router"
import {Link } from "react-router"

export default function(){
    return(
        <header className="main-header">
            <Link to="/">
                <nav className="navbar">
                    <ul className="nav-options">
                        <li className="left-option"><a href="">Conceptos Programación Web</a></li>
                        <li><a href="">Lenguajes HTML/CSS</a></li>
                        <li><a href="">Páginas Dinámicas con Java</a></li>
                        <li><a href="">Frontend</a></li>
                        <li><a href="">Backend</a></li>
                        <li><a href="">Autenticacion/Autorizacion</a></li>
                    </ul>
                    <div>
                        <img src="Logo-UNA.png" className="Logo-UNA"/>
                    </div>
                </nav>
            </Link>
        </header>
    )
}