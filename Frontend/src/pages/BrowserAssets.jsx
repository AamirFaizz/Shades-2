
import React from 'react'
import Browser1st from '../images/Browser1st.webp'
import Browser2nd from '../images/Browser2nd.webp'
import Browser3rd from '../images/Browser3rd.webp'

const BrowserAssets = () => {
  return (
    <>
      <div className='flex flex-col gap-3 md:gap-5 md:px-40 px-8 py-5 h-full max-h-full'>
        <h1 className='md:text-5xl font-bold text-4xl'>The platform for modern</h1>

        <h2 className='md:text-5xl text-lg md:font-bold font-medium border-2 border-gray-300 rounded w-fit px-3 py-2'>marketing terms</h2>

        <p className='text-lg text-gray-700'>Webflow Enterprise gives marketing teams the flexibility, <br className='hidden md:block' /> security, and reliability they need to scale innovative web <br className='hidden md:block' /> experiences that drive growth in the age of AI.</p>
      </div>

      <section className='flex flex-col md:flex-row justify-between md:gap-8 md:px-40 px-8 h-full max-h-full'>

        <div className='w-fit md:py-4'>
          <img className='rounded-lg overflow-hidden' src={Browser1st} alt="" />
          <div className='flex flex-col gap-3 py-5'>
            <h1 className='text-xl font-bold'>Move quickly without sacrificing quality or process</h1>
            <p className='text-gray-700'>Launch on-brand experiences fast. Webflow Enterprise delivers the marketing speed you need with the precision you demand. Built-in guardrails protect quality, while structured processes ensure speed without added risk.</p>
          </div>
        </div>

        <div className='w-fit md:py-4'>
          <img className='bg-linear-to-br from-[#010716] to-[#2d4f7f] rounded-lg' src={Browser2nd} alt="" />
          <div className='flex flex-col gap-3 py-5'>
            <h1 className='text-xl font-bold'>Turn traffic into revenue</h1>
            <p className='text-gray-700'>Launch sophisticated web experiments seamlessly with native, AI-powered optimization tools. Webflow Enterprise helps ensure your digital experiences are both SEO/AEO-friendly and optimized for conversion — so you can drive real business results.</p>
          </div>
        </div>

        <div className='w-fit md:py-4'>
          <img className='bg-linear-to-br from-[#98b77f] to-[#0a3503] rounded-lg overflow-hidden' src={Browser3rd} alt="" />
          <div className='flex flex-col gap-3 py-5'>
            <h1 className='text-xl font-bold'>Reduce overhead with a single source of truth</h1>
            <p className='text-gray-700'>Collaborate more effectively by uniting creative, marketing, and dev teams in one platform. With Webflow Enterprise, every team can move faster, together — making scalable web experiences possible and reducing the total cost of ownership.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default BrowserAssets