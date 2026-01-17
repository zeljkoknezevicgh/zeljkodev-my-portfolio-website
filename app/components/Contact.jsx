import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
  const [loading, setLoading] = useState(false);
  
  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log('🚀 Form submission started...');
    
    try {
      // FormSubmit - besplatan servis, ne zahteva registraciju ni API key
      // Šalje na oba mejla sekvencijalno (jedan za drugim) da bi sigurno stiglo
      const formData1 = new FormData();
      formData1.append('name', e.target.full_name.value);
      formData1.append('email', e.target.email.value);
      formData1.append('subject', e.target.subject.value || 'Contact Form Message');
      formData1.append('message', e.target.message.value);
      formData1.append('_replyto', e.target.email.value);
      
      const formData2 = new FormData();
      formData2.append('name', e.target.full_name.value);
      formData2.append('email', e.target.email.value);
      formData2.append('subject', e.target.subject.value || 'Contact Form Message');
      formData2.append('message', e.target.message.value);
      formData2.append('_replyto', e.target.email.value);
      
      console.log('📧 Sending to zeljkodeveloper98@gmail.com...');
      
      // Pošalji na prvi mejl
      const response1 = await fetch('https://formsubmit.co/ajax/zeljkodeveloper98@gmail.com', {
        method: 'POST',
        body: formData1,
        headers: {
          'Accept': 'application/json',
        },
      });
      
      const data1 = await response1.json();
      const success1 = response1.ok && data1.success;
      console.log('📧 Email 1 result:', success1 ? '✅ SUCCESS' : '❌ FAILED', data1);
      
      // Sačekaj malo pa pošalji na drugi mejl
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('📧 Sending to zkodessystems@gmail.com...');
      
      // Pošalji na drugi mejl
      const response2 = await fetch('https://formsubmit.co/ajax/zkodessystems@gmail.com', {
        method: 'POST',
        body: formData2,
        headers: {
          'Accept': 'application/json',
        },
      });
      
      const data2 = await response2.json();
      const success2 = response2.ok && data2.success;
      console.log('📧 Email 2 result:', success2 ? '✅ SUCCESS' : '❌ FAILED', data2);
      
      if (success1 && success2) {
        console.log('✅ Both emails sent successfully!');
        alert('✅ Message sent successfully to both emails! I will get back to you soon.');
        e.target.reset();
      } else if (success1 || success2) {
        console.log(`⚠️ Only one email sent: ${success1 ? 'zeljkodeveloper98@gmail.com' : 'zkodessystems@gmail.com'}`);
        alert(`⚠️ Message sent to ${success1 ? 'zeljkodeveloper98@gmail.com' : 'zkodessystems@gmail.com'}. Please check both inboxes.`);
        e.target.reset();
      } else {
        console.error('❌ Both emails failed:', data1, data2);
        alert('❌ Failed to send message. Please try again later.');
      }
    } catch (error) {
      console.error('❌ Error sending message:', error);
      alert('❌ An error occurred while sending the message. Please check your connection and try again.');
    } finally {
      setLoading(false);
      console.log('🏁 Form submission finished.');
    }
  };

  return (
    <div id='contact' className='w-full px-[12%] py-16 scroll-mt-20'>
      <motion.div 
        className='text-center'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h4 className='mb-2 text-sm tracking-[0.2em] text-blue-700 dark:text-blue-400 font-Ovo font-semibold'>CONTACT</h4>
        <h3 className='text-5xl font-Ovo font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent'>Get in Touch</h3>
        <div className='mx-auto mt-4 h-px w-16 bg-gradient-to-r from-blue-500/70 to-purple-500/70 rounded-full'/>
        <p className='text-center max-w-2xl mx-auto mt-5 mb-10 font-Ovo text-gray-800 dark:text-gray-300'>Feel free to reach out for collaborations or just a friendly hello 👋</p>
      </motion.div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch'>
        <motion.div 
          className='lg:col-span-2'
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className='rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30'>
            <form className='rounded-2xl bg-white/95 dark:bg-white/5 backdrop-blur-sm px-6 md:px-8 py-8 ring-1 ring-gray-300 dark:ring-white/10' onSubmit={sendEmail}>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div>
                  <label htmlFor='full_name' className='block text-sm text-gray-900 dark:text-gray-300 mb-2 font-semibold'>Full name</label>
                  <input id='full_name' name='full_name' type='text' placeholder='Your name' autoComplete='name' required className='w-full rounded-lg border border-gray-400 dark:border-gray-700 bg-white/90 dark:bg-white/10 text-gray-900 dark:text-gray-200 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500'/>
                </div>
                <div>
                  <label htmlFor='email' className='block text-sm text-gray-900 dark:text-gray-300 mb-2 font-semibold'>Email</label>
                  <input id='email' name='email' type='email' placeholder='you@example.com' autoComplete='email' required className='w-full rounded-lg border border-gray-400 dark:border-gray-700 bg-white/90 dark:bg-white/10 text-gray-900 dark:text-gray-200 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500'/>
                </div>
              </div>
              <div className='mt-5'>
                <label htmlFor='subject' className='block text-sm text-gray-900 dark:text-gray-300 mb-2 font-semibold'>Subject</label>
                <input id='subject' name='subject' type='text' placeholder='How can I help you?' autoComplete='off' className='w-full rounded-lg border border-gray-400 dark:border-gray-700 bg-white/90 dark:bg-white/10 text-gray-900 dark:text-gray-200 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500'/>
              </div>
              <div className='mt-5'>
                <label htmlFor='message' className='block text-sm text-gray-900 dark:text-gray-300 mb-2 font-semibold'>Message</label>
                <textarea id='message' name='message' rows={5} placeholder='Write your message...' autoComplete='off' required className='w-full rounded-lg border border-gray-400 dark:border-gray-700 bg-white/90 dark:bg-white/10 text-gray-900 dark:text-gray-200 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500'/>
              </div>
              <div className='mt-7 flex justify-end'>
                <button type='submit' disabled={loading} className='inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_10px_30px_-12px_rgba(59,130,246,0.6)] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.7)] disabled:opacity-50 disabled:cursor-not-allowed'>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className='rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 h-full'>
            <div className='rounded-2xl h-full bg-white/95 dark:bg-white/5 backdrop-blur-sm px-6 md:px-7 py-7 ring-1 ring-gray-300 dark:ring-white/10'>
              <h4 className='font-semibold text-gray-900 dark:text-gray-200 mb-3'>Contact details</h4>
              <ul className='space-y-2 text-sm text-gray-800 dark:text-gray-300'>
                <li>Email private: zeljkodeveloper98@gmail.com</li>
                <li>Email business: zkodessystems@gmail.com</li>
                <li>Location: Serbia (Remote / On-site)</li>
              </ul>
              <h4 className='font-semibold text-gray-900 dark:text-gray-200 mt-6 mb-3'>Note</h4>
              <p className='text-sm text-gray-800 dark:text-gray-400'>I usually respond within 24 hours. Looking forward to hearing from you!</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact