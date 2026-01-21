import React, { useState } from 'react';
import { Grid, List, Bookmark, Info } from 'lucide-react';

const services = [
  { icon: '🏗️', title: 'Arxiv materiallaridan', subtitle: 'foydalanish' },
  { icon: '📄', title: 'Texnik sharlar', subtitle: '' },
  { icon: '📋', title: 'Smeta tuzilishi to\'g\'risidagi', subtitle: 'ma\'lumot' },
  { icon: '📊', title: 'Narxlardan ro\'yxat', subtitle: 'shakllantirish' },
  { icon: '🔧', title: 'SSS ko\'rsatish va qo\'llanmalar', subtitle: '' },
  { icon: '🏢', title: 'Ma\'lumotlar bo\'yicha', subtitle: 'ekspertlar' },
  { icon: '📝', title: 'Takliflarni qabul qilish', subtitle: '' },
  { icon: '📞', title: 'Savollarga javob topilmoqda', subtitle: 'natijalar' },
  { icon: '📚', title: 'Tadbirlar va yangiliklar', subtitle: 'topshiriqlari' },
];

const products = [
  {
    id: 1,
    code: '101010-0001-001',
    title: 'Ko\'makchi qismlar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&h=200&fit=crop'
  },
  {
    id: 2,
    code: '101010-0002-001',
    title: 'Metall quvurlar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=300&h=200&fit=crop'
  },
  {
    id: 3,
    code: '101010-0003-001',
    title: 'Beton konstruksiyalar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=300&h=200&fit=crop'
  },
  {
    id: 4,
    code: '101010-0004-001',
    title: 'Suv ta\'minoti tizimlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=300&h=200&fit=crop'
  },
  {
    id: 5,
    code: '101010-0005-001',
    title: 'Grunt ishlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=300&h=200&fit=crop'
  },
  {
    id: 6,
    code: '101010-0006-001',
    title: 'Yo\'l qoplamasi',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=300&h=200&fit=crop'
  },
  {
    id: 7,
    code: '101010-0007-001',
    title: 'Yog\'och materiallar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1551881831-b62e4e36fe2c?w=300&h=200&fit=crop'
  },
  {
    id: 8,
    code: '101010-0008-001',
    title: 'Beton quyish',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=200&fit=crop'
  },
  {
    id: 9,
    code: '101010-0009-001',
    title: 'Qurilish jarayonlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=300&h=200&fit=crop'
  },
  {
    id: 10,
    code: '101010-0010-001',
    title: 'Plastik quvurlar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300&h=200&fit=crop'
  },
  {
    id: 11,
    code: '101010-0011-001',
    title: 'Metall konstruksiyalar',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300&h=200&fit=crop'
  },
  {
    id: 12,
    code: '101010-0012-001',
    title: 'Kamera tizimlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop'
  },
  {
    id: 13,
    code: '101010-0013-001',
    title: 'Elektr simlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=300&h=200&fit=crop'
  },
  {
    id: 14,
    code: '101010-0014-001',
    title: 'Ko\'prik qurilishi',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop'
  },
  {
    id: 15,
    code: '101010-0015-001',
    title: 'Yer ishlari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=300&h=200&fit=crop'
  },
  {
    id: 16,
    code: '101010-0016-001',
    title: 'Qurilish uskunalari',
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=300&h=200&fit=crop'
  }
];

export default function Construction() {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Services Section */}
      <div className="bg-white py-8 border-b">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition">
                <span className="text-3xl">{service.icon}</span>
                <div>
                  <p className="text-sm text-gray-700 font-medium leading-tight">{service.title}</p>
                  {service.subtitle && <p className="text-xs text-gray-500">{service.subtitle}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#23306a]">KO'P KO'RILGANLAR</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
            >
              <List size={20} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
            >
              <Grid size={20} />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-40 object-cover"
                />
                <button className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow-sm hover:bg-gray-100">
                  <Bookmark size={16} className="text-gray-600" />
                </button>
              </div>
              
              <div className="p-4">
                <p className="text-blue-600 text-sm font-medium mb-2">{product.code}</p>
                <h3 className="text-gray-800 font-semibold mb-2 text-sm">{product.title}</h3>
                <p className="text-gray-600 text-xs mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex gap-2">
                  <button className={`flex-1 py-2 px-3 rounded text-sm font-medium transition ${
                    index === 0 
                      ? 'bg-blue-500 text-white hover:bg-blue-600' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                    Ko'rish
                  </button>
                  <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                    <Info size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Barchasi ko'rsatilganidan ko'rish →
          </button>
        </div>
      </div>
    </div>
  );
}