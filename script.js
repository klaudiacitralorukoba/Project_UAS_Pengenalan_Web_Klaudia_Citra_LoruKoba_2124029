/* =====================================================
   FITUR INTERAKTIF PENDUKUNG
   JavaScript tidak termasuk poin utama Grid dan Flexbox.
   Bagian ini dipakai agar dashboard lebih interaktif.
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const resetTasks = document.getElementById("resetTasks");
const taskItems = document.querySelectorAll(".task-item");
const searchInput = document.getElementById("searchInput");
const searchableSections = document.querySelectorAll(".searchable");

/* =====================================================
   FITUR 1: MEMBUKA DAN MENUTUP SIDEBAR
   Fitur ini membantu tampilan mobile.
===================================================== */

menuToggle.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});

/* =====================================================
   FITUR 2: MEMBERI TANDA PADA TUGAS YANG SELESAI
   Jika checkbox dicentang, teks tugas akan dicoret.
===================================================== */

taskItems.forEach(function (item) {
  const checkbox = item.querySelector("input");

  function updateTask() {
    if (checkbox.checked) {
      item.classList.add("done");
    } else {
      item.classList.remove("done");
    }
  }

  checkbox.addEventListener("change", updateTask);
  updateTask();
});

/* =====================================================
   FITUR 3: RESET SEMUA TUGAS
   Tombol reset menghapus semua centang pada daftar tugas.
===================================================== */

resetTasks.addEventListener("click", function () {
  taskItems.forEach(function (item) {
    const checkbox = item.querySelector("input");
    checkbox.checked = false;
    item.classList.remove("done");
  });
});

/* =====================================================
   FITUR 4: PENCARIAN SEDERHANA
   Fitur ini menyaring bagian dashboard berdasarkan kata kunci.
===================================================== */

searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.toLowerCase();

  searchableSections.forEach(function (section) {
    const text = section.textContent.toLowerCase();

    if (text.includes(keyword)) {
      section.classList.remove("hidden-by-search");
    } else {
      section.classList.add("hidden-by-search");
    }
  });
});