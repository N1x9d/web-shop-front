import React from 'react';
import ReactDOM from 'react-dom/client';

const HomeButton = () => {
    if (window.location.pathname !== "/home")
        return(<li className="nav-item"><a className="nav-link active" aria-current="page" href="/home">Home</a></li> );
     else return (<li className="nav-item"><a className="nav-link" aria-current="page" href="/">Home</a></li>)
}
export default HomeButton;