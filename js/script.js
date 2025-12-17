const scriptURL = "https://script.google.com/macros/s/AKfycbziiiEl1V7ppIR1a7cZSEgb_jrQCvtK8zUcVfkIdLcsLVJ6siM4orAJ-1T9hB9d7aiAsw/exec";
const form = document.forms["submit-to-google-sheet"];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((res) => res.json())
    .then((data) => {
      alert("✅ Berhasil! Row: " + data.row);
      form.reset();
    })
    .catch((err) => {
      alert("❌ Gagal kirim. Buka Console (F12) untuk detail.");
      console.error(err);
    });
});
