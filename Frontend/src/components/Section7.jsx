
import React from 'react'

const Section7 = () => {
  return (
    <section className='flex flex-col justify-between items-center gap-5 md:gap-8 px-8 md:px-40 py-8 md:py-18 w-full max-w-full'>

          <h1 className='text-2xl md:text-4xl font-me font-semibold md:font-bold'>Join our rich newsletter now</h1>

          <p className='text-lg md:text-xl text-gray-500 tracking-wider text-center'>We designed and tested prototypes that helped identify pain points in the <br className='hidden md:block'/>account creation process. Together, we shaped the new standard.</p>

          <div className='flex flex-col md:flex-row items-center gap-5'>
              <input className='bg-[#e7f0f2] px-4 w-full md:w-70 py-3 text-lg font-semibold rounded outline-none focus:border-sky-100 focus:ring-2 focus:ring-sky-300/50 text-gray-800' type="email" placeholder='Enter Your Email' />

              <h3 className='bg-[#1290a4] px-4 md:px-6 py-3 w-full md:w-auto text-white text-lg font-medium rounded text-center cursor-pointer hover:opacity-85 active:scale-95'>Subscribe</h3>
          </div>
          <p className='text-gray-500 border-b-2 w-full text-center pb-9 border-gray-400'>Your data is protected. We never spam in your inbox</p>
    </section>
  )
}

export default Section7