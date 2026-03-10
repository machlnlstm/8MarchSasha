// Додаємо обробник події руху миші по всьому документу
document.addEventListener("mousemove", parallax);

// Функція, яка створює ефект паралаксу
function parallax(e) {

    // Знаходимо всі елементи з класом parallax
    this.querySelectorAll(".parallax").forEach(parallax => {

        // Отримуємо швидкість руху елемента з атрибуту data-speed
        const speed = parallax.getAttribute("data-speed");

        // Обчислюємо зміщення по осі X залежно від позиції миші
        const x = (window.innerWidth - e.pageX * speed) / 100;

        // Обчислюємо зміщення по осі Y залежно від позиції миші
        const y = (window.innerHeight - e.pageY * speed) / 100;

        // Переміщуємо елемент, створюючи ефект паралаксу
        parallax.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
}