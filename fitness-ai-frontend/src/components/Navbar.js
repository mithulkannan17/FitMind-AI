import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaDumbbell, FaHome, FaUtensils, FaChartLine } from 'react-icons/fa';

const Navbar = () => {
    const { user } = useAuth();

    const firstName = user?.first_name || '';
    const lastName = user?.last_name || '';
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

    const activeLinkStyle = "flex items-center px-4 py-2 rounded-full bg-white bg-opacity-20 font-medium transition";
    const inactiveLinkStyle = "flex items-center px-4 py-2 rounded-full hover:bg-white hover:bg-opacity-20 font-medium transition";

    return (
        <header className="bg-gradient-to-r from-primary to-accent text-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white p-2 rounded-lg">
                            <FaDumbbell className="text-primary text-xl" />
                        </div>
                        <h1 className="text-2xl font-bold">FitMind AI</h1>
                    </div>
                    <nav className="hidden md:flex space-x-2 items-center">
                        <NavLink to="/" className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}>
                            <FaHome className="mr-2" /> Dashboard
                        </NavLink>


                        <NavLink to="/training" className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}>
                            <FaDumbbell className="mr-2" /> Training
                        </NavLink>

                        <NavLink to="/nutrition" className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}>
                            <FaUtensils className="mr-2" /> Nutrition
                        </NavLink>
                        <NavLink to="/performance" className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}>
                            <FaChartLine className="mr-2" /> Performance
                        </NavLink>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <Link to="/profile" className="relative" title="View Profile">
                            <div className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-full border-2 border-white/50 font-bold">
                                {initials || '...'}
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;