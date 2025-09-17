import React from 'react';
import { Heart, Award, Users, Coffee } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">About Brew & Bean</h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            More than just a coffee shop - we're a community gathering place where stories are shared over exceptional coffee
          </p>
        </div>

        {/* Story Section */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="coffee-image-container">
              <img
                src="https://images.pexels.com/photos/2889722/pexels-photo-2889722.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Coffee roasting process"
                className="w-full h-96 object-cover rounded-lg shadow-lg coffee-steam-effect"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-amber-900 mb-6">Our Story</h2>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                Founded in 2018 by Sarah and Michael Chen, Brew & Bean began as a dream to create a space where 
                community and exceptional coffee intersect. After traveling the world and experiencing coffee 
                cultures from Ethiopia to Colombia, we knew we wanted to bring that same passion and quality to our hometown.
              </p>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                What started as a small 20-seat café has grown into a beloved community hub, but our core mission 
                remains unchanged: to serve thoughtfully sourced, expertly roasted coffee while fostering genuine 
                connections between neighbors.
              </p>
              <p className="text-lg text-amber-700 leading-relaxed">
                Every cup we serve represents our commitment to quality, sustainability, and community. From our 
                direct relationships with coffee farmers to our locally-sourced pastries, we believe in supporting 
                both global and local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Our Values</h2>
            <p className="text-lg text-amber-700 max-w-3xl mx-auto">
              These core principles guide everything we do, from sourcing our beans to creating a welcoming atmosphere
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors group-hover:scale-110 transform duration-300">
                <Coffee className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-4">Quality First</h3>
              <p className="text-amber-700">
                We never compromise on quality, from bean selection to the final cup
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors group-hover:scale-110 transform duration-300">
                <Users className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-4">Community</h3>
              <p className="text-amber-700">
                Building connections and fostering relationships within our neighborhood
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors group-hover:scale-110 transform duration-300">
                <Heart className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-4">Sustainability</h3>
              <p className="text-amber-700">
                Ethically sourced beans and environmentally conscious practices
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors group-hover:scale-110 transform duration-300">
                <Award className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-4">Excellence</h3>
              <p className="text-amber-700">
                Continuously improving our craft and exceeding expectations
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-amber-700 max-w-3xl mx-auto">
              The passionate people behind every exceptional cup and warm welcome
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow">
              <img
                src="https://images.pexels.com/photos/3768146/pexels-photo-3768146.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="Sarah Chen"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-amber-900 mb-2">Sarah Chen</h3>
                <p className="text-amber-600 mb-3">Co-Founder & Head Roaster</p>
                <p className="text-amber-700 text-sm">
                  Sarah's passion for coffee began during her travels through Central America. She's certified by 
                  the Specialty Coffee Association and ensures every batch meets our exacting standards.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow">
              <img
                src="https://images.pexels.com/photos/3768587/pexels-photo-3768587.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="Michael Chen"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-amber-900 mb-2">Michael Chen</h3>
                <p className="text-amber-600 mb-3">Co-Founder & Community Manager</p>
                <p className="text-amber-700 text-sm">
                  Michael focuses on building relationships with both our suppliers and customers. He coordinates 
                  our community events and ensures everyone feels welcome at Brew & Bean.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow">
              <img
                src="https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="Emma Rodriguez"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-amber-900 mb-2">Emma Rodriguez</h3>
                <p className="text-amber-600 mb-3">Head Barista</p>
                <p className="text-amber-700 text-sm">
                  Emma is our latte art champion and customer service superstar. With 8 years of experience, 
                  she can craft any drink to perfection and always brightens your day with a smile.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Brew & Bean by the Numbers</h2>
            <p className="text-lg opacity-90">
              Six years of serving our community with passion and dedication
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="opacity-90">Cups Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">15</div>
              <div className="opacity-90">Coffee Origins</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1,200+</div>
              <div className="opacity-90">Regular Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="opacity-90">Community Awards</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;