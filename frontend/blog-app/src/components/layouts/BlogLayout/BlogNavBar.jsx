
import React, { useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"
import { Link } from "react-router-dom";
import { LuSearch } from "react-icons/lu";
import { BLOG_NAVBAR_DATA } from '../../../utils/data';
import Logo from '../../../assets/logo.svg'
import SideMenu from '../SideMenu';

// Hamesha phele export karo phir yaaha lao

/* Understand openSideMenu ,setOpenSideMenu ,activeMenu*/
const BlogNavBar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const [openSearchBar, setOpenSearchBar] = useState(false);
  return (
    <>
      <div className='bg-amber-400 flex flex-row  justify-between border-gray-500/50 backdrop-blur-[2px] py-4 px-7 sticky'>
        <div className='container flex items-center gap-5 '>
          <div className='flex items-center gap-5 '>
            <button className="block lg:hidden text-black -mt-1" onClick={() => {
              setOpenSideMenu(!openSideMenu);
            }}>
              {openSideMenu ? (
                <HiOutlineX className="text-2xl" />
              ) : (
                <HiOutlineMenu className="text-2xl" />
              )}
            </button>
            <Link to='/'>
              <img src={Logo} alt="logo" className='h-[48px] md:h-[48px]' />
            </Link>
          </div>
        </div>
        <nav className='hidden md:flex items-center gap-8'>
          <ul className='flex gap-8'>
            {BLOG_NAVBAR_DATA.map((item, index) => {
              if (item?.onlySideMenu) return null; // better to return null instead of nothing

              return (
                <li
                  key={item.id}  // <-- key goes here on the outer element
                  className="text-[15px] text-black font-medium list-none relative group cursor-pointer">
                  <Link to={item.path}>{item.label}</Link>
                  {/* Uncomment this if you want the underline span */}
                  <span className={`absolute inset-x-0 bottom-0 h-[2px] bg-sky-500 transition-all duration-300 origin-left
          ${index === 0 ? "scale-x-100" : "scale-x-0"} group-hover:scale-x-100`}></span>
                </li>
              );
            })}
          </ul>

        </nav>

        <div className='flex items-center gap-6'>
          <button className='hover:text-sky-500 cursor-pointer' onClick={() => setOpenSearchBar(true)}>
            <LuSearch className='text-[22px]'></LuSearch>
          </button>

          <button
            className='flex items-center justify-center gap-3 bg-linear-to-r from-sky-500 to-cyan-400 text-xs md:text-sm font-semibold px-5 md:px-7 py-2 rounded-[4px] hover:bg-black hover:text-white transition-colors cursor-pointer hover:shadow-2xl hover:shadow-cyan-200'
            onClick={() => setOpenAuthForm(true)}>
            SignIn/SignUp
          </button>

          {openSideMenu && (
            <div className="fixed top-[61px] -ml-4 bg-white">
              <SideMenu activeMenu={activeMenu} isBlogMenu /> {/* DEfault direct likho to true hota h */}
            </div>
          )}

        </div>
      </div>
    </>
  )
}

export default BlogNavBar