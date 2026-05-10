'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Order {
  id: string
  date: string
  status: 'В обработке' | 'Подтвержден' | 'В пути' | 'Доставлен'
  total: number
  items: number
  trackingNumber?: string
  estimatedDelivery?: string
  currentLocation?: string
}

export default function TrackOrderPage() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Mock orders database
  const mockOrders: Order[] = [
    {
      id: 'ORD-2024-001',
      date: '15.04.2024',
      status: 'В пути',
      total: 129990,
      items: 2,
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '18.04.2024',
      currentLocation: 'Склад в Москве'
    },
    {
      id: 'ORD-2024-002',
      date: '20.04.2024',
      status: 'Доставлен',
      total: 45990,
      items: 1,
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '22.04.2024'
    }
  ]

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setOrder(null)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const foundOrder = mockOrders.find(
      o => o.id.toLowerCase().includes(trackingNumber.toLowerCase()) ||
           o.trackingNumber?.toLowerCase().includes(trackingNumber.toLowerCase())
    )

    if (foundOrder) {
      setOrder(foundOrder)
    } else {
      setError('Заказ не найден. Проверьте правильность номера заказа или трек-номера.')
    }

    setIsLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'В обработке': return 'bg-yellow-100 text-yellow-800'
      case 'Подтвержден': return 'bg-blue-100 text-blue-800'
      case 'В пути': return 'bg-purple-100 text-purple-800'
      case 'Доставлен': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'В обработке': return '⏳'
      case 'Подтвержден': return '✅'
      case 'В пути': return '🚚'
      case 'Доставлен': return '📦'
      default: return '❓'
    }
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
              <Link href="/track" className="text-blue-600 font-medium">
                Отследить заказ
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Отслеживание заказа
          </h1>

          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <form onSubmit={handleTrack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Номер заказа или трек-номер
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Например: ORD-2024-001 или TRK123456789"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Поиск...' : 'Отследить'}
              </button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Order Result */}
          {order && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Заказ #{order.id}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <span className="text-sm text-gray-500">Статус</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl">{getStatusIcon(order.status)}</span>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-500">Дата заказа</span>
                    <div className="font-medium text-gray-900 mt-1">{order.date}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-500">Сумма</span>
                    <div className="font-medium text-gray-900 mt-1">
                      {order.total.toLocaleString('ru-RU')} ₽
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-500">Количество товаров</span>
                    <div className="font-medium text-gray-900 mt-1">{order.items} шт.</div>
                  </div>
                </div>

                {order.trackingNumber && (
                  <div className="mb-6">
                    <span className="text-sm text-gray-500">Трек-номер</span>
                    <div className="font-mono font-medium text-gray-900 mt-1 bg-gray-50 p-2 rounded">
                      {order.trackingNumber}
                    </div>
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Хронология доставки</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                      ✓
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Заказ создан</div>
                      <div className="text-sm text-gray-500">{order.date}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                      ['Подтвержден', 'В пути', 'Доставлен'].includes(order.status) 
                        ? 'bg-green-500' 
                        : 'bg-gray-300'
                    }`}>
                      {['Подтвержден', 'В пути', 'Доставлен'].includes(order.status) ? '✓' : '○'}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        ['Подтвержден', 'В пути', 'Доставлен'].includes(order.status) 
                          ? 'text-gray-900' 
                          : 'text-gray-400'
                      }`}>
                        Заказ подтвержден
                      </div>
                      <div className="text-sm text-gray-500">Обработка заказа</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                      ['В пути', 'Доставлен'].includes(order.status) 
                        ? 'bg-green-500' 
                        : 'bg-gray-300'
                    }`}>
                      {['В пути', 'Доставлен'].includes(order.status) ? '✓' : '○'}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        ['В пути', 'Доставлен'].includes(order.status) 
                          ? 'text-gray-900' 
                          : 'text-gray-400'
                      }`}>
                        Передан в доставку
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.currentLocation || 'Передан курьерской службе'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                      order.status === 'Доставлен' 
                        ? 'bg-green-500' 
                        : 'bg-gray-300'
                    }`}>
                      {order.status === 'Доставлен' ? '✓' : '○'}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        order.status === 'Доставлен' 
                          ? 'text-gray-900' 
                          : 'text-gray-400'
                      }`}>
                        Доставлен
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.estimatedDelivery || 'Ожидаемая дата доставки'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Link
                  href="/profile"
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center"
                >
                  Личный кабинет
                </Link>
                <Link
                  href="/products"
                  className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors text-center"
                >
                  Продолжить покупки
                </Link>
              </div>
            </div>
          )}

          {/* Quick Access */}
          {!order && !isLoading && (
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Быстрый доступ к заказам
              </h3>
              <p className="text-gray-600 mb-4">
                Войдите в личный кабинет, чтобы увидеть все ваши заказы
              </p>
              <Link
                href="/profile"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Перейти в профиль
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
