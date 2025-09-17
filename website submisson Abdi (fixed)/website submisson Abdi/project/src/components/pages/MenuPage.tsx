import React, { useState } from 'react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'coffee' | 'food';
}

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'food'>('all');

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Signature Espresso',
      description: 'Rich, full-bodied espresso with notes of chocolate and caramel',
      price: '$3.50',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 2,
      name: 'Cappuccino',
      description: 'Perfect balance of espresso, steamed milk, and velvety foam',
      price: '$4.25',
      image: 'https://images.pexels.com/photos/302896/pexels-photo-302896.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 3,
      name: 'Cold Brew',
      description: 'Smooth, refreshing cold brew steeped for 12 hours',
      price: '$3.75',
      image: 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 4,
      name: 'Mocha Latte',
      description: 'Espresso with steamed milk and rich chocolate syrup',
      price: '$4.75',
      image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 5,
      name: 'Caramel Macchiato',
      description: 'Espresso with vanilla syrup, steamed milk, and caramel drizzle',
      price: '$5.00',
      image: 'https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 6,
      name: 'French Press',
      description: 'Full-bodied coffee brewed to perfection in our French press',
      price: '$4.00',
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'coffee'
    },
    {
      id: 7,
      name: 'Croissant',
      description: 'Buttery, flaky pastry baked fresh daily',
      price: '$2.75',
      image: 'https://images.pexels.com/photos/2135677/pexels-photo-2135677.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    },
    {
      id: 8,
      name: 'Blueberry Muffin',
      description: 'Moist muffin bursting with fresh blueberries',
      price: '$3.25',
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    },
    {
      id: 9,
      name: 'Avocado Toast',
      description: 'Smashed avocado on artisan bread with sea salt and lime',
      price: '$6.50',
      image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    },
    {
      id: 10,
      name: 'Breakfast Sandwich',
      description: 'Scrambled eggs, cheese, and your choice of bacon or sausage',
      price: '$7.25',
      image: 'https://images.pexels.com/photos/5949888/pexels-photo-5949888.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    },
    {
      id: 11,
      name: 'Chocolate Chip Cookie',
      description: 'Warm, gooey cookie with premium chocolate chips',
      price: '$2.50',
      image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    },
    {
      id: 12,
      name: 'Greek Yogurt Parfait',
      description: 'Creamy yogurt layered with granola and fresh berries',
      price: '$5.75',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      category: 'food'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-cream-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Menu</h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Discover our carefully crafted selection of premium coffees and fresh, locally-sourced food items
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg border border-amber-300 bg-white p-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeCategory === 'all'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setActiveCategory('coffee')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeCategory === 'coffee'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              Coffee
            </button>
            <button
              onClick={() => setActiveCategory('food')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeCategory === 'food'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              Food
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group">
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300 coffee-steam-effect"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-amber-900 group-hover:text-amber-700 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-amber-700 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Can't decide? Try our Coffee Flight!</h3>
            <p className="text-lg opacity-90 mb-6">
              Sample three of our signature coffees for just $8.50
            </p>
            <button className="bg-white text-amber-700 hover:bg-amber-50 px-6 py-3 rounded-lg font-semibold transition-colors">
              Ask About Our Flight
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;