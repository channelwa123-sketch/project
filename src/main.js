import './style.css'
import { homePage } from './pages/home.js'
import { productPage } from './pages/product.js'
import { cartPage } from './pages/cart.js'
import { profilePage } from './pages/profile.js'

const nav = `
  <nav class="bg-orange-600 text-white px-6 py-3 flex gap-4 text-sm">
    <a href="/" data-link class="font-bold">ก๋วยเตี๋ยวลุงสมชาย</a>
    <a href="/" data-link>หน้าแรก</a>
    <a href="/product" data-link>สินค้า</a>
    <a href="/cart" data-link>ตะกร้า</a>
    <a href="/profile" data-link>โปรไฟล์</a>
  </nav>
`

const routes = {
  '/': homePage,
  '/product': productPage,
  '/products': productPage,
  '/cart': cartPage,
  '/profile': profilePage,
}

function render() {
  const page = routes[window.location.pathname]
  if (!page) {
    document.querySelector('#app').innerHTML = `${nav}<div class="p-6">404 ไม่พบหน้า <a href="/" data-link class="underline">กลับหน้าแรก</a></div>`
    return
  }
  page()
  document.querySelector('#app').insertAdjacentHTML('afterbegin', nav)
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-link]')
  if (!link) return
  e.preventDefault()
  history.pushState(null, '', link.getAttribute('href'))
  render()
})

window.addEventListener('popstate', render)
render()