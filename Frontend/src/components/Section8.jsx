
import React from 'react'
import Logo from '../images/Logo.png'
import { RiFacebookFill } from '@remixicon/react'
import { RiTwitterFill } from '@remixicon/react'
import { RiLinkedinFill } from '@remixicon/react'
import { NavLink } from 'react-router'

const Section8 = () => {
    return (
        <section className='w-full max-w-full h-full max-h-full px-8 md:px-40 flex flex-col md:flex-row justify-between md:gap-50 pb-5 md:pb-15'>

            <div className='flex flex-col md:flex-row md:gap-25 md:w-[50%]'>
                <div className='flex flex-col gap-6'>
                    <img className='w-fit' src={Logo} alt="" />

                    <p className='text-xl md:text-lg text-gray-500'>Big, small, online, offline, local. Size doesn't  matter. We work on diverse projects for top  brands as well as for cool startups.</p>
                    <div className='flex gap-5'>
                        <RiFacebookFill size={32} />
                        <RiTwitterFill size={32} />
                        <RiLinkedinFill size={32} />
                    </div>
                </div>

                <div className='flex flex-col gap-5 md:gap-9'>
                    <div>
                        <h1 className='whitespace-nowrap md:text-gray-500 text-gray-800 text-2xl 
                        md:text-sm font-bold md:font-semibold mt-5 md:mt-0'>Help Menu</h1>
                    </div>
                    <div className='flex flex-col gap-2 font-bold text-[16px] text-gray-500 
                    md:text-gray-700'>
                        <NavLink className='hover:opacity-70'>About</NavLink>
                        <NavLink className='hover:opacity-70'>Features</NavLink>
                        <NavLink className='hover:opacity-70'>Works</NavLink>
                        <NavLink className='hover:opacity-70'>Careers</NavLink>
                    </div>
                </div>
            </div>

            <div className='flex flex-col md:flex-row md:gap-40 md:w-[50%] font-bold text-[16px] 
            text-gray-700 gap-2'>

                <div className='flex flex-col gap-5 md:gap-9'>
                    <div>
                        <h1 className='whitespace-nowrap md:text-gray-500 text-gray-800 text-2xl 
                        md:text-sm font-bold md:font-semibold mt-5 md:mt-0'>Supports</h1>
                    </div>
                    <div className='flex flex-col gap-2 font-bold text-[16px] text-gray-500 
                    md:text-gray-700'>
                        <NavLink className='hover:opacity-70'>Contact</NavLink>
                        <NavLink className='hover:opacity-70'>Help & Support</NavLink>
                        <NavLink className='hover:opacity-70'>Privicy Policy</NavLink>
                        <NavLink className='hover:opacity-70'>Terms & Condition</NavLink>
                    </div>
                </div>

                <div className='flex flex-col gap-5 md:gap-9'>
                    <div>
                        <h1 className='whitespace-nowrap md:text-gray-500 text-gray-800 text-2xl 
                        md:text-sm font-bold md:font-semibold mt-5 md:mt-0'>Products</h1>
                    </div>
                    <div className='flex flex-col gap-2 font-bold text-[16px] text-gray-500 
                    md:text-gray-700'>
                        <NavLink className='hover:opacity-70'>Shades Pro</NavLink>
                        <NavLink className='hover:opacity-70'>Essential Blocks</NavLink>
                        <NavLink className='hover:opacity-70'>Avasta Dash</NavLink>
                        <NavLink className='hover:opacity-70'>vApp Landing Page</NavLink>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section8