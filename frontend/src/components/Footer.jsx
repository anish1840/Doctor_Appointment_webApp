import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40  text-sm'>
        {/* --------left section------- */}
         <div>
           <img className='mb-5 w-40' src={assets.logo} alt="" />
           <p className='w-full md:w-2/3 text-gray-600 leading-6'>Our online doctor appointment website makes healthcare simple and accessible for everyone. Patients can easily book appointments with experienced doctors, save time, and receive quality medical guidance. We focus on secure, reliable, and user-friendly services to ensure a smooth and trustworthy digital healthcare experience for patients anytime, anywhere.</p>
        </div>   
        {/* --------center section------- */}
         <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>   
        {/* --------right side------- */}
         <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91 893-765-2340</li>
            <li>prescripto@gmail.com</li>
          </ul>
         </div>
        </div>
        {/* --------Copyright text------- */}
        <div>
            <hr />
            <p className='py-5 text-center text-sm'>Copyright 2026@ Prescripto - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer