import './style.css'
import { homePage } from './pages/home.js'
import { productPage } from './pages/product.js'
import { cartPage } from './pages/cart.js'
import { profilePage } from './pages/profile.js'

function notFoundPage() {
  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
      <h1 class="text-6xl font-bold text-orange-600">404</h1>
      <p class="text-xl font-semibold mt-2 text-gray-800">ไม่พบหน้านี้</p>
      <a href="/" data-link class="mt-6 inline-block bg-gray-800 text-white px-5 py-2 rounded-lg">
        ← กลับหน้าแรก
      </a>
    </div>
  `
}

function router() {
  const path = window.location.pathname

  if (path === '/') {
    homePage()
  } else if (path === '/product' || path === '/products') {
    productPage()
  } else if (path === '/cart') {
    cartPage()
  } else if (path === '/profile') {
    profilePage()
  } else {
    notFoundPage()
  }
}

// ดักจับการคลิกลิงก์ที่มี data-link เพื่อเปลี่ยนหน้าโดยไม่ต้องโหลดเว็บใหม่
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-link]')
  if (link) {
    e.preventDefault()
    window.history.pushState(null, null, link.getAttribute('href'))
    router()
  }
})

// รองรับปุ่ม Back / Forward ของเบราว์เซอร์
window.addEventListener('popstate', router)

// โหลดหน้าครั้งแรก
router()