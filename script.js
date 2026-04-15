document.addEventListener("DOMContentLoaded", () => {

    // =====================
    // REVEAL ANIMATION
    // =====================
    const revealItems = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    });

    revealItems.forEach(el => observer.observe(el));


    // =====================
    // MODAL
    // =====================
    const modal = document.getElementById("modal");
    const openBtn = document.getElementById("openForm");
    const closeBtn = document.querySelector(".close");

    if (openBtn && modal) {
        openBtn.addEventListener("click", () => {
            modal.style.display = "flex";

            setTimeout(() => {
                modal.classList.add("show");
            }, 10);
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener("click", () => {
            modal.classList.remove("show");

            setTimeout(() => {
                modal.style.display = "none";
            }, 300);
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("show");

            setTimeout(() => {
                modal.style.display = "none";
            }, 300);
        }
    });


    // =====================
    // FORM SUBMIT (TELEGRAM)
    // =====================
    const form = document.getElementById("bookingForm");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (form.honeypot.value) return;

            const button = form.querySelector("button");

            button.classList.add("loading");
            button.disabled = true;
            button.textContent = "Отправка...";
            button.style.opacity = "0.7";

            const TOKEN = "7885743236:AAGYXM6R2AR5ZPpz8k4ml66z3-7V_ZTAsUg";
            const CHAT_ID = "6360234334";

            const message = `
📸 Новая заявка

👤 Имя: ${form.name.value}
📞 Телефон: ${form.phone.value}
📧 Email: ${form.email.value || "не указан"}
💬 Telegram: ${form.telegram.value || "не указан"}
`;

            const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

            try {
                const res = await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: message
                    })
                });

                const data = await res.json();

                if (!data.ok) throw new Error();

                showToast("Заявка отправлена 🚀");

                form.reset();

                if (modal) modal.style.display = "none";

            } catch (err) {
                alert("Ошибка отправки");
            } finally {
                button.classList.remove("loading");
                button.disabled = false;
                button.textContent = "Отправить";
                button.style.opacity = "1";
            }
        });
    }


    // =====================
    // LIGHTBOX
    // =====================
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    if (lightbox && lightboxImg) {

        document.querySelectorAll("#portfolio .img, .ba-images img").forEach(img => {
            img.addEventListener("click", () => {
                lightbox.style.display = "flex";
                lightboxImg.src = img.src;
            });
        });

        lightbox.addEventListener("click", () => {
            lightbox.style.display = "none";
            lightboxImg.src = "";
        });
    }


    // =====================
    // TOAST
    // =====================
    function showToast(message) {
        const toast = document.getElementById("toast");

        toast.textContent = message;

        toast.style.opacity = "1";
        toast.style.transform = "translateY(0) scale(1)";
        toast.style.background = "rgba(0,0,0,0.85)";
        toast.style.color = "#fff";
        toast.style.padding = "14px 18px";
        toast.style.borderRadius = "12px";
        toast.style.backdropFilter = "blur(10px)";
        toast.style.transition = "0.35s ease";

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px) scale(0.98)";
        }, 2500);
    }
// 👇 ВОТ СЮДА ВСТАВЛЯЕШЬ ПАРАЛЛАКС
    const hero = document.querySelector(".hero");
    const heroBg = document.querySelector(".hero-bg");
let lastScroll = 0;
    if (hero && heroBg) {
        window.addEventListener("scroll", () => {
            const rect = hero.getBoundingClientRect();
            const speed = rect.top * 0.3;
            lastScroll += (speed - lastScroll) * 0.1; // плавность
            heroBg.style.transform = `translateY(${speed}px) scale(1.2)`;
        });
    }

});