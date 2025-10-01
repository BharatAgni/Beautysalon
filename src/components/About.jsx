import React, { useState, useEffect } from 'react';
import { FiScissors, FiUser, FiHeart, FiAward } from 'react-icons/fi';
import { GiLipstick } from 'react-icons/gi';
import img1 from '../assets/BM.jpg';
import img2 from '../assets/BSW.jpg';
import img3 from '../assets/FBM.jpg'
import img4 from '../assets/LHR.jpg';
import img5 from '../assets/MB.jpg'; 
import img6 from '../assets/mp.jpg';
import img7 from '../assets/LFT.jpg';
import img8 from '../assets/HSC.jpg';


const About = () => {
  const features = [
    {
      icon: <FiScissors className="w-8 h-8" />,
      title: "Expert Stylists",
      desc: "Certified professionals with artistic vision"
    },
    {
      icon: <GiLipstick className="w-8 h-8" />,
      title: "Premium Products",
      desc: "Luxury brands for ultimate beauty experience"
    },
    {
      icon: <FiUser className="w-8 h-8" />,
      title: "Custom Care",
      desc: "Personalized beauty solutions for you"
    },
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: "Passionate Team",
      desc: "Dedicated to enhancing your natural beauty"
    }
  ];

  // images array
  const images = [img1, img2, img3, img4, img5, img6, img7, img8];
  const [currentIndex, setCurrentIndex] = useState(0);

  // auto change every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="about" className='py-24 bg-gradient-to-b from-rose-200 to-pink-100'>
      <div className='container mx-auto px-4 lg:px-8'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          
          {/* Image Section */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-r from-pink-200 to-rose-200 
                rounded-3xl transform rotate-2 group-hover:rotate-3 transition-all duration-300' />

            <div className='relative bg-pink-100 rounded-3xl p-8 transform'>
              <div className='relative bg-rose-100 rounded-3xl p-4 md:p-8 
                 transform hover:scale-105 transition-all duration-300'>
                <div className='aspect-square rounded-2xl overflow-hidden'>
                  <img
                    src={images[currentIndex]}
                    alt="About img"
                    className='w-full h-full object-cover object-center transition-all duration-700'
                  />
                </div>
              </div>
            </div>
          </div>

          {/*CONTENT SECTION*/}
          <div className='space-y-6 lg:pr-12'>
            <div className='inline-block'>
              <div className='flex items-center space-x-3 bg-rose-100 px-4 py-2 rounded-full'>
                <FiAward className='text-rose-400' />
                <span className='text-sm font-semibold text-rose-600'>
                  Trusted by Thousands
                </span>
              </div>
            </div>

            <h2 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600
            to-rose-500 bg-clip-text text-transparent'>
              Transforming Beauty One Style at a Time

            </h2>

            <p className='text-lg text-gray-600 leading-relaxed'>
              Welcome to our salon, where beauty meets elegance. Our experienced team is dedicated 
              to enhancing your natural charm with personalized care and premium products. Step into
               a world of relaxation, luxury, and transformation.
            </p>

            {/* Features Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              {features.map((feature, index) => (
                <div key={index} className='p-3 bg-white rounded-xl shadow-sm hover:shadow-lg
                        transition-all duration-300 group'>
                  <div className='flex items-center space-x-4'>
                    <div className='p-2 bg-rose-50 rounded-xl group-hover:bg-rose-100
                                transition-colors'>
                      <span className='text-rose-500'>
                        {feature.icon}
                      </span>
                    </div>
                  </div>
                  <h3 className='text-lg font-semibold text-gray-800 '>
                    {feature.title}
                  </h3>
                  <p className='text-sm text-gray-500'>
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About;

