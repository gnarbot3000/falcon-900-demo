(function () {
  var main = document.getElementById("gallery-main");
  if (!main) return;
  var thumbs = document.querySelectorAll(".thumbs button");
  var overlay = document.getElementById("enlarge");
  var overlayImg = overlay ? overlay.querySelector("img") : null;

  function setMain(src, btn) {
    main.src = src;
    thumbs.forEach(function (b) { b.classList.remove("is-on"); });
    if (btn) btn.classList.add("is-on");
  }

  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = btn.getAttribute("data-full");
      if (src) setMain(src, btn);
    });
  });

  function openEnlarge() {
    if (!overlay || !overlayImg) return;
    overlayImg.src = main.src;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }
  function closeEnlarge() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  main.addEventListener("click", openEnlarge);
  if (overlay) {
    overlay.addEventListener("click", closeEnlarge);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeEnlarge();
    });
  }
})();
