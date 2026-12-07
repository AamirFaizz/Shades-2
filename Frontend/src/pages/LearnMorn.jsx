
import React from 'react'
import { RiArrowRightLongLine } from '@remixicon/react'
import LearnPage1st from '../images/LearnPage1st.webp'

const LearnMorn = () => {
  return (
    <>
      <main>
        <div className='bg-blue-500 text-white py-2 w-full max-w-full h-full max-h-full px-3 md:px-0'>
          <h1 className='flex gap-4 justify-center'>Introducing MCP 2.0: Build, govern, and analyze your sites inside your existing AI workflows. Read the announcement <RiArrowRightLongLine className='hidden md:block' /></h1>
        </div>

        <div className='px-8 lg:px-40 flex flex-col md:gap-5 md:py-6'>
          <h1 className='text-lg md:text-6xl font-bold leading-16'>Complexity shouldn’t <br className='hidden md:block' /> slow creativity</h1>
          <p className='text-lg font-semibold text-gray-700'>Webflow Enterprise helps big brands meet their web <br className='hidden md:block' /> needs today — and tomorrow.</p>
        </div>
      </main>

      <section className='flex flex-col-reverse md:flex-row px-8 lg:px-40 justify-between py-4 md:py-7'>
        <div className='flex flex-col justify-between py-5 md:py-6'>
          <div className='flex flex-col md:gap-5 gap-4'>
            <h1 className='text-xl md:text-5xl font-bold'>Scalability</h1>
            <p className='text-lg text-gray-700 font-semibold'>Empower your teams to build, manage, and <br className='hidden md:block' /> optimize global digital experiences at scale.</p>
            <h4 className='bg-blue-500 w-fit text-white px-5 py-3 rounded-lg text-lg font-medium 
          cursor-pointer hover:opacity-90 active:scale-95'>Scale
              with Webflow</h4>
          </div>

          <div className='flex flex-col gap-4 md:mt-20 mt-8 text-gray-700 text-lg font-semibold'>
            <p className='border-t-2 pt-4 border-gray-400'>Scale content without constraints</p>
            <p className='border-t-2 pt-4 border-gray-400'>tab Optimize across teams and markets</p>
            <p className='border-t-2 border-b-2 pt-4 pb-4 border-gray-400'>Automate high-volume workflows</p>
          </div>
        </div>


        <div className='md:h-[45%] md:w-[45%] bg-linear-to-tr to-amber-600 from bg-amber-950 rounded-lg'>
          <img src={LearnPage1st} alt="" />
        </div>
      </section>
    </>
  )
}

export default LearnMorn