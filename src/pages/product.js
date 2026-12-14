export function productPage() {
  const menus = [
    { name: "ก๋วยเตี๋ยวเรือหมูน้ำตก", desc: "หมูสด หมูตุ๋น ลูกชิ้นหมู น้ำซุปเข้มข้น", price: 50 },
    { name: "ก๋วยเตี๋ยวต้มยำสุโขทัย", desc: "ถั่วลิสงคั่วใหม่ มะนาวแท้ หมูสับเด้ง", price: 55 },
    { name: "บะหมี่แห้งหมูแดงหมูกรอบ", desc: "เส้นบะหมี่ไข่เหนียวนุ่ม ราดซอสสูตรพิเศษ", price: 60 },
    { name: "เย็นตาโฟทรงเครื่อง", desc: "ซอสเต้าหู้ยี้แดงทำเอง ปลาหมึกกรอบ", price: 55 },
    { name: "ก๋วยเตี๋ยวเนื้อตุ๋นยาจีน", desc: "เนื้อน่องลายตุ๋นเปื่อยละลายในปาก", price: 70 },
    { name: "กากหมูเจียวกรอบ", desc: "เจียวใหม่ทุกวัน ทานคู่ก๋วยเตี๋ยวเข้ากันสุดๆ", price: 20 },
  ];

  const menuCards = menus.map(item => `
    <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
      <div>
        <h2 class="text-lg font-bold text-gray-800">${item.name}</h2>
        <p class="text-sm text-gray-500 mt-1">${item.desc}</p>
      </div>
      <div class="flex justify-between items-center mt-5 pt-3 border-t border-gray-100">
        <span class="text-orange-600 font-bold text-lg">฿${item.price}</span>
        <button onclick="alert('เพิ่ม ${item.name} ลงตะกร้าแล้ว!')" class="bg-gray-800 hover:bg-orange-600 text-white text-sm px-4 py-1.5 rounded-lg transition cursor-pointer">
          + ใส่ตะกร้า
        </button>
      </div>
    </div>
  `).join('');

  document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-50 text-gray-800">
      <nav class="bg-orange-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <a href="/" data-link class="font-bold text-lg">🍜 ก๋วยเตี๋ยวเรือลุงสมชาย</a>
        <div class="space-x-4 text-sm">
          <a href="/" data-link class="hover:underline">หน้าแรก</a>
          <a href="/product" data-link class="hover:underline font-semibold">เมนูสินค้า</a>
          <a href="/cart" data-link class="hover:underline">ตะกร้า</a>
          <a href="/profile" data-link class="hover:underline">โปรไฟล์</a>
        </div>
      </nav>

      <div class="max-w-5xl mx-auto py-10 px-4">
        <h1 class="text-3xl font-bold mb-6">เมนูก๋วยเตี๋ยวทั้งหมด</h1>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          ${menuCards}
        </div>
      </div>
    </div>
  `
}