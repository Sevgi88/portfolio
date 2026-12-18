function surprizGoster() {
  let dansci = document.getElementById("dansci");
  if (dansci.style.display === "none") {
    dansci.style.display = "block";
  } else {
    dansci.style.display = "none";
  }
  alert("Sürpriz'e hoş geldin 👑🖤");
}
function modDegistir() {
  document.body.classList.toggle("dark-mode");
}
document.addEventListener("DOMContentLoaded", function() {
  let form = document.getElementById("iletisimFormu");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let ad = document.getElementById("ad").value;
    let email = document.getElementById("email").value;
    let mesaj = document.getElementById("mesaj").value;

    if (ad === "" || email === "" || mesaj === "") {
      alert("Lütfen tüm alanları doldur!");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("Lütfen geçerli bir e-posta yaz!");
      return;
    }
    alert("Mesajın gönderildi, teşekkürler!");
    form.reset();
  });
});