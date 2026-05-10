'use client'

import { useState } from 'react'

interface Review {
  id: number
  author: string
  rating: number
  date: string
  comment: string
  verified: boolean
  helpful: number
}

interface ProductReviewsProps {
  productId: number
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      author: 'Александр П.',
      rating: 5,
      date: '15.04.2024',
      comment: 'Отличный компьютер! Все игры летают на ультра настройках. Сборка качественная, ничего не гремит. Рекомендую!',
      verified: true,
      helpful: 12
    },
    {
      id: 2,
      author: 'Мария К.',
      rating: 4,
      date: '10.04.2024',
      comment: 'Хороший ПК, но немного шумный под нагрузкой. В остальном все отлично - быстрая загрузка, стильный дизайн.',
      verified: true,
      helpful: 8
    },
    {
      id: 3,
      author: 'Дмитрий С.',
      rating: 5,
      date: '05.04.2024',
      comment: 'Впечатляет! RTX 4070 справляется со всеми задачами. Особенно радует система охлаждения.',
      verified: false,
      helpful: 5
    }
  ])

  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: ''
  })
  const [showReviewForm, setShowReviewForm] = useState(false)

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => 
    reviews.filter(review => review.rating === rating).length
  )

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    
    const review: Review = {
      id: reviews.length + 1,
      author: 'Вы',
      rating: newReview.rating,
      date: new Date().toLocaleDateString('ru-RU'),
      comment: newReview.comment,
      verified: false,
      helpful: 0
    }
    
    setReviews([review, ...reviews])
    setNewReview({ rating: 5, comment: '' })
    setShowReviewForm(false)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ))
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Отзывы ({reviews.length})</h2>
      
      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {averageRating.toFixed(1)}
          </div>
          <div className="text-2xl mb-2">
            {renderStars(Math.round(averageRating))}
          </div>
          <div className="text-gray-600">
            {reviews.length} отзывов
          </div>
        </div>
        
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating, index) => (
            <div key={rating} className="flex items-center gap-2">
              <span className="text-sm text-gray-600 w-12">{rating} ★</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{ width: `${(ratingCounts[index] / reviews.length) * 100}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8">
                {ratingCounts[index]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Написать отзыв
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ваш отзыв</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Оценка
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setNewReview({ ...newReview, rating })}
                    className={`text-2xl ${rating <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Комментарий
              </label>
              <textarea
                rows={4}
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Расскажите о вашем опыте использования товара..."
                required
              />
            </div>
            
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Отправить отзыв
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map(review => (
          <div key={review.id} className="border-b pb-6 last:border-b-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">{review.author}</span>
                  {review.verified && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      ✓ Подтвержденная покупка
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div>{renderStars(review.rating)}</div>
                  <span>•</span>
                  <span>{review.date}</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-700 mb-3">{review.comment}</p>
            
            <div className="flex items-center gap-4 text-sm">
              <button className="text-gray-600 hover:text-blue-600">
                👍 Полезно ({review.helpful})
              </button>
              <button className="text-gray-600 hover:text-blue-600">
                👎 Не полезно
              </button>
              <button className="text-gray-600 hover:text-blue-600">
                Пожаловаться
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
