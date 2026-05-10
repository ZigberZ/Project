'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  inStock: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: 'Gaming PC RTX 4070',
    price: 129990,
    image: '/images/pc-gaming.svg',
    category: 'Компьютеры',
    description: 'Мощный игровой компьютер с NVIDIA RTX 4070',
    inStock: true
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    price: 189990,
    image: '/images/macbook-pro.svg',
    category: 'Ноутбуки',
    description: 'Профессиональный ноутбук Apple M3 Pro',
    inStock: true
  },
  {
    id: 3,
    name: 'Intel Core i9-13900K',
    price: 45990,
    image: '/images/cpu-intel.svg',
    category: 'Процессоры',
    description: 'Флагманский процессор для геймеров',
    inStock: true
  },
  {
    id: 4,
    name: 'ASUS ROG Strix RTX 4080',
    price: 89990,
    image: '/images/gpu-rog.svg',
    category: 'Видеокарты',
    description: 'Игровая видеокарта ASUS ROG',
    inStock: false
  },
  {
    id: 5,
    name: 'Dell XPS 15',
    price: 119990,
    image: '/images/dell-xps.svg',
    category: 'Ноутбуки',
    description: 'Ультрабук для работы и творчества',
    inStock: true
  },
  {
    id: 6,
    name: 'Samsung 980 PRO 2TB',
    price: 12990,
    image: '/images/ssd-samsung.svg',
    category: 'Накопители',
    description: 'Высокоскоростной NVMe SSD',
    inStock: true
  }
]

const categories = ['Все', 'Компьютеры', 'Ноутбуки', 'Процессоры', 'Видеокарты', 'Накопители']

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              TechStore
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/products" className="text-gray-700 hover:text-blue-600">
                Каталог
              </Link>
              <Link href="/cart" className="text-gray-700 hover:text-blue-600">
                Корзина
              </Link>
              <Link href="/auth/login" className="text-gray-700 hover:text-blue-600">
                Войти
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `data:image/svg+xml;base64,${btoa(`
                      <svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="200" fill="#F3F4F6"/>
                        <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="14">${product.name}</text>
                      </svg>
                    `)}`
                  }}
                />
              </div>
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-sm text-gray-500">{product.category}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-blue-600">
                    {product.price.toLocaleString('ru-RU')} ₽
                  </span>
                  <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                    {product.inStock ? 'В наличии' : 'Нет в наличии'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
                  >
                    Подробнее
                  </Link>
                  <button
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      product.inStock 
                        ? 'bg-green-600 text-white hover:bg-green-700' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Товары не найдены</p>
          </div>
        )}
      </div>
    </div>
  )
}
