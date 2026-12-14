export function homePage() {
  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-50 text-gray-800">
      <nav class="bg-orange-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <a href="/" data-link class="font-bold text-lg">🍜 ก๋วยเตี๋ยวเรือลุงสมชาย</a>
        <div class="space-x-4 text-sm">
          <a href="/" data-link class="hover:underline font-semibold">หน้าแรก</a>
          <a href="/product" data-link class="hover:underline">เมนูสินค้า</a>
          <a href="/cart" data-link class="hover:underline">ตะกร้า</a>
          <a href="/profile" data-link class="hover:underline">โปรไฟล์</a>
        </div>
      </nav>

      <div class="max-w-2xl mx-auto text-center py-24 px-4">
        <span class="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
          สูตรเด็ดต้นตำรับกว่า 30 ปี
        </span>
        <h1 class="text-4xl font-bold mt-4">ก๋วยเตี๋ยวเรือลุงสมชาย</h1>
        <p class="mt-3 text-gray-600">
          น้ำซุปเข้มข้น หอมเครื่องเทศ เคี่ยวนานกว่า 6 ชั่วโมง เส้นเหนียวนุ่ม พร้อมเสิร์ฟร้อนๆ
        </p>
        <a href="/product" data-link class="mt-8 inline-block bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-3 rounded-lg shadow transition">
          ดูเมนูก๋วยเตี๋ยว →
        </a>
      </div>
    </div>
  `
}