
import React from 'react'
import { RiArrowRightUpLine } from '@remixicon/react'
import Bg1st from '../images/Bg1st.webp'
import Bg2nd from '../images/Bg2nd.webp'
import abm from '../images/abm.svg'
import amazon from '../images/amazon.svg'
import clear from '../images/clear.svg'
import discord from '../images/discord.svg'
import dropbox from '../images/dropbox.svg'
import reddit from '../images/reddit.svg'
import spotify from '../images/spotify.svg'
import stripe from '../images/stripe.svg'
import ted from '../images/ted.svg'
import verifone from '../images/verifone.svg'

const FreeLandingPage = () => {
  return (
    <>
      <h3 className='flex justify-center items-center text-center md:font-semibold bg-blue-500 md:h-10 w-full text-white md:gap-2 px-8 py-2 md:py-0 md:px-0'>Convert more in the age
        of AI search: a webinar with Google and Monks <RiArrowRightUpLine className='hidden md:block'/></h3>

      <section className='flex flex-col gap-7 px-8 md:px-40 pt-8 pb-6 md:pb-8 md:pt-15 h-full max-h-full'>

        <h1 className='md:text-6xl text-lg font-semibold md:font-bold'>Build for what’s next</h1>
        <p className='text-lg'>Webflow gives every team the tools to build, manage, <br className='hidden md:block' /> and grow a website that drives real revenu</p>

        <div className='flex gap-5 md:gap-5 m-auto md:m-0'>
          <h3 className='bg-blue-500 text-white px-5 py-3 rounded font-semibold hover:opacity-85 active:scale-95 cursor-pointer'>Get Started</h3>

          <h3 className='bg-[#f0f0f0] px-5 py-3 rounded font-semibold hover:opacity-75 active:scale-95 cursor-pointer'>Talk to Sales</h3>
        </div>
        <h4 className='flex text-lg md:justify-end'>What Engineering teams love about Webflow</h4>

        <div className='flex flex-row justify-between items-center py-5 border-t-2 border-b-2 border-gray-400 w-full gap-7 md:gap-0'>

          <div className='flex flex-col gap-7 justify-center items-center'>
            <img src={abm} alt="" />
            <img src={stripe} alt="" />
          </div>

          <div className='flex flex-col gap-7 justify-center items-center'>
            <img src={spotify} alt="" />
            <img src={ted} alt="" />
          </div>

          <div className='flex flex-col gap-7 justify-center items-center'>
            <img src={reddit} alt="" />
            <img src={amazon} alt="" />
          </div>

          <div className='flex flex-col gap-6 justify-center items-center'>
            <img src={discord} alt="" />
            <img src={clear} alt="" />
          </div>

          <div className='flex flex-col gap-6 justify-center items-center'>
            <img src={dropbox} alt="" />
            <img src={verifone} alt="" />
          </div>
        </div>

        <div className='text-center'>
          <h3 className='text-3xl md:text-lg font-semibold'>Introducing</h3>

          <h1 className='md:text-8xl text-7xl font-bold tracking-wider md:tracking-normal'>Source</h1>

          <h3 className='text-3xl md:text-lg font-semibold mt-3 md:mt-2'>by Webflow</h3>
        </div>
        <div style={{ backgroundImage: `url(${Bg1st})` }} className='w-full md:h-screen flex items-center justify-center bg-cover bg-center rounded-xl py-5'>
          <img className='w-[85%] md:h-[85%] rounded-lg' src={Bg2nd} alt="" />
        </div>
      </section>
    </>
  )
}

export default FreeLandingPage