
import React, { useState } from 'react'
import Logo from '../images/Logo.png'
import { RiMenuFoldLine } from '@remixicon/react'
import { RiCloseLine } from '@remixicon/react'
import { NavLink } from 'react-router'

const Navbar = () => {

    const [IsOpen, setIsOpen] = useState(false)
    return (
        <>
            <section className='flex justify-between items-center px-6 md:px-15 py-4 md:py-5'>
                <div>
                    <NavLink to={'/'}>
                        <img src={Logo} alt="" />
                    </NavLink>
                </div>

                <div className='lg:flex hidden gap-8 text-lg'>
                    <NavLink to={'/freelandingpage'}>Free Landing Pages</NavLink>
                    <NavLink to={'/features'}>Fertures</NavLink>
                    <NavLink to={'/services'}>Services</NavLink>
                    <NavLink to={'/pricing'}>Pricing</NavLink>
                    <NavLink to={'/contact'}>Contact</NavLink>
                </div>

                <div className='flex gap-7 md:gap-8 text-lg items-center'>
                    <NavLink to={'/browserassets'} className='hidden md:block'>Browser Assest</NavLink>

                    <NavLink to={'/register'} className='bg-cyan-700 px-4 py-1.5 rounded-full text-white cursor-pointer hover:opacity-85'>Sign Up</NavLink>

                    {/* {user ? (
                        <button className='bg-red-500 px-4 py-2 rounded-full text-white text-center cursor-pointer'>Logout</button>
                    ) : (
                        <NavLink to='/register' className='bg-cyan-700 px-4 py-2 rounded-full text-white text-center cursor-pointer hover:opacity-80'>Sign Up</NavLink>
                    )} */}
                    <button onClick={() => setIsOpen(!IsOpen)}
                        className='block md:hidden cursor-pointer'
                    ><RiMenuFoldLine /></button>
                </div>

                {IsOpen && (
                    <div className='fixed top-0 right-0 h-full w-60 bg-white shadow-xl z-50 flex flex-col gap-6 px-8 pt-16 text-lg lg:hidden'>
                        <button onClick={() => setIsOpen(false)} className='absolute top-4 right-4 cursor-pointer'>
                            <RiCloseLine size={32} />
                        </button>
                        <NavLink to={'/freelandingpage'} className='hover:opacity-60 cursor-pointer'>Free Landing Pages</NavLink>
                        <NavLink to={'/features'} className='hover:opacity-60 cursor-pointer'>Features</NavLink>
                        <NavLink to={'/services'} className='hover:opacity-60 cursor-pointer'>Services</NavLink>
                        <NavLink to={'/pricing'} className='hover:opacity-60 cursor-pointer'>Pricing</NavLink>
                        <NavLink to={'/contact'} className='hover:opacity-60 cursor-pointer'>Contact</NavLink>
                        <NavLink to={'/browserassets'} className='hover:opacity-60 cursor-pointer'>Browse Assets</NavLink>
                        <NavLink to={'/register'} className='bg-cyan-700 px-4 py-2 rounded-full text-white text-center cursor-pointer hover:opacity-80'> Sign Up</NavLink>
                    </div>
                )}
            </section>
        </>
    )
}

export default Navbar
