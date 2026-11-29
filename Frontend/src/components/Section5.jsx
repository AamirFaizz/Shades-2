
import React from 'react'
import { NavLink } from 'react-router'
import Img4th from '../images/Img4th.png'

const Section5 = () => {
    return (
        <section className='flex flex-col md:flex-row justify-between items-center px-8 md:px-40 py-8 md:py-12 bg-[#f8f8f8] gap-10 md:gap-0 h-full max-h-full'>
            <div>
                <img src={Img4th} alt="" />
            </div>

            <div className='flex flex-col gap-5 md:gap-6'>
                <h1 className='text-3xl md:text-4xl font-bold'>Increase Customer <br /> Support Productivity</h1>

                <p className='text-lg md:text-xl text-gray-500 border-b-2 border-gray-200 pb-6'>Event is not like most tech conferences. We <br className='hidden md:block' /> want our presentations to engage the audience, <br className='hidden md:block' /> spark discussion and inspire new ideas.</p>

                <p className='text-lg md:text-xl text-gray-500'>Interested to see how it works? Schedule a free demo <br className='hidden md:block' /> to get to learn everything you need to know.</p>

                <NavLink to={'/scheduledemo'} className='bg-[#f46f7c] rounded text-lg w-fit px-3 md:px-5 py-2 md:py-3 text-white font-semibold hover:opacity-90 active:scale-95'>Schedule A Demo</NavLink>
            </div>
        </section>
    )
}

export default Section5