
import React from 'react'
import Img2nd from '../images/Img2nd.png'
import { NavLink } from 'react-router'
import { RiArrowRightDoubleLine } from '@remixicon/react'

const Section3 = () => {
  return (
    <section className='flex flex-col justify-between items-center lg:flex-row py-8 lg:py-14 px-8 lg:px-40 h-full max-h-full gap-8 lg:gap-0 bg-[#f8f8f8]'>
      <div>
        <img src={Img2nd} alt="" />
      </div>

      <div className='flex flex-col gap-5 md:gap-8 pr-15'>
        <h1 className='text-[28.5px] md:text-5xl font-semibold md:font-bold md:leading-15'>Response on a chat <br /> wherever you are</h1>

        <p className='text-lg md:text-xl text-gray-500'>Create custom landing pages with Shades that <br className='hidden sm:block' /> convert more visitors than any website, no <br className='hidden sm:block' />coding required.</p>

        <NavLink to={'/learnmore'} className='text-cyan-600 text-lg flex gap-3 items-center w-fit hover:translate-x-2 transition-transform duration-300'>Learn more<RiArrowRightDoubleLine /></NavLink>
      </div>
    </section>
  )
}

export default Section3