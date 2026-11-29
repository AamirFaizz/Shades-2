
import React from 'react'
import Slaves2 from '../images/Slaves2.svg'
import { RiCheckLine } from '@remixicon/react'
import { NavLink } from 'react-router'

const Section6 = () => {
    return (
        <>
            <img src={Slaves2} alt="" className='w-full max-w-full bg-[#f8f8f8]' />
            <section className='bg-[#30393b] px-8 md:px-40 h-full max-h-full w-full max-w-full py-10 -mt-1 md:mt-0'>

                <h1 className='text-center text-white text-3xl md:text-5xl font-medium md:font-semibold py-3'>Pricing that suits you better</h1>

                <p className='text-center text-[#82848b] text-xl py-8 tracking-wider'>We designed and tested prototypes that helped identify pain points in <br className='hidden md:block'/> the account creation process. Together, we shaped the new standard.</p>

                <main className='flex flex-col lg:flex-row justify-between items-center py-8 gap-8 lg:gap-0'>
                    <div className='bg-white p-10 flex flex-col gap-6 rounded'>
                        <h1 className='text-sm text-gray-500 font-medium'>BASIC</h1>

                        <h4 className='flex flex-start gap-1'><span className='text-3xl font-bold'>$</span><span className='text-5xl font-semibold'>19</span><span className='text-lg font-medium mt-6'>/month</span></h4>

                        <p>Good for small business launching their <br className='hidden sm:block'/> products less then once a year</p>
                        <div className='flex flex-col gap-3 text-gray-700'>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Unlimited Blocks</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />5GB Clould Storages</h3>
                            <h3 className='flex gap-3 line-through text-gray-400'><RiCheckLine size={24} />Custom Domain Names</h3>
                            <h3 className='flex gap-3 line-through text-gray-400'><RiCheckLine size={24} />Unlimited Emails</h3>
                        </div>
                        <div>
                            <NavLink to={'/startfreetrial'} className='bg-[#1290a4] px-3 md:px-7 py-3 rounded w-fit text-white hover:opacity-85 active:scale-95 text-lg cursor-pointer'>Start free trial</NavLink>

                            <p className='text-gray-500 mt-5 text-sm'>No credit card required</p>
                        </div>
                    </div>

                    <div className='bg-white p-10 flex flex-col gap-6 rounded border-t-8 border-red-400'>

                        <h1 className='text-sm font-medium text-gray-500 flex justify-between'>PRO <span className='text-sm bg-red-400 rounded-full px-2 py-1 text-white'>Popular</span></h1>
                        {/* <h3>Popular</h3> */}

                        <h4 className='flex flex-start gap-1'><span className='text-3xl font-bold'>$</span><span className='text-5xl font-semibold'>25</span><span className='text-lg font-medium mt-6'>/month</span></h4>

                        <p>Good for small business launching their <br className='hidden sm:block' /> products less then once a year</p>
                        <div className='flex flex-col gap-3 text-gray-700'>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Unlimited Blocks</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />5GB Clould Storages</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Custom Domain Names</h3>
                            <h3 className='flex gap-3 line-through text-gray-400'><RiCheckLine size={24} />Unlimited Emails</h3>
                        </div>
                        <div>
                            <NavLink to={'/startfreetrial'} className='bg-[#1290a4] px-3 md:px-7 py-3 rounded w-fit text-white hover:opacity-85 active:scale-95 text-lg cursor-pointer'>Start free trial</NavLink>

                            <p className='text-gray-500 mt-5 text-sm'>No credit card required</p>
                        </div>
                    </div>

                    <div className='bg-white p-10 flex flex-col gap-6 rounded'>
                        <h1 className='text-sm font-medium text-gray-500'>BASIC</h1>

                        <h4 className='flex flex-start gap-1'><span className='text-3xl font-bold'>$</span><span className='text-5xl font-semibold'>19</span><span className='text-lg font-medium mt-6'>/month</span></h4>

                        <p>Good for small business launching their <br className='hidden sm:block' /> products less then once a year</p>
                        <div className='flex flex-col gap-3 text-gray-700'>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Unlimited Blocks</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />5GB Clould Storages</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Custom Domain Names</h3>
                            <h3 className='flex gap-3'><RiCheckLine size={24} />Unlimited Emails</h3>
                        </div>
                        <div>
                            <NavLink to={'/startfreetrial'} className='bg-[#1290a4] px-3 md:px-7 py-3 rounded w-fit text-white hover:opacity-85 active:scale-95 text-lg cursor-pointer'>Start free trial</NavLink>
                            <p className='text-gray-500 mt-5 text-sm'>No credit card required</p>
                        </div>
                    </div>
                </main>
                <h2 className='text-center text-[#82848b]'>Still confused? <NavLink to={'/checkfullfeatureslist'} className='text-white'>Check our full feature list</NavLink></h2>
            </section >
        </>
    )
}

export default Section6