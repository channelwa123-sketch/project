export function cartPage() {
  document.querySelector('#app').innerHTML = `
    <main class="p-6 max-w-xl mx-auto">
      <h1 class="text-2xl font-bold mb-4">ตะกร้า</h1>
      <div class="border p-4 rounded space-y-2">
        <div class="flex justify-between"><span>ก๋วยเตี๋ยวเรือหมู x1</span><span>฿50</span></div>
        <div class="flex justify-between font-bold border-t pt-2"><span>รวม</span><span>฿50</span></div>
        <button onclick="alert('สั่งแล้ว')" class="mt-3 w-full bg-orange-600 text-white py-2 rounded">
          สั่งซื้อ
        </button>
      </div>
    </main>
  `
}