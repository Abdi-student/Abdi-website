import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Users, Award } from 'lucide-react';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-amber-900/90 to-amber-700/90">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Coffee shop interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 to-amber-700/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Brew & Bean
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up">
            Where every cup tells a story of passion, quality, and community
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Explore Our Menu
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* Floating Coffee Beans Animation */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="coffee-bean bean-1"></div>
          <div className="coffee-bean bean-2"></div>
          <div className="coffee-bean bean-3"></div>
          <div className="coffee-bean bean-4"></div>
          <div className="coffee-bean bean-5"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Why Choose Brew & Bean?</h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              We're more than just a coffee shop - we're a community hub where quality meets passion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Coffee className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-amber-900 mb-4">Premium Coffee</h3>
              <p className="text-amber-700">
                Sourced directly from the world's finest coffee-growing regions, roasted to perfection
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Users className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-amber-900 mb-4">Community Focus</h3>
              <p className="text-amber-700">
                A warm, welcoming space where neighbors become friends over great coffee
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Award className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-amber-900 mb-4">Award Winning</h3>
              <p className="text-amber-700">
                Recognized for excellence in coffee quality and customer service
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coffee Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="coffee-image-container">
              <img
                src="https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Signature coffee blend"
                className="w-full h-96 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow coffee-steam-effect"
              />
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-amber-900 mb-6">Our Signature Blend</h2>
              <p className="text-lg text-amber-700 mb-6">
                A carefully crafted blend of Ethiopian and Colombian beans, delivering notes of chocolate, 
                caramel, and citrus in every cup. Roasted fresh daily in small batches to ensure maximum 
                flavor and aroma.
              </p>
              <ul className="list-disc list-inside text-amber-700 space-y-2 mb-8">
                <li>Ethically sourced beans</li>
                <li>Small batch roasting</li>
                <li>Perfect for espresso or drip</li>
                <li>Available whole bean or ground</li>
              </ul>
              <Link
                to="/menu"
                className="inline-flex items-center bg-amber-700 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Try It Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-amber-800 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience the Perfect Cup?</h2>
          <p className="text-xl mb-8 opacity-90">
            Visit us today and discover what makes Brew & Bean the community's favorite coffee destination
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-amber-800 hover:bg-amber-50 px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              Visit Us Today
            </Link>
            <Link
              to="/menu"
              className="border-2 border-white hover:bg-white hover:text-amber-800 px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;