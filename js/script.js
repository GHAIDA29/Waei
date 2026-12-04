
function checkNews() {

    const inputBox = document.getElementById("newsInput");
    const resultBox = document.getElementById("newsResult");

    if (!inputBox || !resultBox) return;

    const text = inputBox.value.trim();
    const lower = text.toLowerCase();

    resultBox.style.display = "block";

    if (text === "") {

        resultBox.style.backgroundColor = "#fff8e7";
        resultBox.style.borderRight = "4px solid #b7791f";

        resultBox.innerHTML =
            "<strong>تنبيه:</strong> فضلاً اكتبي الخبر أولاً.";

        return;
    }

    const officialWords = [
        "رسمي",
        "بيان رسمي",
        "إعلان رسمي",
        "موثوق"
    ];

    const suspiciousWords = [
        "عاجل",
        "انشر قبل الحذف",
        "سري",
        "رابط",
        "جائزة",
        "مكافأة",
        "قديم"
    ];

    const hasOfficialWord = officialWords.some(word =>
        lower.includes(word)
    );

    const hasSuspiciousWord = suspiciousWords.some(word =>
        lower.includes(word)
    );

    if (hasOfficialWord) {

        resultBox.style.backgroundColor = "#e8f8ee";
        resultBox.style.borderRight = "4px solid #1e8449";

        resultBox.innerHTML =
            "<strong>النتيجة: مؤشر إيجابي.</strong>" +
            "<p>يتضمن النص إشارة إلى مصدر رسمي، لكن يجب التأكد من وجود الخبر في الموقع أو الحساب الرسمي للجهة.</p>";

    } else if (hasSuspiciousWord) {

        resultBox.style.backgroundColor = "#fdecea";
        resultBox.style.borderRight = "4px solid #c0392b";

        resultBox.innerHTML =
            "<strong>النتيجة: توجد مؤشرات تستدعي الحذر.</strong>" +
            "<p>قد يحتوي النص على شائعة أو رابط مشبوه. لا تعيدي نشره قبل التحقق من المصادر الرسمية.</p>";

    } else {

        resultBox.style.backgroundColor = "#f4f7f2";
        resultBox.style.borderRight = "4px solid #526d59";

        resultBox.innerHTML =
            "<strong>النتيجة: يحتاج إلى تحقق.</strong>" +
            "<p>لم تظهر مؤشرات واضحة في النص. تحققي من مصدر الخبر وتاريخه قبل تصديقه أو مشاركته.</p>";

    }

}


function fillSample(sampleText) {

    const inputBox = document.getElementById("newsInput");

    if (!inputBox) return;

    inputBox.value = sampleText;

    checkNews();

}


function toggleBox(boxId, buttonId) {

    const box = document.getElementById(boxId);
    const button = document.getElementById(buttonId);

    if (!box) return;

    if (box.style.display === "none") {

        box.style.display = "block";

        if (button) {
            button.textContent = "إخفاء التفاصيل";
        }

    } else {

        box.style.display = "none";

        if (button) {
            button.textContent = "عرض التفاصيل";
        }

    }

}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.getElementById("contactResult").textContent = "تم إرسال رسالتك بنجاح. شكرًا لتواصلك معنا!";
        contactForm.reset();
    });
}
