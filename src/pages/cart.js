export function cartPage() {
  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-50 text-gray-800">
      <nav class="bg-orange-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <a href="/" data-link class="font-bold text-lg">🍜 ก๋วยเตี๋ยวเรือลุงสมชาย</a>
        <div class="space-x-4 text-sm">
          <a href="/" data-link class="hover:underline">หน้าแรก</a>
          <a href="/product" data-link class="hover:underline">เมนูสินค้า</a>
          <a href="/cart" data-link class="hover:underline font-semibold">ตะกร้า</a>
          <a href="/profile" data-link class="hover:underline">โปรไฟล์</a>
        </div>
      </nav>

      <div class="max-w-xl mx-auto py-10 px-4">
        <h1 class="text-3xl font-bold mb-6">ตะกร้าสินค้า</h1>
        
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div class="flex justify-between py-3 border-b border-gray-100">
            <div>
              <p class="font-medium">ก๋วยเตี๋ยวเรือหมูน้ำตก (เส้นเล็ก)</p>
              <p class="text-sm text-gray-500">จำนวน 1 ชาม</p>
            </div>
            <span class="font-semibold">฿50</span>
          </div>

          <div class="flex justify-between py-3 border-b border-gray-100">
            <div>
              <p class="font-medium">กากหมูเจียวกรอบ</p>
              <p class="text-sm text-gray-500">จำนวน 2 ถ้วย</p>
            </div>
            <span class="font-semibold">฿40</span>
          </div>

          <div class="flex justify-between items-center mt-5 pt-2">
            <span class="font-medium text-gray-600">ยอดรวมทั้งหมด</span>
            <span class="text-2xl font-bold text-orange-600">฿90</span>
          </div>

          <div class="mt-6 flex gap-3">
            <a href="/product" data-link class="w-1/2 text-center border border-gray-300 py-2 rounded-lg hover:bg-gray-50">
              ← เลือกเพิ่ม
            </a>
            <button onclick="alert('สั่งซื้อสำเร็จ! กำลังเตรียมก๋วยเตี๋ยวให้คุณ')" class="w-1/2 bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 rounded-lg cursor-pointer">
              ยืนยันการสั่งซื้อ
            </button>
          </div>
        </div>
      </div>
    </div>
  `
}