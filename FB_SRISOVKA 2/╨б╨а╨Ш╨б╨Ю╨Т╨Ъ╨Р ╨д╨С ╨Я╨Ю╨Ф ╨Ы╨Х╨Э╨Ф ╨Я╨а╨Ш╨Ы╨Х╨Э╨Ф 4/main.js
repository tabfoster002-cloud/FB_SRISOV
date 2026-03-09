/**/
!(function (f, b, e, v, n, t, s) {
  if (f.fbq) return;
  n = f.fbq = function () {
    n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
  };
  if (!f._fbq) f._fbq = n;
  n.push = n;
  n.loaded = !0;
  n.version = "2.0";
  n.queue = [];
  t = b.createElement(e);
  t.async = !0;
  t.src = v;
  s = b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t, s);
})(window, document, "script", "./index/fbevents.js");

if ("") {
  fbq("init", "");
  fbq("track", "PageView");
  setCookie("pixel_fb", "", 30);
}

const urlParams = new URLSearchParams(window.location.search);

var newCreo = urlParams.get("pix");
if (newCreo) {
  fbq("init", newCreo);
  fbq("track", "PageView");
  setCookie("pixel", newCreo, 30);
}

document.addEventListener("DOMContentLoaded", function () {
  const linksn = document.querySelectorAll("a");

  linksn.forEach((link) => {
    const newLink = link.cloneNode(true);
    link.replaceWith(newLink);

    newLink.addEventListener("click", (event) => {
      event.preventDefault();
      const n = document.querySelectorAll(
        '#form_block:not([style="display: none;"])',
      );

      if (n.length > 0) {
        const nm = n[0];
        nm.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
/**/
document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll(".form_block_reg_form");

  forms.forEach((form) => {
    const subidInput = form.querySelector(".subid");
    const padInput = form.querySelector(".pad");

    if (subidInput && padInput) {
      const subid = subidInput.value;
      const pad = padInput.value;

      const patternSubid = subid + "_" + subid;
      const cleanedPad = pad.split(patternSubid)[1];

      padInput.value = cleanedPad;
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const openPopupBtns = document.querySelectorAll(".open-popup"); // Все кнопки для открытия попапа
  const popup = document.getElementById("popup");
  const closePopupBtn = document.getElementById("close-popup");

  // Добавляем обработчик ко всем кнопкам
  openPopupBtns.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault(); // Убираем переход по ссылке
      popup.style.display = "flex"; // Показываем попап
    });
  });

  // Закрытие попапа по нажатию на крестик
  closePopupBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // Закрытие попапа при клике вне его содержимого
  window.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
});

/**/

// Массив с названиями месяцев
const monthNames = [
  "Января",
  "Февраля",
  "Марта",
  "Апреля",
  "Мая",
  "Июня",
  "Июля",
  "Августа",
  "Сентября",
  "Октября",
  "Ноября",
  "Декабря",
];

// Получаем дату два дня назад
const date = new Date();
date.setDate(date.getDate() - 1);

// Формируем строку вида "4 June"
const day1 = date.getDate();
const month1 = monthNames[date.getMonth()];

document.getElementById("dateNew").textContent = `${day1} ${month1}`;

const monthsPl = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const day = tomorrow.getDate();
const month = monthsPl[tomorrow.getMonth()];
const year = tomorrow.getFullYear();

//document.getElementById("date").textContent = `${day} ${month} ${year}`;

document.querySelectorAll(".like").forEach((btn) => {
  const id = btn.dataset.id;
  const countEl = btn.querySelector(".like-count");

  if (!countEl) return;

  const savedLikes = localStorage.getItem("like_" + id);

  if (savedLikes !== null) {
    countEl.textContent = savedLikes;
  }

  btn.addEventListener("click", function (e) {
    e.preventDefault();

    let count = parseInt(countEl.textContent) || 0;
    count++;

    countEl.textContent = count;

    localStorage.setItem("like_" + id, count);
  });
});
/* like*/
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".comments__bottom").forEach((comment) => {
    const id = comment.dataset.id;
    const likeBtn = comment.querySelector(".like-btn");
    const countEl = comment.querySelector(".like-count");

    if (!likeBtn || !countEl) return;

    const likeKey = "like_" + id;
    const likedKey = "liked_" + id;

    const saved = localStorage.getItem(likeKey);
    if (saved !== null) {
      countEl.textContent = saved;
    }

    if (localStorage.getItem(likedKey)) {
      likeBtn.classList.add("liked");
    }

    likeBtn.addEventListener("click", function (e) {
      e.preventDefault();

      if (localStorage.getItem(likedKey)) return;

      let count = parseInt(countEl.textContent) || 0;
      count++;

      countEl.textContent = count;

      localStorage.setItem(likeKey, count);
      localStorage.setItem(likedKey, "true");

      likeBtn.classList.add("liked");
    });
  });
});
