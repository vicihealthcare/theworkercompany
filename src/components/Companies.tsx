import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

import Logo4 from '../assets/logos/logo-4.jpg'
import Logo5 from '../assets/logos/logo-5.jpg'
import Logo6 from '../assets/logos/logo-6.jpg'
import Logo7 from '../assets/logos/logo-7.jpg'
import Logo8 from '../assets/logos/logo-8.jpg'
import Logo9 from '../assets/logos/logo-9.jpg'
import Logo10 from '../assets/logos/logo-10.jpg'
import Logo11 from '../assets/logos/logo-11.jpg'
import Logo12 from '../assets/logos/logo-12.jpg'
import Logo13 from '../assets/logos/logo-13.jpg'
import Logo14 from '../assets/logos/logo-14.jpg'
import Logo15 from '../assets/logos/logo-15.jpg'
import Logo16 from '../assets/logos/logo-16.jpg'
import Logo17 from '../assets/logos/logo-17.jpg'
import Logo18 from '../assets/logos/logo-18.jpg'
// import more logos as needed

const companies = [
  { name: 'Zurich', logo: Logo4 },
  { name: 'The Zenith', logo: Logo5 },
  { name: 'Foremost', logo: Logo6 },
  { name: 'Hagerty', logo: Logo7 },
  { name: 'OMI', logo: Logo8 },
  { name: 'Personal Umbrella', logo: Logo9 },
  { name: 'Guard', logo: Logo10 },
  { name: 'Safety Insurance', logo: Logo11 },
  { name: 'national flood', logo: Logo12 },
  { name: 'cna', logo: Logo13 },
  { name: 'chubb', logo: Logo14 },
  { name: 'cig', logo: Logo15 },
  { name: 'The Hartford', logo: Logo16 },
  { name: 'Peerless Insurance', logo: Logo17 },
  { name: 'Golden Eagle', logo: Logo18 },
  // add more companies here
]

const LOGOS_PER_SLIDE = 5

export function Companies() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Split companies into slides
  const slides = []
  for (let i = 0; i < companies.length; i += LOGOS_PER_SLIDE) {
    slides.push(companies.slice(i, i + LOGOS_PER_SLIDE))
  }

  const next = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Our Insurance Companies
        </h2>

        <div className="bg-gray-50 rounded p-12">
          {/* Carousel controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={prev}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Carousel viewport */}
            <div className="flex-1 mx-8 overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {slides.map((slide, slideIndex) => (
                  <div
                    key={slideIndex}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 min-w-full"
                  >
                    {slide.map((company, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center h-24 bg-white border border-gray-300 rounded"
                      >
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="max-h-16 max-w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={next}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
