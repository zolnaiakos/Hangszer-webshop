import logo from '../assets/logotemp.png'
import { NavLink } from 'react-router-dom'

export default function Homepage(){
    return(
        <nav className='navbar navbar-expand-lg bg-light'>
            <div className='container-fluid'>
                <div className='navbar-header'>
                    <a className='navbar-brand' href=''>
                        <img src={logo} alt='' width='300' height='45'/>
                    </a>
                </div>
                <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#mainMenu' aria-expanded='false'>
                    <span className='navbar-toggler-icon'></span>
                </button>
                <div className='collapse navbar-collapse' id='mainMenu'>
                <ul className='navbar-nav ms-auto menu-items'>
                    <li className='active nav-item'><NavLink to='/' className='nav-link'>Főoldal</NavLink></li>
                    <li className='nav-item'><NavLink to='/termekek' className='nav-link'>Termékek</NavLink></li>
                    <li className='nav-item'><NavLink to='/kapcsolat' className='nav-link'>Kapcsolat</NavLink></li>
                </ul>
                <div className='d-flex gap-2 ms-auto button-section'>
                    <button className='btn btn-outline-secondary btn-light'><NavLink to='/regisztracio' className='nav-link'>Regisztráció</NavLink></button>
                    <button className='btn btn-dark navbar-btn'><NavLink to='/bejelentkezes' className='nav-link'>Bejelentkezés</NavLink></button>
                </div>
                </div>
            </div>
        </nav>
    )
}