
import React from 'react'
import Bg3rd from '../images/Bg3rd.webp'
import Bg4th from '../images/Bg4th.webp'
import Bg5th from '../images/Bg5th.webp'
import Bg6th from '../images/Bg6th.avif'
import { RiUserAddLine } from '@remixicon/react'
import { RiEditBoxLine } from '@remixicon/react'
import { RiChatAiLine } from '@remixicon/react'
import { RiInbox2Line } from '@remixicon/react'

const Features = () => {
  return (
    <>
      <section>
        <h1 className='text-2xl md:text-6xl font-medium md:font-bold text-center md:pt-8 pt-6 md:leading-18 md:tracking-wider'>Build agentically <br className='hidden md:block' /> and visually</h1>

        <div className='px-8 md:px-40 md:py-8 py-6'>
          <div style={{ backgroundImage: `url(${Bg3rd})` }} className='w-full md:h-screen flex items-center justify-center bg-cover bg-center rounded-xl py-5'>
            <img className='md:h-[85%] w-[85%] rounded-lg' src={Bg4th} alt="" />
          </div>
        </div>

        <div className='md:px-50 px-8'>
          <h1 className='md:text-xl text-lg font-medium text-center md:py-3'>The Source user interface showing node based image editing.
            Let agents handle the heavy lifting, then apply finishing touches with direct visual edits, or switch between both. In Source, you're never trading off speed, control, or craft.</h1>

          <div>
            <div className='flex gap-5 md:gap-8 md:text-xl text-lg py-5 mt-5 items-center border-t-[1.5px] border-gray-700 font-medium'>
              <RiUserAddLine className='text-blue-500' /><h3>Let agents do the heavy lifting</h3>
            </div>
            <p className='md:pl-14 pl-11 border-b-[1.5px] border-gray-700 mb-5 pb-5 text-gray-500 text-lg'>Leverage an agent for time-intensive or multi-step work: scaffolding a new build, switching from light to dark mode, or generating on-brand variants for a new campaign.</p>
          </div>

          <div>
            <div className='flex gap-5 md:gap-8 md:text-xl text-lg items-center font-medium'>
              <RiEditBoxLine className='text-blue-500' /><h3>Make direct on canvas edits</h3>
            </div>
            <p className='md:pl-14 pl-11 pt-5 text-lg text-gray-500'>Build directly on the visual canvas when craft and precision call for a human touch, or when it's simply faster than prompting, like changing a headline’s font size.</p>
          </div>

          <div>
            <div className='flex gap-5 md:gap-8 md:text-xl py-5 mt-5 items-center border-t-[1.5px] border-gray-700 font-medium'>
              <RiChatAiLine className='text-blue-500' /><h3>Turn comments into agent tasks</h3>
            </div>
            <p className='md:pl-14 pl-11 border-b-[1.5px] border-gray-700 mb-5 pb-5 text-gray-500'>Drop a note on the canvas, like “update this CTA button to match the new brand colors,” and an agent picks it up, drafts the change, and flags it for review.</p>
          </div>

        </div>
      </section>

      <section>
        <h1 className='text-2xl md:text-6xl font-bold text-center pt-6 md:pt-8 md:leading-18 md:tracking-wider px-8 md:px-0'>Orchestrate a team <br className='hidden md:block' /> of top-tier agents</h1>

        <div className='px-8 md:px-40 py-8'>
          <div style={{ backgroundImage: `url(${Bg5th})` }} className='w-full md:h-screen flex items-center justify-center bg-cover bg-center rounded-xl py-5'>
            <img className='md:h-[85%] w-[85%] rounded-lg' src={Bg6th} alt="" />
          </div>
        </div>

        <div className='md:px-50 px-8'>
          <h1 className='md:text-xl text-lg font-medium text-center md:py-3'>Customizable agents continuously measure, recommend, and act on your behalf, ensuring your site is always improving and everything you ship moves the business forward. </h1>

          <div>
            <div className='flex gap-5 md:gap-8 text-xl py-5 mt-5 items-center border-t-[1.5px] border-gray-700 font-medium'>
              <RiEditBoxLine className='text-blue-500' /><h3>Always on, and ahead of the ask</h3>
            </div>
            <p className='md:pl-14 pl-11 border-gray-700 mb-5  text-gray-500 text-lg'>Agents don't wait to be asked. When there's an opportunity to improve a metric, they flag it in your Source inbox with a recommendation already drafted, ready for your approval.</p>
          </div>

          <div>
            <div className='flex gap-5 md:gap-8 md:text-xl py-5 mt-5 items-center border-t-[1.5px] border-gray-700 font-medium'>
              <RiInbox2Line className='text-blue-500' /><h3>Create the agents your team needs</h3>
            </div>
            <p className='md:pl-14 pl-11 border-b-[1.5px] border-gray-700 mb-5 pb-5 text-gray-500'>Build agents scoped to exactly the job you need done, like one that recommends tests to run on underperforming pages, or another that checks for brand voice.</p>
          </div>

        </div>
      </section>
    </>
  )
}

export default Features