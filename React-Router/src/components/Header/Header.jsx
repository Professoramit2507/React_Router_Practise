import React from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import Home from '../Home/Home';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h1>This is Header!!</h1>
            {/* <Outlet>
                <Home></Home>
            </Outlet> */}
            <nav>
                {/* <a href="/">Home</a>
                <a href="/Phone">Phone</a>
                <a href="/Laptop">Laptop</a> */}

               {/* <NavLink to="/">Home</NavLink>
               <NavLink to="/Phone">Phone</NavLink>
               <NavLink to="/Laptop">Laptop</NavLink> */}
               <NavLink to="/">Home</NavLink>
               <NavLink to="/Phone">Phone</NavLink>
               <NavLink to="/Laptop">Laptop</NavLink>
               <NavLink to="/Users">Users</NavLink>
                
            </nav>
        </div>
    );
};

export default Header;