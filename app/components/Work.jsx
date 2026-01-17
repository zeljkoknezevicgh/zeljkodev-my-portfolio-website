import React from 'react'
import { frontendWorkData, backendWorkData } from '@/assets/assets'
import { motion } from 'framer-motion'

const Work = () => {
  return (
    <div id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
         <motion.h3 
           className='text-center text-5xl font-Ovo font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent'
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           viewport={{ once: true }}
         >
           My Projects and my Experience
         </motion.h3>

         <motion.p 
           className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-800 dark:text-gray-300'
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           viewport={{ once: true }}
         >
           Welcome to my web development portfolio. Here you can see some of my latest work.
         </motion.p>

         <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 my-6'>
            {[...frontendWorkData, ...backendWorkData].map((project, index)=> (
              <motion.div
                key={index}
                className='min-h-64 h-64 rounded-xl bg-center bg-cover flex items-end p-5 text-white'
                style={{ backgroundImage: `url(${project.bgImage})` }}
                aria-label={`${project.title}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className='backdrop-blur-[2px] bg-black/30 rounded-md px-3 py-2'>
                  <h4 className='font-semibold'>{project.title}</h4>
                  {project.technologies && (
                    <ul className='flex flex-wrap gap-1 mt-2 max-w-full'>
                      {project.technologies.map((tech, i) => (
                        <li key={i} className='text-[10px] sm:text-[11px] md:text-xs bg-white/20 rounded px-2 py-0.5'>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
         </div>
    </div>
  )
}

export default Work