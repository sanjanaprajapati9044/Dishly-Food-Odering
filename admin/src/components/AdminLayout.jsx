import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { RiAddCircleLine, RiMenuLine, RiCloseLine } from "react-icons/ri";
import { FaListUl, FaFirstOrder } from "react-icons/fa";
import Swal from 'sweetalert2'

import {toast} from 'react-toastify'
const navItems = [
  { to: "/", label: "Add Items", icon: <RiAddCircleLine /> },
  { to: "/list", label: "List Items", icon: <FaListUl /> },
  { to: "/orders", label: "Orders", icon: <FaFirstOrder /> },
];

const AdminLayout = ({ children }) => {
  const [open, setOpen] = useState(false);
  
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout!"
    }).then((result) => {
      if (result.isConfirmed) Swal.fire({
        title: "Logout!",
        text: "Logout successfully.",
        icon: "success"
      });
      if(result.isConfirmed){
        localStorage.removeItem('token');
        window.location.href='/login'
      }
    })
  }
  return (
    
<div className="h-screen w-full flex flex-col overflow-hidden bg-[#f8f9fc]">

  {/* Header */}
  <header className="h-[72px] shrink-0 flex items-center justify-between px-4 sm:px-8 bg-white border-b border-gray-200 shadow-sm relative z-50">

    <div className="flex items-center gap-4">
      <button
        onClick={() => setOpen((p) => !p)}
        className="md:hidden text-2xl text-gray-700 hover:text-amber-600 transition"
        aria-label="Toggle menu"
      >
        {open ? <RiCloseLine /> : <RiMenuLine />}
      </button>

      <img
        src="/logo.png"
        alt="logo"
        className="h-10 w-auto object-contain"
      />

      <span className="text-xs sm:text-sm font-semibold bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full border border-amber-200 tracking-wide">
        Admin Panel
      </span>
    </div>

    <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
      <span className="h-2 w-2 rounded-full bg-green-500"></span>
      Admin Dashboard
    </div>

  </header>

  <div className="flex flex-1 overflow-hidden relative">

    {/* Mobile Overlay */}
    {open && (
      <div
        onClick={() => setOpen(false)}
        className="fixed inset-0 top-[72px] bg-black/40 backdrop-blur-[2px] z-30 md:hidden"
      />
    )}

    {/* Sidebar */}
    <aside
      className={`fixed md:static top-[72px] bottom-0 left-0 z-40
      w-64 shrink-0 bg-white border-r border-gray-200
      px-4 py-7 transition-transform duration-300 ease-in-out
      ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
    >

      <div className="mb-7 px-3">
        <p className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
          Main Menu
        </p>
      </div>

      <ul className="flex flex-col gap-2 text-[15px] font-medium">

        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `w-full px-4 py-3 rounded-xl flex items-center gap-3
                transition-all duration-200
                ${
                  isActive
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                    : "text-gray-600 hover:bg-amber-50 hover:text-amber-700"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          </li>
        ))}

      </ul>

      {/* Sidebar Bottom */}
      <div className="absolute bottom-6 left-4 right-4">
        <div className="rounded-xl bg-amber-50 border border-amber-400 p-4">
         <button className="text-xl text-center w-full" onClick={handleLogout}>Logout</button>
        </div>
      </div>

    </aside>

    {/* Main Content */}
    <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 lg:p-8 [scrollbar-width:thin]">

      <div className="w-full min-h-full">
        {children}
      </div>

    </main>

  </div>
</div>

  );
};

export default AdminLayout;