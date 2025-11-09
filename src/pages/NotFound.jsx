import React from 'react'
import { useRouteError } from 'react-router-dom'; 
import { Link } from 'react-router-dom';

const NotFound = () => {
    const error = useRouteError();
    console.error(error);
    
  return (
    <div>
        <h1>404</h1>
        <p>Pagina no encontrada</p>
        <p>{error.statusText || error.message}</p>
        <Link to="/">Regresar al inicio</Link>
    </div>
  )
}

export default NotFound