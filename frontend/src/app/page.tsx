import Header from '@/components/Header'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            TechStore - Ваш мир электроники
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Компьютеры, ноутбуки и комплектующие от ведущих производителей. 
            Гарантия качества и лучшие цены.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/products"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
            >
              Перейти к каталогу
            </Link>
            <Link
              href="/cart"
              className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors text-lg font-medium"
            >
              Корзина
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">💻</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Компьютеры</h3>
            <p className="text-gray-600 mb-4">Игровые и офисные ПК</p>
            <Link href="/products?category=Компьютеры" className="text-blue-600 hover:text-blue-700 font-medium">
              Смотреть →
            </Link>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">🖥️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ноутбуки</h3>
            <p className="text-gray-600 mb-4">Для работы и развлечений</p>
            <Link href="/products?category=Ноутбуки" className="text-blue-600 hover:text-blue-700 font-medium">
              Смотреть →
            </Link>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl">⚙️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Комплектующие</h3>
            <p className="text-gray-600 mb-4">Процессоры, видеокарты, память</p>
            <Link href="/products?category=Комплектующие" className="text-blue-600 hover:text-blue-700 font-medium">
              Смотреть →
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Почему выбирают TechStore?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">🚚</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Быстрая доставка</h4>
              <p className="text-gray-600 text-sm">Доставка по всей России</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Гарантия качества</h4>
              <p className="text-gray-600 text-sm">Официальная гарантия</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Поддержка</h4>
              <p className="text-gray-600 text-sm">Консультации экспертов</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">🔒</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Безопасность</h4>
              <p className="text-gray-600 text-sm">Защищенные платежи</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
