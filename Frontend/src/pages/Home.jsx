
import React from 'react'
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import Section1 from '../components/Section1';
import Section2 from '../components/Section2';
import Section3 from '../components/Section3';
import Section4 from '../components/Section4';
import Section5 from '../components/Section5';
import Section6 from '../components/Section6';
import Section7 from '../components/Section7';
import Section8 from '../components/Section8';

const Home = () => {

    const navigate = useNavigate()
    const user = useSelector((state) => state.user)

    useEffect(() => {
        const isAlredyRedirect = sessionStorage.getItem('Redirect')

        if (!user && !isAlredyRedirect) {
            setTimeout(() => {
                sessionStorage.setItem('Redirect', 'true')
                navigate('/register')
            }, 5000)
        }
    }, [user])

    return (
        <>
            <div className='w-full max-w-8xl mx-auto'>
                <Navbar />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <Section6 />
                <Section7 />
                <Section8 />
            </div>
        </>
    )
}

export default Home