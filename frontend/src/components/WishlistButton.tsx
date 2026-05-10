'use client'

import { useState, useEffect } from 'react'

interface WishlistButtonProps {
  productId: number
  className?: string
}

export default function WishlistButton({ productId, className = '' }: WishlistButtonProps) {
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [wishlistCount, setWishlistCount] = useState(0)

  useEffect(() => {
    // Load wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setIsInWishlist(wishlist.includes(productId))
    setWishlistCount(wishlist.length)
  }, [productId])

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    
    if (isInWishlist) {
      // Remove from wishlist
      const newWishlist = wishlist.filter((id: number) => id !== productId)
      localStorage.setItem('wishlist', JSON.stringify(newWishlist))
      setIsInWishlist(false)
      setWishlistCount(newWishlist.length)
    } else {
      // Add to wishlist
      wishlist.push(productId)
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
      setIsInWishlist(true)
      setWishlistCount(wishlist.length)
    }
  }

  return (
    <button
      onClick={toggleWishlist}
      className={`p-2 rounded-lg transition-colors ${
        isInWishlist 
          ? 'bg-red-100 text-red-600 hover:bg-red-200' 
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      } ${className}`}
      title={isInWishlist ? 'Удалить из избранного' : 'Добавить в избранное'}
    >
      <svg 
        className="w-5 h-5" 
        fill={isInWishlist ? 'currentColor' : 'none'} 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
        />
      </svg>
      {wishlistCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {wishlistCount}
        </span>
      )}
    </button>
  )
}
