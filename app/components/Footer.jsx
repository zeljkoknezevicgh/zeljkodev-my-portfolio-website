import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className='w-full px-[12%] py-4 mt-16 border-t border-white/40 bg-white/10 dark:bg-black/20 backdrop-blur-sm'>
      <motion.div 
        className='flex flex-col items-center justify-center gap-4'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.div 
          className='flex flex-col md:flex-row items-center gap-6'
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className='flex items-center gap-4 cursor-pointer group'>
            <div className='relative'>
              <div className='w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[2px] group-hover:scale-105 transition-transform duration-300'>
                <div className='w-full h-full rounded-lg bg-white/90 dark:bg-black/20 flex items-center justify-center'>
                  <svg className='w-8 h-8 text-blue-600 dark:text-blue-400' fill='currentColor' viewBox='0 0 24 24'>
                    <path d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/>
                  </svg>
                </div>
              </div>
              <div className='absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300'></div>
            </div>
            <div className='flex flex-col'>
              <motion.span 
                className='text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400'
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Zeljko
              </motion.span>
              <motion.span 
                className='text-base text-gray-800 dark:text-gray-400 -mt-1'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Developer
              </motion.span>
            </div>
          </div>
          <span className='text-sm text-gray-800 dark:text-gray-300'>© {new Date().getFullYear()} Zeljko Knezevic. All rights reserved.</span>
        </motion.div>

        <motion.div 
          className='flex items-center gap-4'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <a 
            href="https://github.com/zeljkoknezevicgh" 
            target="_blank" 
            rel="noopener noreferrer"
            className='w-10 h-10 rounded-lg bg-white/90 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors group'
            aria-label="GitHub"
          >
            <svg className='w-5 h-5 text-gray-800 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors' fill='currentColor' viewBox='0 0 24 24'>
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
            </svg>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/zeljko-knezevic-6636a3262/" 
            target="_blank" 
            rel="noopener noreferrer"
            className='w-10 h-10 rounded-lg bg-white/90 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors group'
            aria-label="LinkedIn"
          >
            <svg className='w-5 h-5 text-gray-800 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors' fill='currentColor' viewBox='0 0 24 24'>
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          <a 
            href="https://www.facebook.com/zeljkoknezevic1998" 
            target="_blank" 
            rel="noopener noreferrer"
            className='w-10 h-10 rounded-lg bg-white/90 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors group'
            aria-label="Facebook"
          >
            <svg className='w-5 h-5 text-gray-800 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors' fill='currentColor' viewBox='0 0 24 24'>
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>

          <a 
            href="https://www.instagram.com/zkodes.systems/" 
            target="_blank" 
            rel="noopener noreferrer"
            className='w-10 h-10 rounded-lg bg-white/90 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors group'
            aria-label="Instagram"
          >
            <svg className='w-5 h-5 text-gray-800 dark:text-gray-300 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors' fill='currentColor' viewBox='0 0 24 24'>
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </motion.div>
    </motion.div>
    </footer>
  )
}

export default Footer