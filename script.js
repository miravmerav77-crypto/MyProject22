/*
=========================================================
اسم المشروع : منصة حجز الرحلات السياحية Sky Travel
اسم الملف : script.js

وصف الملف:
هذا الملف مسؤول عن إضافة التفاعل للموقع مثل:
- الوضع الليلي (Dark Mode)
- عداد الإحصائيات المتحرك
- العد التنازلي للعروض
- البحث عن الوجهات
=========================================================
*/


/* ========================================= */
/* 1- زر الوضع الليلي (Dark Mode) */
/* ========================================= */

let darkBtn = document.getElementById("darkModeBtn");

// عند الضغط على الزر يتم تفعيل/إلغاء الوضع الليلي
darkBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

});


/* ========================================= */
/* 2- عداد الإحصائيات المتحرك */
/* ========================================= */

let customers = document.getElementById("customers");
let trips = document.getElementById("trips");
let countries = document.getElementById("countries");

// قيم البداية
let c = 0;
let t = 0;
let co = 0;

// دالة تشغيل العدادات
function startCounters() {

    let counter = setInterval(function () {

        // زيادة الأرقام تدريجياً
        if (c < 1200) customers.innerText = ++c;
        if (t < 350) trips.innerText = ++t;
        if (co < 45) countries.innerText = ++co;

        // إيقاف العداد عند الوصول للقيم النهائية
        if (c >= 1200 && t >= 350 && co >= 45) {
            clearInterval(counter);
        }

    }, 20);
}

// تشغيل العدادات عند فتح الصفحة
startCounters();


/* ========================================= */
/* 3- العد التنازلي للعرض */
/* ========================================= */

let countdown = document.getElementById("countdown");

// تحديد وقت افتراضي (مثلاً 2 ساعة)
let time = 2 * 60 * 60; // بالثواني

function updateCountdown() {

    let hours = Math.floor(time / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    // تنسيق الرقم ليظهر بشكل جميل
    countdown.innerHTML =
        String(hours).padStart(2, "0") + " : " +
        String(minutes).padStart(2, "0") + " : " +
        String(seconds).padStart(2, "0");

    // تقليل الوقت
    time--;

    // عند انتهاء الوقت
    if (time < 0) {
        countdown.innerHTML = "انتهى العرض";
        clearInterval(timer);
    }
}

// تشغيل العد التنازلي كل ثانية
let timer = setInterval(updateCountdown, 1000);


/* ========================================= */
/* 4- البحث عن الوجهات */
/* ========================================= */

let searchInput = document.getElementById("searchInput");

// كل ما المستخدم يكتب يتم التصفية
searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        let title = card.querySelector("h3").innerText.toLowerCase();

        // إظهار أو إخفاء الكارد حسب البحث
        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});
/* ===================================================== */
/* زر العودة للأعلى */
/* ===================================================== */

let topBtn = document.getElementById("topBtn");

// عند التمرير يظهر الزر
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

// عند الضغط يرجع لأعلى الصفحة
topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
/* ===================================================== */
/* نافذة الحجز Popup */
/* ===================================================== */

// فتح النافذة عند الضغط على "احجز رحلتك الآن"
let btn = document.querySelector(".btn");
let popup = document.getElementById("bookingPopup");
let closeBtn = document.getElementById("closePopup");

btn.addEventListener("click", function (e) {
    e.preventDefault();
    popup.style.display = "flex";
});

// إغلاق النافذة
closeBtn.addEventListener("click", function () {
    popup.style.display = "none";
});

// إغلاق عند الضغط خارج الصندوق
window.addEventListener("click", function (e) {
    if (e.target == popup) {
        popup.style.display = "none";
    }
});

// عند إرسال الفورم
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("تم تأكيد الحجز بنجاح 🎉");

    popup.style.display = "none";
});