'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
}

interface SearchAutocompleteProps {
  onSearch: (query: string) => void
}

const allProducts: Product[] = [
  { id: 1, name: 'Gaming PC RTX 4070', price: 129990, image: '/images/pc-gaming.svg', category: 'Компьютеры' },
  { id: 2, name: 'MacBook Pro 16"', price: 189990, image: '/images/macbook-pro.svg', category: 'Ноутбуки' },
  { id: 3, name: 'Intel Core i9-13900K', price: 45990, image: '/images/cpu-intel.svg', category: 'Процессоры' },
  { id: 4, name: 'ASUS ROG Strix RTX 4080', price: 89990, image: '/images/gpu-rog.svg', category: 'Видеокарты' },
  { id: 5, name: 'Dell XPS 15', price: 119990, image: '/images/dell-xps.svg', category: 'Ноутбуки' },
  { id: 6, name: 'Samsung 980 PRO 2TB', price: 12990, image: '/images/ssd-samsung.svg', category: 'Накопители' }
]

export default function SearchAutocomplete({ onSearch }: SearchAutocompleteProps) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<Product[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (query.length > 0) {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
      setSuggestions(filtered)
      setIsOpen(true)
    } else {
      setSuggestions([])
      setIsOpen(false)
    }
  }, [query])

  const handleSearch = (searchQuery: string = query) => {
    if (searchQuery.trim()) {
      onSearch(searchQuery)
      setIsOpen(false)
      
      // Save to recent searches
      const newRecentSearches = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 0 && setIsOpen(true)}
          placeholder="Поиск товаров..."
          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {suggestions.length > 0 ? (
            <div>
              <div className="px-3 py-2 text-xs text-gray-500 border-b">Результаты поиска</div>
              {suggestions.map(product => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 transition-colors"
                  onClick={() => handleSearch(product.name)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.category}</div>
                  </div>
                  <div className="text-sm font-medium text-blue-600">
                    {product.price.toLocaleString('ru-RU')} ₽
                  </div>
                </Link>
              ))}
            </div>
          ) : query.length > 0 ? (
            <div className="px-3 py-8 text-center text-gray-500">
              Ничего не найдено по запросу "{query}"
            </div>
          ) : recentSearches.length > 0 ? (
            <div>
              <div className="px-3 py-2 text-xs text-gray-500 border-b">Недавние поиски</div>
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(search)
                    handleSearch(search)
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {search}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
