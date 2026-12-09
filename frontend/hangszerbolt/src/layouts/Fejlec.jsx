import logo from '../assets/logotemp.png'

export default function Fejlec(){
    return(
        <nav className="navigation-menu">
        <ul>
            <li className="logo">
                <img src={logo} alt="" width="300" height="55"/>
            </li>
            <div className="top-menu">
                <li>
                   <a href="">Főoldal</a>
                </li>
                <li>
                    <a href="">Termékek</a>
                </li>
                <li>
                    <a href="">Kapcsolat</a>
                </li>
            </div>
            <div className="reg-and-log-button-section">
                <button className="reg-button">Regisztráció</button>
                <button className="log-button">Bejelentkezés</button>
            </div>
        </ul>
    </nav>
    )
}