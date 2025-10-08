import React from 'react'
import '/.naveg.css'

const BarraNaveg = () => {
    return (
        <nav className='barra'>
            <div className='barra-container'></div>
                <h1 className='barra-logo'>SuperNova News</h1>
                <ul className='barra-links'>
                    <li><a href="#menu" className="navbar-link">Menu</a></li>
                    <li><a href="#noticias" className="navbar-link">Notícias</a></li>
                    <li><a href="#mobile" className="navbar-link">Mobile</a></li>
                    <li><a href="#console" className="navbar-link">Console</a></li>


                </ul>
        </nav>
);
};

export default BarraNaveg;