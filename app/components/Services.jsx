import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const Services = () => {
  return (
    <div id="services" className='w-full px-[12%] py-10 scroll-mt-20'>
         <motion.h3 
           className='text-center text-5xl font-Ovo font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent'
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           viewport={{ once: true }}
         >
           My Services
         </motion.h3>

         <motion.p 
           className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-800 dark:text-gray-300'
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           viewport={{ once: true }}
         >
           I mastered Python and JavaScript language, which allowed me to apply these languages ​​in various projects and explore their possibilities.
         </motion.p>

         <div className='grid grid-cols-auto gap-6 my-10'>
            {serviceData.map(({icon, title, description, link}, index)=>(
              <motion.div
                key={index}
                className='group relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 transition-transform duration-300 hover:-translate-y-1'
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className='relative rounded-2xl h-full w-full bg-white/95 dark:bg-white/5 backdrop-blur-sm shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] transition-all duration-300 group-hover:shadow-[0_22px_46px_-14px_rgba(0,0,0,0.35)] ring-1 ring-gray-300 dark:ring-white/10'>
                  <div className='absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 pointer-events-none' />
                  <div className='relative rounded-2xl px-8 py-12'>
                    <div className='inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 ring-1 ring-blue-500/30 transition-all duration-300 group-hover:scale-105 group-hover:ring-blue-500/50'>
                      <Image src={icon} alt='' className='w-6 transition-transform duration-300 group-hover:-rotate-3 dark:invert-[.02]' />
                    </div>
                    <h3 className='text-lg mt-5 mb-3 text-gray-900 dark:text-gray-200 font-semibold tracking-tight'>{title}</h3>
                    <div className='h-px w-10 bg-gradient-to-r from-blue-500/60 to-purple-500/60 rounded-full mb-4' />
                    <p className='text-sm text-gray-800 dark:text-gray-400 leading-6'>
                      {description}
                    </p>
                    {/* Read more link removed as requested */}
                  </div>
                </div>
              </motion.div>
            ))}
         </div>
    </div>
  )
}

export default Services
