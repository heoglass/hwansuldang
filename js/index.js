$(document).ready(function () {
  const $menuBar = $("#menuBar");
  const $hamburger = $(".hamburgerIcon");

  // ✅ 햄버거 클릭 시 메뉴 열기/닫기
  $hamburger.on("click", function (e) {
    e.stopPropagation(); // 클릭 이벤트가 body로 전달되지 않게
    $menuBar.toggleClass("show");
  });

  // ✅ 메뉴바 내부 클릭 시 닫히지 않도록 방지
  $menuBar.on("click", function (e) {
    e.stopPropagation();
  });

  // ✅ 메뉴바 외부 영역 클릭 시 닫기
  $(document).on("click", function () {
    if ($menuBar.hasClass("show")) {
      $menuBar.removeClass("show");
    }
  });

  // ✅ 스크롤 이벤트 (section04 진입/위로 스크롤 시 동작)
  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();
    const section04Top = $("#section04").offset().top;

    // header 내려오기
    if (scrollTop + windowHeight > section04Top + 100) {
      $("header").addClass("show");
    } else {
      $("header").removeClass("show");
    }

    // section04에서 위로 스크롤 시 menuBar 닫기
    const scrollDirection = detectScrollDirection();
    if (
      scrollTop + windowHeight > section04Top - 200 &&
      scrollDirection === "up"
    ) {
      $menuBar.removeClass("show");
    }
  });

  const $titles = $(".title");

  function checkVisible() {
    const windowHeight = $(window).height();
    const scrollTop = $(window).scrollTop();

    $titles.each(function () {
      const $el = $(this);
      const elTop = $el.offset().top;
      const elHeight = $el.outerHeight();

      // 요소가 화면 안으로 완전히 들어왔을 때
      if (scrollTop + windowHeight > elTop + elHeight / 2) {
        $el.addClass("show");
      }
    });
  }

  $(window).on("scroll", checkVisible);
  checkVisible(); // 페이지 진입 시 1회 실행
});

// 🔸 스크롤 방향 감지 함수
let lastScrollTop = 0;
function detectScrollDirection() {
  const st = $(window).scrollTop();
  let direction = "";
  if (st > lastScrollTop) direction = "down";
  else if (st < lastScrollTop) direction = "up";
  lastScrollTop = st;
  return direction;
}
