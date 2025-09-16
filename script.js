const translations = {
  ar: {home:"الرئيسية",products:"المنتجات",about:"عن الشركة",contact:"تواصل معنا",welcome:"مرحبا بك في متجر أمجاد",intro:"هنا تجد جميع منتجاتنا الرقمية وخدماتنا المميزة.",shop_now:"تسوق الآن"},
  en: {home:"Home",products:"Products",about:"About",contact:"Contact",welcome:"Welcome to Amjad Shop",intro:"Here you can find all our digital products and services.",shop_now:"Shop Now"}
};

let currentLang = "ar";
document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.getElementById("lang-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";
  document.querySelectorAll("[data-key]").forEach(el => {
    el.textContent = translations[currentLang][el.dataset.key];
  });
});
