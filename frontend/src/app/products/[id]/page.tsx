'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  inStock: boolean
  specifications: Record<string, string>
}

const products: Product[] = [
  {
    id: 1,
    name: 'Gaming PC RTX 4070',
    price: 129990,
    image: '/images/pc-gaming.svg',
    category: 'Компьютеры',
    description: 'Мощный игровой компьютер с NVIDIA RTX 4070, идеальный для современных игр и профессиональной работы. Оснащен последним поколением процессоров и высокой скоростью оперативной памяти.',
    inStock: true,
    specifications: {
      'Процессор': 'Intel Core i7-13700K',
      'Видеокарта': 'NVIDIA GeForce RTX 4070 12GB',
      'Оперативная память': '32GB DDR5 5600MHz',
      'Накопитель': '1TB NVMe SSD',
      'Блок питания': '750W 80+ Gold',
      'Охлаждение': 'Жидкостное 240mm'
    }
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    price: 189990,
    image: '/images/macbook-pro.svg',
    category: 'Ноутбуки',
    description: 'Профессиональный ноутбук Apple с процессором M3 Pro. Идеален для разработчиков, дизайнеров и творческих профессионалов.',
    inStock: true,
    specifications: {
      'Процессор': 'Apple M3 Pro',
      'Экран': '16.2" Liquid Retina XDR',
      'Оперативная память': '18GB',
      'Накопитель': '512GB SSD',
      'Графика': 'Apple M3 Pro GPU',
      'Батарея': 'До 22 часов работы'
    }
  }
]

export default function ProductDetailPage() {
  const params = useParams()
  const productId = parseInt(params.id as string)
  const [quantity, setQuantity] = useState(1)
  
  const product = products.find(p => p.id === productId)
  
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h1>
            <Link href="/products" className="text-blue-600 hover:text-blue-700">
              ← Вернуться к каталогу
            </Link>
          </div>
        </div>
      </div>
    )
  }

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
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm">
            <li><Link href="/" className="text-gray-500 hover:text-gray-700">Главная</Link></li>
            <li><span className="text-gray-500">/</span></li>
            <li><Link href="/products" className="text-gray-500 hover:text-gray-700">Каталог</Link></li>
            <li><span className="text-gray-500">/</span></li>
            <li className="text-gray-900">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="h-96 bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `data:image/svg+xml;base64,${btoa(`
                      <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="400" fill="#F3F4F6"/>
                        <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="16">${product.name}</text>
                      </svg>
                    `)}`
                  }}
                />
              </div>
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="mb-4">
              <span className="text-sm text-gray-500">{product.category}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="mb-6">
              <span className="text-3xl font-bold text-blue-600">
                {product.price.toLocaleString('ru-RU')} ₽
              </span>
            </div>

            <div className="mb-6">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                product.inStock 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.inStock ? 'В наличии' : 'Нет в наличии'}
              </span>
            </div>

            <p className="text-gray-600 mb-8">{product.description}</p>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Количество:
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center border border-gray-300 rounded-lg px-3 py-2"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                  product.inStock 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!product.inStock}
              >
                Добавить в корзину
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                ❤️
              </button>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Характеристики</h3>
              <div className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">{key}</span>
                    <span className="text-gray-900 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
