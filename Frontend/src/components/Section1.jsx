
import React from 'react'
import { Link } from 'react-router'
import Img from '../images/Img1st.png'

const Section1 = () => {
    return (
        <section className='flex flex-col lg:flex-row justify-between items-center px-6 sm:px-40 py-3 lg:py-10 h-full max-h-full gap-7 lg:gap-0'>
            <div>
                <h1 className='text-4xl sm:text-5xl font-semibold lg:font-bold leading-12 lg:leading-16'>Live chat <br className='hidden' /> support for <br className='hidden lg:block' /> your <br className='hidden' /> customers.</h1>

                <p className='text-lg sm:text-xl text-gray-600 mt-5 py-1'>Create custom landing pages with <br className='hidden'/> Shades that <br className='hidden' /> convert <br className='hidden md:block'/> more visitors than <br className='hidden' /> any website—no <br className='hidden' /> coding required.</p>

                <div className='flex flex-col md:flex-row gap-3 md:gap-5 py-4 justify-baseline'>
                    <input required className='bg-[#e7f0f2] px-3 py-4 sm:p-4  rounded outline-none sm:w-70  focus:border-sky-100 focus:ring-2 focus:ring-sky-300/50'
                        type="email" placeholder='Enter Your Email'/>

                    <button className='bg-cyan-700 px-3 md:px-6 py-4 sm:p-4 rounded 
                    text-white text-lg 
                    cursor-pointer active:scale-95 whitespace-nowrap hover:opacity-85'
                    >Get Started</button>
                </div>

                <h1 className='text-lg text-gray-500'>Already using Shade? <Link className='text-cyan-700 hover:opacity-70'
                    to={'/login'}>Sign In</Link></h1>
            </div>

            <div>
                <img src={Img} alt="" />
            </div>
        </section>
    )
}

export default Section1