'use client'

import { useState, useEffect } from 'react'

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

export default function ProductComparison() {
  const [compareList, setCompareList] = useState<Product[]>([])
  const [showComparison, setShowComparison] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('compareList')
    if (saved) {
      setCompareList(JSON.parse(saved))
    }
  }, [])

  const addToCompare = (product: Product) => {
    if (compareList.length >= 3) {
      alert('Можно сравнить максимум 3 товара')
      return
    }
    
    if (!compareList.find(p => p.id === product.id)) {
      const newList = [...compareList, product]
      setCompareList(newList)
      localStorage.setItem('compareList', JSON.stringify(newList))
    }
  }

  const removeFromCompare = (productId: number) => {
    const newList = compareList.filter(p => p.id !== productId)
    setCompareList(newList)
    localStorage.setItem('compareList', JSON.stringify(newList))
  }

  const clearCompare = () => {
    setCompareList([])
    localStorage.setItem('compareList', JSON.stringify([]))
    setShowComparison(false)
  }

  if (compareList.length === 0) {
    return null
  }

  return (
    <>
      {/* Compare Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-40 p-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-medium text-gray-900">
                Сравнить ({compareList.length}/3)
              </span>
              <div className="flex gap-2">
                {compareList.map(product => (
                  <div key={product.id} className="bg-gray-100 px-3 py-1 rounded-lg text-sm flex items-center gap-2">
                    <span>{product.name}</span>
                    <button
                      onClick={() => removeFromCompare(product.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={clearCompare}
                className="text-gray-600 hover:text-gray-700"
              >
                Очистить
              </button>
              <button
                onClick={() => setShowComparison(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                disabled={compareList.length < 2}
              >
                Сравнить
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Modal */}
      {showComparison && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Сравнение товаров</h2>
              <button
                onClick={() => setShowComparison(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {compareList.map(product => (
                  <div key={product.id} className="border rounded-lg p-4">
                    <div className="h-32 bg-gray-100 rounded-lg mb-4 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = `data:image/svg+xml;base64,${btoa(`
                            <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="200" height="150" fill="#F3F4F6"/>
                              <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="10">${product.name}</text>
                            </svg>
                          `)}`
                        }}
                      />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                    <p className="text-2xl font-bold text-blue-600 mb-4">
                      {product.price.toLocaleString('ru-RU')} ₽
                    </p>
                    <div className="space-y-2">
                      {Object.entries(product.specifications || {}).map(([key, value]) => (
                        <div key={key} className="border-t pt-2">
                          <div className="text-xs text-gray-500">{key}</div>
                          <div className="text-sm text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
