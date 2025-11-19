document.addEventListener("DOMContentLoaded", function () {
  // تحديث سنة الحقوق في الفوتر
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // قائمة الجوال
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("is-open");
    });
  }

  // تمرير سلس عند الضغط على روابط الأقسام
  var links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href").substring(1);
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        // إغلاق القائمة في الجوال بعد الضغط على رابط
        if (navMenu && navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
        }
      }
    });
  });
});