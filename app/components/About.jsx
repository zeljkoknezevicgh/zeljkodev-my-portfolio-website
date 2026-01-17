import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div id='about' className='w-full px-[12%] py-16 scroll-mt-20'>
      <motion.div 
        className='text-center'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h4 className='mb-2 text-sm tracking-[0.2em] text-blue-700 dark:text-blue-400 font-Ovo font-semibold'>INTRODUCTION</h4>
        <h3 className='text-5xl font-Ovo font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent'>About Me</h3>
        <div className='mx-auto mt-4 h-px w-16 bg-gradient-to-r from-blue-500/70 to-purple-500/70 rounded-full'/>
      </motion.div>

      <div className='flex w-full flex-col lg:flex-row items-center gap-16 my-16'>
        <motion.div 
          className='relative p-[1px] rounded-3xl bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30'
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className='rounded-3xl bg-white/95 backdrop-blur-sm shadow-lg ring-1 ring-gray-300'>
            <Image src={assets.my_profile} alt='user' className='w-64 sm:w-80 rounded-3xl object-cover dark:opacity-95' />
          </div>
        </motion.div>
        <motion.div 
          className='flex-1'
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className='mb-10 max-w-2xl font-Ovo text-gray-900 dark:text-gray-300'>Many years of experience in programming in the field of Computer Software Engineering, during my studies I gained knowledge in the field of software engineering, which includes a wide range of technological concepts and practices, continuing education and research in the field of software engineering. During that time, I mastered Python and JavaScript language, which allowed me to apply these languages ​​in various projects and explore their possibilities.</p>

          <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
            {infoList.map(({icon, iconDark, title, description}, index) => (
              <motion.li 
                key={index} 
                className='group relative rounded-xl p-[1px] bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 cursor-pointer hover:-translate-y-1 duration-500'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className='rounded-xl h-full w-full bg-white/95 dark:bg-white/5 ring-1 ring-gray-300 dark:ring-white/10 backdrop-blur-sm shadow-[0_10px_30px_-10px_rgba(0,0,0,0.2)] transition-shadow duration-300 group-hover:shadow-[0_20px_45px_-12px_rgba(0,0,0,0.3)]'>
                  <div className='relative px-6 py-8'>
                    <div className='inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600/10 to-purple-600/10 ring-1 ring-blue-500/30 dark:ring-blue-500/30'>
                      {iconDark ? (
                        <>
                          <Image src={icon} alt={title} className='w-5 block dark:hidden' />
                          <Image src={iconDark} alt={title} className='w-5 hidden dark:block' />
                        </>
                      ) : (
                        <Image src={icon} alt={title} className='w-5 dark:invert dark:brightness-110' />
                      )}
                    </div>
                    <h3 className='my-4 font-semibold text-gray-900 dark:text-gray-200'>{title}</h3>
                    <p className='text-gray-800 dark:text-gray-400 text-sm'>{description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>

          <h4 className='my-6 text-gray-900 dark:text-gray-300 font-Ovo'>Tools I use</h4>
          <ul className='flex items-center gap-3 sm:gap-5'>
            {toolsData.map((tool, index) => (
              <motion.li 
                key={index} 
                className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Image src={tool} alt='Tool' className='w-5 sm:w-7' />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

export default About
