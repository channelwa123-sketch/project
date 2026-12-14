export function profilePage() {
  document.querySelector('#app').innerHTML = `
    <main class="p-6 max-w-xl mx-auto">
      <h1 class="text-2xl font-bold">โปรไฟล์</h1>
      <p class="mt-2">ชื่อ: นาย จักรวัฒน์ แก้วจันที</p>
      <p>สาขา: เทคโนโลยีสารสนเทศ</p>
      <a href="/" data-link class="mt-4 inline-block underline">← กลับหน้าแรก</a>
    </main>
  `
}