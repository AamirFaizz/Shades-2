
import React from 'react'

const Pricing = () => {
  return (
    <>
      <div className='px-8 md:px-40 py-4 md:py-7 flex flex-col gap-2 md:gap-6'>
        <h1 className='md:text-5xl text-xl font-semibold text-center md:text-start md:font-bold md:tracking-wider'>Our pricing</h1>
        <p className='text-gray-600'>Monthly & yearly pricing (Save up to 40%)</p>
      </div>
      <h5 className='border-b-2 border-gray-400'></h5>
      <main className='flex flex-col md:flex-row md:justify-between md:px-40 px-8 py-4 md:py-8 gap-5 md:gap-0'>
        <div className='flex flex-col gap-1 md:gap-2'>
          <h1 className='md:text-2xl text-lg font-bold'>Site plans</h1>
          <h4 className='md:text-lg text-gray-600'>Start building with Webflow's AI-native platform <br className='hidden md:block'/> for free. Upgrade any time to unlock advanced features.</h4>
        </div>

        <div className='flex flex-col gap-1 md:gap-2'>
          <h1 className='md:text-2xl text-lg font-bold'>Platform plans</h1>
          <h4 className='md:text-lg text-gray-600'>Curated essentials for growing organizations.</h4>
        </div>
      </main>


      <section className='flex flex-col md:flex-row md:px-20 px-6 justify-between gap-3 pb-5 md:pb-8 w-full max-w-full'>
        <div className='border-2 rounded-lg border-gray-200 p-5 md:w-[25%]'>
          <div className='flex flex-col md:gap-4 gap-2'>
            <div>
              <h1 className='md:text-xl text-lg font-semibold md:font-bold'>Starter</h1>
            </div>
            <p className='md:font-semibold text-gray-500'>For exploring and experimenting with Webflow.</p>
            <h4 className='md:text-3xl text-xl font-semibold md:font-bold md:tracking-wide'>Free</h4>
            <h3 className='bg-blue-500 rounded py-3 text-white md:my-5 text-center font-semibold hover:opacity-85 active:scale-95 cursor-pointer'>Start for Free</h3>
          </div>

          <div className='flex flex-col md:gap-2 gap-1 mt-3 text-gray-700'>
            <p>Webflow.io domain</p>
            <p>Limited Webflow CMS</p>
            <p>2 static pages</p>
            <p>1 GB bandwidth</p>
            <p>50 form submissions</p>
            <p>Webflow AI</p>
            <p>MCP server</p>
            <p>Webflow Cloud app hosting</p>
            <p>Free Starter Workspace</p>
          </div>
        </div>

        <div className='border-2 rounded-lg border-gray-200 p-5 md:w-[25%]'>
          <div className='flex flex-col md:gap-4 gap-2'>
            <div>
              <h1 className='md:text-xl text-lg font-semibold md:font-bold'>Basic</h1>
            </div>
            <p className='md:font-semibold text-gray-500'>For simple sites that don't need <br className='hidden md:block'/> a CMS.</p>
            <h4 className='md:text-4xl text-xl font-semibold md:font-bold'>$15<span className='text-gray-500 text-sm'>/mo</span></h4>
            <h3 className='bg-blue-500 rounded py-3 text-white md:my-5 text-center font-semibold hover:opacity-85 active:scale-95 cursor-pointer'>Add Plan</h3>
          </div>

          <div className='flex flex-col md:gap-2 gap-1 mt-3 text-gray-700'>
            <p>Custom domain</p>
            <p>300 static pages</p>
            <p>10 GB bandwidth</p>
            <p>Unlimited form submissions</p>
            <p>Password protection</p>
            <p>Webflow AI</p>
            <p>MCP server</p>
            <p>Webflow Cloud app hosting</p>
            <p>Free Starter Workspace</p>
          </div>
        </div>

        <div className='border-2 rounded-lg border-gray-200 p-5 md:w-[25%]'>
          <div className='flex flex-col md:gap-4 gap-2'>
            <div className='flex justify-between'>
              <h1 className='md:text-xl text-lg font-semibold md:font-bold'>Premium</h1>
              <h2 className='bg-gray-800 text-white px-2 py-0.5 rounded'>New</h2>
            </div>
            <p className='md:font-semibold text-gray-500'>For content-rich sites with robust CMS and traffic needs.</p>
            <h4 className='md:text-4xl text-xl font-semibold md:font-bold'>$25<span className='text-gray-500 text-sm'>/mo</span></h4>
            <h3 className='bg-blue-500 rounded py-3 text-white md:my-5 text-center font-semibold hover:opacity-85 active:scale-95 cursor-pointer'>Add Plan</h3>
          </div>

          <div className='flex flex-col md:gap-2 gap-1 mt-3 text-gray-700'>
            <p>Everything in Basic, plus</p>
            <p>Webflow CMS</p>
            <p>Code components</p>
            <p>50 GB bandwidth</p>
            <p>50 form submissions</p>
            <p>Form file upload</p>
            <p>Well-known files</p>
            <p>Webflow Cloud app hosting</p>
            <p>Free Starter Workspace</p>
          </div>
        </div>

        <div className='border-2 rounded-lg border-gray-200 bg-gray-100 p-5 md:w-[25%]'>
          <div className='flex flex-col md:gap-4 gap-2'>
            <div className='flex justify-between'>
              <h1 className='md:text-xl text-lg font-semibold md:font-bold'>Team</h1>
              <h2 className='bg-gray-800 text-white px-2 py-0.5 rounded'>New</h2>
            </div>
            <p className='md:font-semibold text-gray-500'>For growing teams that need more control without complexity.</p>
            <h4 className='md:text-4xl text-xl font-semibold md:font-bold'>$2,500<span className='text-gray-500 text-sm'>/mo</span></h4>
            <h3 className='bg-blue-500 rounded py-3 text-white md:my-5 text-center font-semibold hover:opacity-85 active:scale-95 cursor-pointer'>Talk to us</h3>
          </div>

          <div className='flex flex-col md:gap-2 gap-1 mt-3 text-gray-700'>
            <p>Everything in Premium, plus</p>
            <p>Site & Workspace</p>
            <p>Webflow Localize</p>
            <p>AEO agents</p>
            <p>Publishing workflows</p>
            <p>Single-page publishing</p>
            <p>Site activity log & API</p>
            <p>Foundational governance</p>
            <p>Priority support</p>
          </div>
        </div>

      </section>
    </>
  )
}

export default Pricing