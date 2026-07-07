import React from 'react'
import assets from '../assets/assets'

const Footer = ({theme}) => {
  return (
    <div className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40">

  {/* Footer Top */}

  <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">

    <div className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
        <img src={ theme === 'dark' ? assets.logo_dark : assets.logo} alt="" />
      <p className="max-w-md">
        From strategy to execution, we craft digital solutions that move your business forward.
      </p>
    

    <ul className="flex gap-8 mb-3">
      <li>
        <a className="hover:text-primary" href="#hero">
          Home
        </a>
      </li>

      <li>
        <a className="hover:text-primary" href="#services">
          Services
        </a>
      </li>

      <li>
        <a className="hover:text-primary" href="#our-work">
          Our Work
        </a>
      </li>

      <li>
        <a className="hover:text-primary" href="#contact-us">
          Contact Us
        </a>
      </li>
    </ul>
    </div>
    <div></div>
    </div>
    <hr classNam='border-gray-300 dark:border-gray-600 my-6'/>

<div className='pb-6  text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap'>
    <p className='m-3'>Copyright 2025 © PersonelProject - All Right Reserved.</p>
    <div className='flex items-center mt-3  justify-between gap-4'>
    <img src={assets.facebook_icon} alt="" />
    <img src={assets.twitter_icon} alt="" />
    <img src={assets.instagram_icon} alt="" />
    <img src={assets.linkedin_icon} alt="" />
    </div>
</div>
    </div>
  )
}

export default Footer