import React from 'react'
import BannerImage from '../assets/SalonBanner.jpg'
import { FaCalendarAlt, FaSpa } from 'react-icons/fa'
import { Link } from 'react-scroll'

const Banner = () => {
  return (
    <div
      id="home"
      className="min-h-[80vh] md:min-h-[90vh] flex items-center justify-center text-center px-4 relative overflow-hidden"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),url(${BannerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-6xl text-white z-10 relative px-4">
        {/* Decorative Icon */}
        <div className="absolute -bottom-10 -right-10 md:-bottom-8 md:-right-8 text-3xl md:text-5xl text-amber-300/20 rotate-12">
          <FaSpa />
        </div>
        
        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-6 
                     font-[Great+Vibes] bg-gradient-to-r from-amber-300 via-rose-300 to-rose-500 
                     bg-clip-text text-transparent drop-shadow-2xl italic animate-fade-in"
        >
          AONE BEAUTY SALON
        </h1>

        {/* Decorative Divider */}
        <div className="w-32 sm:w-48 md:w-64 h-1 bg-gradient-to-r from-transparent via-lime-300 to-transparent mx-auto my-4 md:my-8 rounded-full" />

        {/* Subheading */}
        <div className="space-y-3 md:space-y-6 mb-5 md:mb-12">
          <p className="text-xl sm:text-2xl md:text-4xl lg:text-5xl italic text-amber-100 leading-snug">
            Crafted with Care, Styled with Love.
          </p>
        </div>

        {/* Button */}
        <Link to="contact" smooth={true}>
          <div
            className="bg-gradient-to-r from-rose-600 to-amber-500 px-5 py-2 md:px-10 md:py-5 rounded-full
                       text-white uppercase font-bold tracking-widest hover:scale-105 transition-transform duration-300
                       hover:shadow-2xl flex items-center gap-2 md:gap-3 mx-auto border-2 border-amber-200 
                       hover:border-rose-200 group text-sm md:text-base cursor-pointer"
          >
            <FaCalendarAlt className="text-3xl md:text-2xl animate-pulse group-hover:animate-none" />
            Book Your Royal Experience
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Banner

