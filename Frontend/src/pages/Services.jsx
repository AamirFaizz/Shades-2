
import React from 'react'
import BreakDown from '../images/BreakDownSilos.svg'
import Cloud from '../images/CloudUpload.svg'
import Code from '../images/Code.svg'
import Heart from '../images/HeartHandshake.svg'
import Performance from '../images/Performance.svg'
import Security from '../images/SecurityCertified.svg'

const Services = () => {
  return (
    <>
      <h1 className='text-center text-2xl md:text-5xl md:tracking-wider font-bold pt-5 md:pt-10 h-full max-h-full'>Why choose Webflow?</h1>

      <section className='flex flex-col justify-between md:flex-row px-8 md:px-30 md:gap-18 py-6 md:py-12'>

        <div className='md:gap-17 flex flex-col'>
          <div className='flex flex-col gap-5 pt-3 md:pt-0'>
            <div className='flex flex-row md:flex-col items-center md:items-start gap-5'>
              <img className='w-fit' src={BreakDown} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>marketing, design, and development</h2>
            </div>
            <h4 className='text-gray-600'>Give your marketing and design team greater control to add, edit, and update content and free your engineering team to focus on bigger challenges.</h4>
          </div>

          <div className='flex flex-col gap-5 pt-10 md:pt-0'>
            <div className='flex flex-row md:flex-col gap-5 items-center md:items-start'>
              <img className='w-fit' src={Code} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>Harness the power of code — without writing it</h2>
            </div>
            <h4 className='text-gray-600'>Webflow’s visual development tool means you can build any layout for any page, visually, without having to write a single line of code.</h4>
          </div>
        </div>

        <div className='md:gap-17 flex flex-col'>
          <div className='flex flex-col gap-5 pt-10 md:pt-0'>
            <div className='flex flex-row md:flex-col gap-5 items-center md:items-start'>
              <img className='w-fit' src={Security} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>Backed by enterprise-grade security</h2>
            </div>
            <h4 className='text-gray-600'>Webflow Enterprise is backed by
              SOC-2 certification and comes with advanced security features like single sign on, custom security headers, custom SSL certificates, and much more.</h4>
          </div>

          <div className='flex flex-col gap-5 pt-10 md:pt-0'>
            <div className='flex flex-row md:flex-col gap-5 items-center md:items-start'>
              <img className='w-fit' src={Cloud} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>Publish directly to world-class hosting</h2>
            </div>
            <h4 className='text-gray-600'>Push your website changes live in a single click to a scalable, secure, and globally-distributed hosting network.</h4>
          </div>
        </div>

        <div className='md:gap-17 flex flex-col'>
          <div className='flex flex-col gap-5 pt-10 md:pt-0'>
            <div className='flex flex-row md:flex-col gap-5 items-center md:items-start'>
              <img className='w-fit' src={Heart} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>We’ll partner with you to ensure success</h2>
            </div>
            <h4 className='text-gray-600'>We’re here to help you succeed with expert-led training through Webflow University Pro, a dedicated team for technical and strategic consulting, and tailored support available 24/7.</h4>
          </div>

          <div className='flex flex-col gap-5 pt-10 md:pt-0'>
            <div className='flex flex-row md:flex-col gap-5 items-center md:items-start'>
              <img className='w-fit' src={Performance} alt="" />
              <h2 className='text-lg font-semibold md:font-bold'>World-class performance</h2>
            </div>
            <h4 className='text-gray-600'>Fast page loads powered by Fastly
              CDN and enterprise-level uptime SLAs make for seamless hosting.</h4>
          </div>
        </div>

      </section>
    </>
  )
}

export default Services