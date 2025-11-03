import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='max-w-6xl mx-auto px-5 '>
      <div className='py-24 flex flec-col items-center justify-center space-y-5'>
         <div  className='bg-white w-full h-[50vh] flex flex-col justify-center items-center rounded-md shadow-sm'>
             <h2 className='text-5xl md:text-7xl font-bold text-center'>It's time for cocktails</h2>
             <Link to="/products">
                  <button className='mt-7 bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-2xl font-semibold'>View Cocktails</button>
             </Link>
         </div>
      </div>

    </div>
  )
}

export default Home;
