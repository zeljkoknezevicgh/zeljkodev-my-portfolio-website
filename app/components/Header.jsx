import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const Header = () => {
  return (
    <div className='relative w-11/12 max-w-5xl text-center mx-auto min-h-[80vh] flex flex-col items-center justify-center gap-5 pt-28 md:pt-36'>
      <div className='absolute -z-10 inset-0 flex items-center justify-center'>
        <div className='h-64 w-64 md:h-80 md:w-80 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl dark:opacity-60' />
      </div>

      <motion.div 
        className='max-w-2xl mx-auto mb-4 px-4 sm:px-0'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <a 
          href="https://zkodessystems.my.canva.site/?fbclid=IwY2xjawPYzjdleHRuA2FlbQIxMABicmlkETF3cXZuaWNVRFdRcUp2SUdLc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHh9OZqSxNprqhY7YJIcrGSJ6B3d8pjHIV9XHuCu9D6XYvuER4qE56YXjeK-4_aem__5vhOw21D5ndMRPH4A3bIA" 
          target="_blank" 
          rel="noopener noreferrer"
          className='inline-block group cursor-pointer'
        >
          <h2 className='text-xl sm:text-2xl md:text-3xl font-Ovo font-bold text-gray-900 dark:text-white mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform underline decoration-2 decoration-blue-500/50 group-hover:decoration-blue-600 dark:decoration-blue-400/50 dark:group-hover:decoration-blue-400'>
            ZKodes Systems
          </h2>
          <p className='text-sm sm:text-base md:text-lg font-Ovo font-semibold text-gray-900 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors px-2 sm:px-0'>
            Mentor and Trainer | Building projects for clients worldwide
          </p>
          <p className='text-base sm:text-lg md:text-xl font-Ovo font-semibold text-gray-700 dark:text-gray-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors mt-2'>
            👆 Click to visit
          </p>
        </a>
      </motion.div>

      <motion.div 
        className='relative'
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className='mx-auto h-28 w-28 rounded-3xl p-[2px] bg-gradient-to-br from-blue-500/40 via-purple-500/40 to-pink-500/40 mt-3 md:mt-4'>
          <div className='h-full w-full rounded-3xl overflow-hidden ring-1 ring-black/5 bg-white/70 dark:bg-white/10 backdrop-blur-sm'>
            <Image src={assets.my_profile} alt='' className='h-full w-full object-cover'/>
          </div>
      </div>
      </motion.div>

      <motion.h3 
        className='flex items-center justify-center gap-2 text-base md:text-lg mb-2 font-Ovo text-gray-900 dark:text-gray-300'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        Hi, I am Zeljko Knezevic <Image src={assets.hand_icon} alt='' className='w-5'/>
      </motion.h3>
      <motion.h1 
        className='text-4xl sm:text-6xl lg:text-[66px] font-Ovo leading-tight text-gray-900 dark:text-white'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        I am Software Engineer based in Backa Palanka - Serbia.
      </motion.h1>
      <motion.p 
        className='max-w-2xl mx-auto font-Ovo text-gray-800 dark:text-gray-300'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        I am Software Engineer with a lot of experience in multiple parts in IT.
      </motion.p>

      <motion.div 
        className='flex items-center justify-center mt-5'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        <a href="#contact" className='px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center gap-2 shadow-[0_10px_30px_-12px_rgba(59,130,246,0.6)] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.7)] transition-shadow'>
          Contact Me <Image src={assets.right_arrow_white} alt='' className='w-4'/>
        </a>
      </motion.div>
    </div>
  )
}

export default Header
