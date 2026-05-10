'use client'

import Image from 'next/image'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
}

export default function ProductImage({ 
  src, 
  alt, 
  className = '', 
  width = 400, 
  height = 300 
}: ProductImageProps) {
  return (
    <div className={`relative bg-gray-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="object-cover rounded-lg"
        onError={(e) => {
          // Fallback to placeholder if image fails to load
          const target = e.target as HTMLImageElement
          target.src = `data:image/svg+xml;base64,${btoa(`
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="${width}" height="${height}" fill="#F3F4F6"/>
              <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="14">${alt}</text>
            </svg>
          `)}`
        }}
      />
    </div>
  )
}
