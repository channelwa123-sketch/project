export function homePage() {
  document.querySelector('#app').innerHTML = `
    <main class="p-6 max-w-xl mx-auto">
      <h1 class="text-2xl font-bold">ก๋วยเตี๋ยวเรือลุงสมชาย</h1>
      <p class="mt-2 text-gray-600">น้ำซุปเข้มข้น พร้อมเสิร์ฟ</p>
      <a href="/product" data-link class="mt-4 inline-block bg-orange-600 text-white px-4 py-2 rounded">
        ไปหน้าสินค้า
      </a>
    </main>
  `
}