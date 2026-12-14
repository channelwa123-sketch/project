export function profilePage() {
  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-50 text-gray-800">
      <nav class="bg-orange-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <a href="/" data-link class="font-bold text-lg">🍜 ก๋วยเตี๋ยวเรือลุงสมชาย</a>
        <div class="space-x-4 text-sm">
          <a href="/" data-link class="hover:underline">หน้าแรก</a>
          <a href="/product" data-link class="hover:underline">เมนูสินค้า</a>
          <a href="/cart" data-link class="hover:underline">ตะกร้า</a>
          <a href="/profile" data-link class="hover:underline font-semibold">โปรไฟล์</a>
        </div>
      </nav>

      <div class="max-w-lg mx-auto py-10 px-4">
        <h1 class="text-3xl font-bold">โปรไฟล์</h1>
        
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mt-4 space-y-2">
          <p><span class="text-gray-500">ชื่อ:</span> นาย จักรวัฒน์ แก้วจันที</p>
          <p><span class="text-gray-500">สาขา:</span> เทคโนโลยีสารสนเทศ</p>
          <p><span class="text-gray-500">เบอร์โทร:</span> 089-123-4567</p>
          <p><span class="text-gray-500">ที่อยู่จัดส่ง:</span> หอพักนักศึกษา ต.ตลาด อ.เมือง จ.มหาสารคาม</p>
        </div>

        <a href="/" data-link class="mt-6 inline-block underline text-orange-600 hover:text-orange-700">
          ← กลับหน้าแรก
        </a>
      </div>
    </div>
  `
}