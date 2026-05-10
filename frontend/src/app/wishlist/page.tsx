'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import WishlistButton from '@/components/WishlistButton'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  inStock: boolean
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

export default function WishlistPage() {
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setWishlist(savedWishlist)
    
    const products = allProducts.filter(product => savedWishlist.includes(product.id))
    setWishlistProducts(products)
  }, [])

  const removeFromWishlist = (productId: number) => {
    const newWishlist = wishlist.filter(id => id !== productId)
    setWishlist(newWishlist)
    localStorage.setItem('wishlist', JSON.stringify(newWishlist))
    
    const products = allProducts.filter(product => newWishlist.includes(product.id))
    setWishlistProducts(products)
  }

  const clearWishlist = () => {
    setWishlist([])
    setWishlistProducts([])
    localStorage.setItem('wishlist', JSON.stringify([]))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              TechStore
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/products" className="text-gray-700 hover:text-blue-600">
                Каталог
              </Link>
              <Link href="/wishlist" className="text-red-600 font-medium">
                Избранное ({wishlist.length})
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Избранные товары</h1>
          {wishlist.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-red-600 hover:text-red-700 font-medium"
            >
              Очистить избранное
            </button>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="mb-6">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto flex items-center justify-center">
                <span className="text-gray-500 text-3xl">❤️</span>
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Избранное пусто</h2>
            <p className="text-gray-600 mb-6">Добавляйте товары в избранное, чтобы не потерять их</p>
            <Link
              href="/products"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Перейти к каталогу
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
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
                  <div className="absolute top-2 right-2">
                    <WishlistButton productId={product.id} />
                  </div>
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
                      onClick={() => removeFromWishlist(product.id)}
                      className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
