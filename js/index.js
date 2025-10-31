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

  const $sections = $(".section-scroll section");
  const $header = $("header");
  let currentIndex = 0;
  let isScrolling = false;

  // 스크롤 이동 함수
  function scrollToSection(index) {
    if (index < 0) index = 0;
    if (index >= $sections.length) index = $sections.length - 1;

    isScrolling = true;
    const targetOffset = $sections.eq(index).offset().top;

    $("html, body")
      .stop()
      .animate(
        { scrollTop: targetOffset },
        1000,
        // "easeInOutCubic",
        "swing",
        function () {
          isScrolling = false;
          currentIndex = index;

          // header 제어
          if (currentIndex === 3) {
            $header.addClass("show");
          } else {
            $header.removeClass("show");
          }
        }
      );
  }

  // 휠 이벤트
  $(window).on("wheel", function (e) {
    if (isScrolling) return;

    if (e.originalEvent.deltaY > 0) {
      scrollToSection(currentIndex + 1);
    } else {
      scrollToSection(currentIndex - 1);
    }
  });

  // 터치 스와이프 (모바일)
  let startY = 0;
  $(window).on("touchstart", function (e) {
    startY = e.originalEvent.touches[0].clientY;
  });

  $(window).on("touchend", function (e) {
    const endY = e.originalEvent.changedTouches[0].clientY;
    if (isScrolling) return;

    if (startY - endY > 50) {
      // 아래로 스와이프
      scrollToSection(currentIndex + 1);
    } else if (endY - startY > 50) {
      // 위로 스와이프
      scrollToSection(currentIndex - 1);
    }
  });

  // 초기 위치 (맨 위)
  $(window).scrollTop(0);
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
