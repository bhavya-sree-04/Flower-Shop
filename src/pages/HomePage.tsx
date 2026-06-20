import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Award, Heart, Leaf, Star, Send } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Product } from '../types';

interface HomePageProps {
  onProductClick: (product: Product) => void;
}

export default function HomePage({ onProductClick }: HomePageProps) {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-lavender-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-cream-200/40 rounded-full blur-2xl animate-float" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left animate-slide-up">
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-6">
                Handcrafted with Love
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 leading-tight mb-6">
                Fresh Flowers Delivered with{' '}
                <span className="text-gradient">Love</span>
              </h1>
              <p className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Discover our exquisite collection of fresh, hand-arranged bouquets. Perfect for every moment that matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/shop" className="btn-primary inline-flex items-center justify-center gap-2">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/contact" className="btn-secondary inline-flex items-center justify-center">
                  Contact Us
                </Link>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-12 justify-center lg:justify-start">
                {[
                  { value: '10K+', label: 'Happy Customers' },
                  { value: '500+', label: 'Bouquet Designs' },
                  { value: '24hr', label: 'Delivery' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <p className="text-3xl font-bold text-primary-500">{stat.value}</p>
                    <p className="text-gray-500 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1762032313203-b51ec8f65964?w=800&h=600&fit=crop&auto=format"
                  alt="Beautiful flower arrangement"
                  className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-sage-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">100% Fresh</p>
                      <p className="text-sm text-gray-500">Guaranteed</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">4.9 rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-3 bg-gray-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Bouquets */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-500 font-medium uppercase tracking-wide">Our Collection</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              Featured Bouquets
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hand-selected by our florists, these stunning arrangements are perfect for any occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop" className="btn-accent inline-flex items-center gap-2">
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary-50 via-lavender-50 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-medium uppercase tracking-wide">Why Us</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mt-2">
              Why Choose Bloom Haven
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: 'Same-Day Delivery',
                description: 'Order before 2pm for same-day delivery. Fresh flowers at your door.',
                color: 'bg-primary-100 text-primary-500',
              },
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'We source only the freshest blooms from trusted local farms.',
                color: 'bg-lavender-100 text-lavender-500',
              },
              {
                icon: Heart,
                title: 'Handcrafted with Care',
                description: 'Each bouquet is artfully arranged by our skilled florists.',
                color: 'bg-cream-100 text-yellow-600',
              },
              {
                icon: Leaf,
                title: 'Eco-Friendly',
                description: 'Sustainable packaging and responsibly sourced flowers.',
                color: 'bg-sage-100 text-sage-500',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-medium uppercase tracking-wide">Testimonials</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mt-2">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Wedding Client',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&auto=format',
                content: 'Bloom Haven made our wedding absolutely magical. The arrangements were stunning and exceeded all our expectations. Highly recommend!',
                rating: 5,
              },
              {
                name: 'Michael Chen',
                role: 'Regular Customer',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format',
                content: 'I order flowers for my wife every month, and Bloom Haven never disappoints. The quality is always consistent and delivery is reliable.',
                rating: 5,
              },
              {
                name: 'Emily Davis',
                role: 'Event Planner',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&auto=format',
                content: 'As an event planner, I need reliable florists. Bloom Haven has become my go-to. Creative arrangements and excellent service!',
                rating: 5,
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-gradient-card p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-lavender-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Subscribe & Save 15%
              </h2>
              <p className="text-gray-600 mb-8">
                Sign up for our newsletter and receive 15% off your first order, plus exclusive seasonal offers.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 input-field"
                />
                <button type="submit" className="btn-primary inline-flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
