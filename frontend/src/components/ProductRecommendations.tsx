'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import WishlistButton from './WishlistButton'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  inStock: boolean
}

interface ProductRecommendationsProps {
  currentProductId?: number
  category?: string
  title?: string
}

const allProducts: Product[] = [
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

export default function ProductRecommendations({ 
  currentProductId, 
  category, 
  title = 'Рекомендуем также' 
}: ProductRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([])

  useEffect(() => {
    // Get recommendations based on category and exclude current product
    let filtered = allProducts.filter(p => p.id !== currentProductId)
    
    if (category) {
      // Prioritize same category products
      const sameCategory = filtered.filter(p => p.category === category)
      const otherCategory = filtered.filter(p => p.category !== category)
      filtered = [...sameCategory.slice(0, 2), ...otherCategory.slice(0, 2)]
    } else {
      // Get random products for homepage
      filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 4)
    }
    
    setRecommendations(filtered.slice(0, 4))
  }, [currentProductId, category])

  if (recommendations.length === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{title}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map(product => (
          <div key={product.id} className="group">
            <div className="relative overflow-hidden rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
              <Link href={`/products/${product.id}`}>
                <div className="aspect-square bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `data:image/svg+xml;base64,${btoa(`
                        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="200" height="200" fill="#F3F4F6"/>
                          <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="12">${product.name}</text>
                        </svg>
                      `)}`
                    }}
                  />
                </div>
              </Link>
              
              <div className="p-3">
                <div className="mb-2">
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-medium text-gray-900 text-sm mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-blue-600">
                    {product.price.toLocaleString('ru-RU')} ₽
                  </span>
                  <div className="flex items-center gap-1">
                    <WishlistButton productId={product.id} />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 bg-blue-600 text-white px-3 py-1.5 rounded text-xs hover:bg-blue-700 transition-colors text-center"
                  >
                    Подробнее
                  </Link>
                  <button
                    className={`px-3 py-1.5 rounded text-xs transition-colors ${
                      product.inStock 
                        ? 'bg-green-600 text-white hover:bg-green-700' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'В корзину' : 'Нет в наличии'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Смотреть все товары
        </Link>
      </div>
    </div>
  )
}
