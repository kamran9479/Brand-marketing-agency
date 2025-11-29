import { Link, NavLink } from "react-router-dom";

const Navbar = () => {

    const navOption =
        <div className="space-y-3 font-bold inset-0 backdrop-blur md:space-y-0 md:flex md:space-x-4">
            <li>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `shadow-md border px-4 py-2 rounded-md transition 
         ${isActive ? "border-b-2 shadow-slate-200 text-white" : "text-gray-300 hover:bg-gray-700"}`
                    }
                >
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/services"
                    className={({ isActive }) =>
                        `shadow-md border  px-4 py-2 rounded-md transition 
         ${isActive ? " text-white shadow-slate-200" : "text-gray-300 hover:bg-gray-700"}`
                    }
                >
                    Services
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/portfolio"
                    className={({ isActive }) =>
                        `shadow-md border  px-4 py-2 rounded-md transition 
         ${isActive ? "shadow-slate-200 text-white" : "text-gray-300 hover:bg-gray-700"}`
                    }
                >
                    Portfolio
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        `shadow-md border  px-4 py-2 rounded-md transition 
         ${isActive ? "shadow-slate-200 text-white" : "text-gray-300 hover:bg-gray-700"}`
                    }
                >
                    About
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/review"
                    className={({ isActive }) =>
                        `shadow-md border  px-4 py-2 rounded-md transition 
         ${isActive ? "shadow-slate-200 text-white" : "text-gray-300 hover:bg-gray-700"}`
                    }
                >
                    Review
                </NavLink>
            </li>
        </div>


    return (
        <navbar className="flex items-start py-6 max-w-screen-xl bg-neutral md:items-center shadow-sm shadow-slate-500 md:mb-1">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-lg h-64 w-64 dropdown-content">
                        {navOption}
                    </ul>
                </div>
                <a className="btn btn-ghost text-lg md:text-xl">Brand Marketing Agency</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-lg menu-horizontal px-1">
                    {navOption}
                </ul>
            </div>
            <div className="hidden md:navbar-end">

                <button className="btn btn-lg rounded-md bg-[linear-gradient(264deg,_#df8908_-5.09%,_#b415ff_102.06%)]"><a>Sign Up</a></button>


            </div>
        </navbar>
    );
};

export default Navbar;