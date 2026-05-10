'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

export default function CheckoutSuccessPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [countdown, setCountdown] = useState(10)
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const order = searchParams.get('order')
    if (order) {
      setOrderNumber(order)
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [searchParams, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Заказ успешно оформлен!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Ваш заказ №{orderNumber} принят в обработку
          </p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-gray-900 mb-3">Детали заказа</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Номер заказа:</span>
                <span className="font-medium">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Статус:</span>
                <span className="font-medium text-green-600">В обработке</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Дата:</span>
                <span className="font-medium">{new Date().toLocaleDateString('ru-RU')}</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Что дальше?</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>✓ Вы получите подтверждение на email</p>
              <p>✓ Менеджер свяжется с вами в течение часа</p>
              <p>✓ Заказ будет доставлен в течение 1-3 дней</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/profile"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors block text-center"
            >
              Отслеживать заказ
            </Link>
            <Link
              href="/products"
              className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors block text-center"
            >
              Продолжить покупки
            </Link>
          </div>

          {/* Auto-redirect Timer */}
          <div className="mt-6 text-sm text-gray-500">
            Автоматический переход на главную через {countdown} секунд...
          </div>
        </div>
      </div>
    </div>
  )
}
