'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
  image: string
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Martinez',
      role: 'Wedding Bride',
      content:
        'Luxuryflowers Coachella created the most stunning bridal bouquet I could have imagined. Every detail was perfect, and the flowers were incredibly fresh. Highly recommended!',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      name: 'James Wilson',
      role: 'Corporate Client',
      content:
        'We order arrangements from Luxuryflowers for all our office events. The quality is unmatched and their team is always professional and responsive. A truly luxurious experience.',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Anniversary Gift',
      content:
        'I wanted something special for my anniversary and Luxuryflowers delivered exactly that. The arrangement was beautiful and my wife absolutely loved it. Will definitely order again!',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      id: 4,
      name: 'Michael Chen',
      role: 'Regular Customer',
      content:
        'The same-day delivery service is a lifesaver. I needed flowers urgently and Luxuryflowers came through with beautiful arrangements. Their customer service is exceptional!',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    },
    {
      id: 5,
      name: 'Jessica Anderson',
      role: 'Event Planner',
      content:
        'Working with Luxuryflowers for events is always a pleasure. Their creativity and attention to detail elevate any occasion. They truly understand luxury floral design.',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1517746915202-e2341056e7fd?w=400&h=400&fit=crop',
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlay, testimonials.length])

  const handlePrev = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlay(false)
    setCurrentIndex(index)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="testimonials" className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Customer Testimonials
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our happy customers have to say about their Luxuryflowers experience.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="fill-accent text-accent"
                />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-xl text-foreground mb-8 leading-relaxed italic">
              "{currentTestimonial.content}"
            </p>

            {/* Customer Info */}
            <div className="flex items-center gap-4">
              <img
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-accent"
              />
              <div>
                <p className="font-bold text-lg text-foreground">
                  {currentTestimonial.name}
                </p>
                <p className="text-muted-foreground">
                  {currentTestimonial.role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-foreground text-white p-3 rounded-full hover:bg-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={handleNext}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-foreground text-white p-3 rounded-full hover:bg-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dot Indicators */}
          <div className="flex gap-2 justify-center mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent ${
                  index === currentIndex
                    ? 'bg-accent w-8'
                    : 'bg-muted w-3 hover:bg-muted-foreground'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Auto-play indicator */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            {isAutoPlay ? 'Auto-playing testimonials...' : 'Auto-play paused'}
          </p>
        </div>
      </div>
    </section>
  )
}
