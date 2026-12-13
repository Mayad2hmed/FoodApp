
import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function PublicLayout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
      <Link to="/">Home</Link>
<Link to="/auth/login">Login</Link>
<Link to="/auth/register">Register</Link>

         
         
       
      </nav>

      <main className="container-fluid">
        <Outlet />
      </main>
    </>
  );
}
