import React from 'react' 
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react' 
import{Link} from "react-router-dom"
function Footer() {
  return (
    <footer className='bg-slate-900 shadow-md'>
      <div className='container mx-auto px-4'>
        <div className='min-h-16'>
          <div className='flex justify-between items-center flex-col md:flex-row py-10'>
            <h1 className='text-4xl font-bold text-white'>Subscribe Our Newsletter</h1>
            <form className='md:w-1/3 w-full mt-8 md:mt-0 relative'>
              <input
                type='text'
                placeholder='Enter your email'
                className='py-4 px-4 rounded shadow-md w-full border-2 bg-amber-50'
              />
              <button className='bg-blue-600 py-2 px-6 rounded-full absolute right-3 top-1 mt-2 text-white'>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className='bg-slate-800 text-white py-8'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
            <div>
            <h1 className='text-3xl font-bold tracking-wide text-blue-300'>Audiophile</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur tempora libero reiciendis delectus excepturi.
              </p>
           

            <div className='flex items-center gap-6 mt-5'>
              <Facebook size={40} className='bg-blue-500 text-white rounded-md p-2' />
              <Twitter size={40} className='bg-blue-500 text-white rounded-md p-2' />
              <Youtube size={40} className='bg-blue-500 text-white rounded-md p-2' />
              <Instagram size={40} className='bg-blue-500 text-white rounded-md p-2' />
            </div>
            </div>

            <div>
                <h2 className='text-2xl font-semibold my-4'>pages</h2>
                <ul className='space-y-2'>
                    <li><Link to="/">home</Link></li>
                     <li><Link to="/about">about</Link></li>
                     <li><Link to="/faqs">FAQs</Link></li>
                      <li><Link to="/contact">contact</Link></li>
                </ul>
            </div>
            <div>  <h2 className='text-2xl font-semibold my-4'>Category</h2>
                <ul className='space-y-2'>
                    <li><Link to="/">Guitar</Link></li>
                     <li><Link to="/about">Gaming Chair</Link></li>
                     <li><Link to="/faqs">Violin</Link></li>
                      <li><Link to="/contact">Music</Link></li>
                </ul>
                </div>
            <div>  <h2 className='text-2xl font-semibold my-4'>Contact</h2>
               <p>70 Washington Square South,New York, NY 10012,United States</p>
               <p>+7018 117 615</p>
               <p>+7876 212 498</p>
                </div>
          </div>
        </div>
        </div>
        <div className='container mx-auto text-center py-4 text-white'>
            <p>copyright &copy; 2025 OnlineITtuts</p>
        </div>
      
    </footer>
  )
}

export default Footer;
