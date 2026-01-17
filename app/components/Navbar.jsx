import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { motion } from 'framer-motion'

const Navbar = () => {

  const [isScroll , setIsScroll] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }
  const closeMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      if(scrollY > 50){
          setIsScroll(true)
      }else {
          setIsScroll(false)
      }
    })
    try {
      setIsDark(document.documentElement.classList.contains('dark'))
    } catch (e) {}
  },[])

  return (
    <>
      <motion.nav 
        className={`w-full fixed px-3 lg:px-5 xl:px-[8%] py-1.5 flex items-center justify-between z-50 transition-all bg-white/85 dark:bg-black/40 backdrop-blur-xl border-b border-gray-300 dark:border-white/10 ${isScroll ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]" : "shadow-[0_2px_10px_-8px_rgba(0,0,0,0.12)]"}`}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.a 
          href='#top'
          className='flex items-center gap-3 cursor-pointer group'
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className='relative'>
            <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[2px] group-hover:scale-105 transition-transform duration-300'>
              <div className='w-full h-full rounded-lg bg-white/90 dark:bg-black/20 flex items-center justify-center'>
                <svg className='w-6 h-6 text-blue-600 dark:text-blue-400' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/>
                </svg>
              </div>
            </div>
            <div className='absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300'></div>
          </div>
          <div className='flex flex-col'>
            <motion.span 
              className='text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400'
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Zeljko
            </motion.span>
            <motion.span 
              className='text-sm text-gray-900 dark:text-gray-400 -mt-1'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Developer
            </motion.span>
          </div>
        </motion.a>
        <motion.ul 
          className={`hidden md:flex items-center gap-3 lg:gap-5 rounded-full px-4 py-1 ring-1 ring-gray-300 dark:ring-gray-700 ${isScroll ? "bg-white/90 dark:bg-black/40 backdrop-blur-md" : "bg-white/95 dark:bg-black/40"}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
            <li className='font-Ovo text-gray-900 dark:text-gray-200'><a className='inline-block px-2 py-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors' href='#top'>Home</a></li>
            <li className='font-Ovo text-gray-900 dark:text-gray-200'><a className='inline-block px-2 py-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors' href='#about'>About me</a></li>
            <li className='font-Ovo text-gray-900 dark:text-gray-200'><a className='inline-block px-2 py-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors' href='#services'>Services</a></li>
            <li className='font-Ovo text-gray-900 dark:text-gray-200'><a className='inline-block px-2 py-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors' href='#work'>My Work</a></li>
            <li className='font-Ovo text-gray-900 dark:text-gray-200'><a className='inline-block px-2 py-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors' href='#contact'>Contact me</a></li>
        </motion.ul>

        <motion.div 
          className='flex items-center gap-4'
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
            <motion.button
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => {
                try {
                  const root = document.documentElement;
                  const isDark = root.classList.toggle('dark');
                  localStorage.setItem('theme', isDark ? 'dark' : 'light');
                  setIsDark(isDark);
                } catch (e) {}
              }}
              className='inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 dark:bg-white/10 ring-1 ring-gray-300 hover:ring-blue-300 dark:ring-white/10 shadow-sm'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
                {isDark ? (
                  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' className='w-6 h-6 text-orange-400 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]' fill='currentColor' aria-hidden='true'>
                    <path d='M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z'/>
                  </svg>
                ) : (
                  <Image src={assets.moon_icon} alt='Dark mode' className='w-5 h-5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]' />
                )}
            </motion.button>

            <motion.a 
              href='#contact' 
              className='hidden lg:flex items-center gap-2 px-3 py-1 rounded-md ml-2 font-Ovo bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_6px_16px_-10px_rgba(59,130,246,0.5)] hover:shadow-[0_8px_22px_-12px_rgba(59,130,246,0.6)]'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact <Image src={assets.arrow_icon} className='w-3 invert brightness-0' alt='' />
            </motion.a>

            <motion.button 
              className='block md:hidden ml-3' 
              onClick={openMenu}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
                <Image src={assets.menu_black} alt='' className='w-6 dark:invert'/>
            </motion.button>
        </motion.div>


        {/* ------------ Mobile Menu ---------------- */}


      <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white/95 dark:bg-black/70 backdrop-blur-md ring-1 ring-gray-300 dark:ring-gray-700 transition duration-500'>

        <div className='absolute right-6 top-6' onClick={closeMenu}>
            <Image src={assets.close_black} alt='' className='w-5 cursor-pointer dark:invert'/>
        </div>

          <li><a className='font-Ovo text-gray-900 dark:text-gray-200' onClick={closeMenu} href='#top'>Home</a></li>
          <li><a className='font-Ovo text-gray-900 dark:text-gray-200' onClick={closeMenu} href='#about'>About Me</a></li>
          <li><a className='font-Ovo text-gray-900 dark:text-gray-200' onClick={closeMenu} href='#services'>Services</a></li>
          <li><a className='font-Ovo text-gray-900 dark:text-gray-200' onClick={closeMenu} href='#work'>My Work</a></li>
          <li><a className='font-Ovo text-gray-900 dark:text-gray-200' onClick={closeMenu} href='#contact'>Contact Me</a></li>
      </ul>

      </motion.nav>
    </>
  )
}

export default Navbar
