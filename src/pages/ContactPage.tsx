import { useState, FormEvent, ChangeEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-cream-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Get in Touch
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have a question, special request, or just want to say hello? We'd love to hear from you. Our team is here to help with all your floral needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-gray-800">Send us a Message</h2>
                <p className="text-gray-500 text-sm">We'll respond within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(123) 456-7890"
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="custom">Custom Arrangement</option>
                    <option value="wedding">Wedding Consultation</option>
                    <option value="event">Event Flowers</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your floral needs..."
                  className="input-field resize-none"
                />
              </div>

              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="grid gap-6">
              {[
                {
                  icon: MapPin,
                  title: 'Visit Our Shop',
                  content: ['123 Garden Street', 'Floratown, FL 12345'],
                  action: 'Get Directions',
                  href: '#',
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  content: ['(123) 456-7890', 'Mon-Sat: 9am-7pm'],
                  action: 'Call Now',
                  href: 'tel:+1234567890',
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  content: ['hello@bloomhaven.com', 'support@bloomhaven.com'],
                  action: 'Send Email',
                  href: 'mailto:hello@bloomhaven.com',
                },
                {
                  icon: Clock,
                  title: 'Business Hours',
                  content: ['Mon-Sat: 9:00 AM - 7:00 PM', 'Sun: 10:00 AM - 5:00 PM'],
                  action: '',
                  href: '',
                },
              ].map((info) => (
                <div
                  key={info.title}
                  className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{info.title}</h3>
                    {info.content.map((line, i) => (
                      <p key={i} className="text-gray-600">{line}</p>
                    ))}
                    {info.action && (
                      <a
                        href={info.href}
                        className="inline-block mt-2 text-primary-500 font-medium hover:text-primary-600 transition-colors"
                      >
                        {info.action} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-64 flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100/50 to-lavender-100/50" />
              <div className="relative text-center">
                <MapPin className="w-12 h-12 text-primary-400 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">Interactive Map</p>
                <p className="text-gray-400 text-sm">123 Garden Street, Floratown</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Custom Arrangements',
              description: 'Need something special? Our florists can create custom arrangements tailored to your exact specifications.',
              icon: '💐',
            },
            {
              title: 'Bulk Orders',
              description: 'Planning a wedding or corporate event? Contact us for special pricing on large orders.',
              icon: '🌸',
            },
            {
              title: 'Same-Day Delivery',
              description: 'Order before 2 PM for same-day delivery in our local area. Fresh flowers, guaranteed.',
              icon: '🚚',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <span className="text-4xl mb-4 block">{item.icon}</span>
              <h3 className="font-serif text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
