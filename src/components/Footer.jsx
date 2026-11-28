import { Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold">ShopVibe</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-4">
              Ваш любимый онлайн-магазин с лучшими товарами от мировых брендов. 
              Качество, стиль и доступные цены.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <span className="text-sm">📱</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <span className="text-sm">💬</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <span className="text-sm">📧</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Покупателям</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Доставка</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Оплата</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Возврат</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">О нас</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Контакты</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Вакансии</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Блог</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 ShopVibe. Все права защищены.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Сделано с <Heart className="w-3 h-3 fill-red-500 text-red-500" /> в России
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
