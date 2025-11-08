$(document).ready(function () {
  $("#mobile_btn").on("click", function () {
    $("#mobile_menu").toggleClass("active");
    $("#mobile_btn").find("i").toggleClass("fa-bars fa-xmark");
  });

  const sections = $("section");
  const navItems = $(".nav-item");

  $(window).on("scroll", function () {
    const header = $("header");
    const scrollPosition = $(window).scrollTop() - header.outerHeight();

    let activeSectionIndex = 0;

    if (scrollPosition <= 0) {
      header.css("box-shadow", "none");
    } else {
      header.css("box-shadow", "5px 1px 5px rgba(0, 0, 0, 0.1");
    }

    sections.each(function (i) {
      const section = $(this);
      const sectionTop = section.offset().top - 96;
      const sectionBottom = sectionTop + section.outerHeight();

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        activeSectionIndex = i;
        return false;
      }
    });

    navItems.removeClass("active");
    $(navItems[activeSectionIndex]).addClass("active");
  });

  function revealHeader() {
    //Apenas parte inicial abaixo
    ScrollReveal().reveal("#cta .title, #cta .description, #cta #cta_buttons", {
      origin: "left",
      duration: 2000,
      distance: "20%",
      interval: 200, // aplica um delay automático entre cada elemento
    });

    ScrollReveal().reveal(".shape, #banner", {
      origin: "right",
      duration: 2000,
      distance: "20%",
      interval: 50,
    });

    ScrollReveal().reveal("#facebook_button", {
      origin: "left",
      duration: 2000,
      distance: "200%",
      delay: 500,
    });

    ScrollReveal().reveal("#cta #instagram_button", {
      origin: "left",
      duration: 2000,
      distance: "200%",
      delay: 600,
    });

    ScrollReveal().reveal("#cta #whatsapp_button", {
      origin: "left",
      duration: 2000,
      distance: "200%",
      delay: 700,
    });
  }

  function revealDishes() {
    // Pratos abaixo
    ScrollReveal().reveal(
      ".dish, .dish-title, #descroption_dish, .dish-rate, .dish-price",
      {
        origin: "left",
        duration: 2000,
        distance: "20%",
        interval: 50,
      }
    );
  }

  function revealFeedback() {
    // Feedback abaixo
    ScrollReveal().reveal("#testimonial_chef", {
      origin: "left",
      duration: 1000,
      distance: "20%",
    });

    ScrollReveal().reveal(".feedback, .section-title, .section-subtitle", {
      origin: "right",
      duration: 1000,
      distance: "20%",
      interval: 100,
    });

    ScrollReveal().reveal("#btn_ver", {
      origin: "right",
      duration: 1000,
      distance: "70%",
      delay: 550,
    });
  }

  function revealFooter() {
    //Footer abaixo
    ScrollReveal().reveal("#copyright", {
      origin: "left",
      duration: 1000,
      distance: "20%",
    });

    ScrollReveal().reveal("#footer_wahatsapp", {
      origin: "right",
      duration: 1000,
      distance: "20%",
      delay: 300,
    });

    ScrollReveal().reveal("#footer_instagram", {
      origin: "right",
      duration: 1000,
      distance: "20%",
      delay: 400,
    });

    ScrollReveal().reveal("#footer_facebook", {
      origin: "right",
      duration: 1000,
      distance: "20%",
      delay: 500,
    });
  }

  function initScrollReveal() {
    revealHeader();
    revealDishes();
    revealFeedback();
    revealFooter();
  }

  initScrollReveal();
});
