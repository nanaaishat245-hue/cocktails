import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate();
  return (
    <div className='min-h-screen bg-linear-to-r  from-rose-100 via-pink-50 to-rose-200 flex flex-col items-center justify-center px-6 py-12 '>
          {/* Go back button */}
        <button onClick={() => navigate(-1)} className='absolute  top-22 left-19 bg-sky-400 text-white px-5 py-2 rounded-lg shadow-md hover:bg-sky-600 transition-all duration-300 '>
                 Go Back
        </button>
      
      {/* About section */}
      <div className='max-w-3xl bg-white/80 backdrop-blur-md shawdow-xl rounded-3xl p-10 border border-rose-100 text-center'>
      <h1 className=' text-4xl font-extrabold text-rose-400 mb-4'>About our Cocktail App</h1>
      <p className='text-gray-700 leading-relaxed text-lg mb-4'>A cocktail is an alcoholic mixed drink, typically made by combining one or more spirits with other ingredients like juices, flavored syrups, or bitters. Cocktails can also refer to non-alcoholic mixed drinks (called mocktails) or even a mixture of two or more food items. Examples of popular cocktails include the Margarita, Mojito, and Old Fashioned. </p>
      <p className='text-gray-700 leading-relaxed text-lg mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum voluptates saepe alias maxime, perspiciatis in at eos est doloribus dolore ipsum natus doloremque, nihil esse tenetur excepturi distinctio iusto incidunt.</p>
      <p className='text-gray-700 leading-relaxed text-lg mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic deserunt consequatur fugiat velit atque natus, voluptates officia est magni repellat!.</p>

      <button onClick={() => navigate("/products")}  
      className=' bg-rose-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md  hover:bg-rose-400 transition-all duration-300 '>
        Explore Cocktails
        </button>
      </div>
    </div>
  )
}

export default About
