
import React from 'react'
import Img3rd from '../images/Img3rd.png'
import { RiCheckLine } from '@remixicon/react'

const Section4 = () => {
    return (
        <section className='flex flex-col-reverse md:flex-row justify-between items-center px-8 md:px-45 py-4 md:py-10 bg-[#f8f8f8] gap-8 md:gap-0 h-full max-h-full'>
            <div className='flex flex-col gap-7 md:gap-8'>

                <h1 className='text-3xl md:text-5xl font-semibold md:font-bold'>Never miss a thing</h1>

                <p className='text-lg md:text-xl text-gray-500 md:leading-9'>Event is not like most tech conferences. We <br className='hidden md:block' /> want our presentations to engage the audience, <br className='hidden md:block' /> spark discussion and inspire new ideas.</p>

                <div className='text-lg text-gray-500 flex flex-col gap-2'>

                    <h3 className='flex gap-3 md:gap-4'><RiCheckLine size={32} color='#258aff' />Unlimited design possibility</h3>

                    <h3 className='flex gap-3 md:gap-4'><RiCheckLine size={32} color='#258aff' />Completely responsive</h3>

                    <h3 className='flex gap-3 md:gap-4'><RiCheckLine size={32} color='#258aff' />Easy to customize</h3>
                </div>

            </div>

            <div>
                <img src={Img3rd} alt="" />
            </div>
        </section>
    )
}

export default Section4