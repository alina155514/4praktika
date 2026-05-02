import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Расписание дня</h1>

            <nav className="nav">
                 <Link to="/" className="nav1">Задачи</Link>  
                 <Link to="/about" className="nav1">О приложении</Link>
            </nav>
            
        </header>
    )
}
export default Header