import { Heart, Leaf, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-lavender-50 to-cream-50 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-lavender-200/30 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 animate-slide-up">
            Our Story
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful moments with nature's finest blooms since 2010. We believe every flower tells a story, and we're here to help you share yours.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <img
                src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&h=600&fit=crop&auto=format"
                alt="Our flower shop"
                className="w-full rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <span className="text-primary-500 font-medium uppercase tracking-wide">About Bloom Haven</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800">
                Where Passion Meets Petals
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Bloom Haven began as a small family dream in 2010. Our founder, Elizabeth Rose, grew up in her grandmother's garden, learning the art of flower arranging before she could even write her name. What started as a humble stand at the local farmers market has blossomed into a beloved flower shop serving our entire community.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we continue Elizabeth's legacy of combining traditional techniques with modern aesthetics. Every arrangement that leaves our shop carries not just flowers, but stories, emotions, and a piece of our heart.
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                {[
                  { value: '14+', label: 'Years Experience' },
                  { value: '50K+', label: 'Bouquets Created' },
                  { value: '25+', label: 'Team Members' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold text-primary-500">{stat.value}</p>
                    <p className="text-gray-500 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-medium uppercase tracking-wide">Our Mission</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">
              What We Stand For
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our mission is simple: to bring joy and beauty into people's lives through the timeless language of flowers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Passion',
                description: 'We pour our hearts into every arrangement, treating each creation as a work of art.',
              },
              {
                icon: Leaf,
                title: 'Sustainability',
                description: 'Committed to eco-friendly practices, from sourcing to packaging.',
              },
              {
                icon: Users,
                title: 'Community',
                description: 'Supporting local growers and giving back to our neighborhood.',
              },
              {
                icon: Award,
                title: 'Excellence',
                description: 'Never compromising on quality, freshness, or customer satisfaction.',
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <value.icon className="w-8 h-8 text-primary-500 group-hover:text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-medium uppercase tracking-wide">Meet Our Team</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              The Artists Behind the Arrangements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Elizabeth Rose',
                role: 'Founder & Lead Designer',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&auto=format',
                bio: '14 years of floral artistry experience',
              },
              {
                name: 'Sophia Martinez',
                role: 'Head Florist',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&auto=format',
                bio: 'Specializes in wedding arrangements',
              },
              {
                name: 'James Chen',
                role: 'Operations Manager',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&auto=format',
                bio: 'Ensures fresh deliveries daily',
              },
              {
                name: 'Olivia Thompson',
                role: 'Creative Designer',
                image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop&auto=format',
                bio: 'Brings modern trends to life',
              },
            ].map((member) => (
              <div
                key={member.name}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-800">
                  {member.name}
                </h3>
                <p className="text-primary-500 font-medium">{member.role}</p>
                <p className="text-gray-500 text-sm mt-1">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Brighten Someone's Day?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Let us help you create the perfect arrangement for any occasion. Visit our shop or browse our collection online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/shop" className="bg-white text-primary-600 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Shop Now
            </a>
            <a href="/contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
