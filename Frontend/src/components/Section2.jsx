
import React from 'react'
import MinLogo1 from '../images/MinLogo1st.svg'
import MinLogo2 from '../images/MinLogo2nd.svg'
import MinLogo3 from '../images/MinLogo3rd.svg'
import Slaves from '../images/Slaves.svg'
import { NavLink } from 'react-router'
import { RiArrowRightDoubleLine } from '@remixicon/react'

const Section2 = () => {
    return (
        <>
        <img className='w-full -mb-1 md:-mb-4' src={Slaves} alt="" />
            <main className='bg-[#eef4f5]'>
                <h1 className='text-2xl md:text-5xl font-semibold text-center pt-5 md:pt-14'>Mark your next step</h1>
                <section className='h-full max-h-full flex flex-col lg:flex-row justify-between gap-10 px-8 lg:px-40 py-9 lg:py-20'>
                    <div className='bg-white px-5 py-8 md:px-10 md:py-14 flex flex-col gap-5 md:gap-7 shadow-lg 
            border-gray-100 border-2 rounded'>
                        <img className='w-17' src={MinLogo1} alt="" />
                        <h1 className='text-2xl md:text-3xl font-medium md:font-bold leading-10'>Targeted <br className='lg:hidden' /> Marketing</h1>

                        <p className='text-gray-700 text-lg'>Whether it’s a small <br className='hidden' /> internal app or <br className='hidden' /> a new for millions of customers, our <br className='hidden' /> design and development teams.</p>
                        <NavLink to={'/learnmore'} className='text-cyan-600 text-lg flex gap-3 items-center w-fit hover:translate-x-2 transition-transform duration-300'>Learn more<RiArrowRightDoubleLine /></NavLink>
                    </div>

                    <div className='bg-white px-5 py-8 md:px-10 md:py-14 flex flex-col gap-5 md:gap-7 shadow-lg 
            border-gray-100 border-2 
          rounded'>
                        <img className='w-17' src={MinLogo2} alt="" />
                        <h1 className='text-2xl md:text-3xl font-medium md:font-bold leading-10'>Targeted <br className='block md:hidden' /> Marketing</h1>

                        <p className='text-gray-700 text-lg'>Whether it’s a small <br className='hidden' /> internal app or <br className='hidden' /> a new for millions of customers, our <br className='hidden' /> design and development teams.</p>
                        <NavLink to={'/learnmore'} className='text-cyan-600 text-lg flex gap-3 items-center w-fit hover:translate-x-2 transition-transform duration-300'>Learn more<RiArrowRightDoubleLine /></NavLink>
                    </div>

                    <div className='bg-white px-5 py-8 md:px-10 md:py-14 flex flex-col gap-5 md:gap-7 shadow-lg 
            border-gray-100 border-2 
          rounded'>
                        <img className='w-17' src={MinLogo3} alt="" />
                        <h1 className='text-2xl md:text-3xl font-medium md:font-bold leading-10'>Targeted <br className='block md:hidden' /> Marketing</h1>

                        <p className='text-gray-700 text-lg'>Whether it’s a small <br className='hidden' /> internal app or <br className='hidden' /> a new for millions of customers, our <br className='hidden' /> design and development teams.</p>
                        <NavLink to={'/learnmore'} className='text-cyan-600 text-lg flex gap-3 items-center w-fit hover:translate-x-2 transition-transform duration-300'>Learn more<RiArrowRightDoubleLine /></NavLink>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Section2