export function productPage() {
  const items = [
    ['ก๋วยเตี๋ยวเรือหมู', 50],
    ['ต้มยำหมูเด้ง', 55],
    ['บะหมี่แห้งหมูกรอบ', 60],
  ]

  document.querySelector('#app').innerHTML = `
    <main class="p-6 max-w-2xl mx-auto">
      <h1 class="text-2xl font-bold mb-4">เมนู</h1>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${items.map(([name, price]) => `
          <div class="border p-3 rounded">
            <p class="font-semibold">${name}</p>
            <p class="text-orange-600 mt-1">฿${price}</p>
            <button onclick="alert('เพิ่ม ${name}')" class="mt-2 text-sm bg-gray-800 text-white px-3 py-1 rounded">
              ใส่ตะกร้า
            </button>
          </div>
        `).join('')}
      </div>
    </main>
  `
}