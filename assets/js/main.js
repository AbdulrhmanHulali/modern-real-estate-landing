document.addEventListener("DOMContentLoaded", function () {
  const countries = [
    "United States",
    "United Kingdom",
    "United Arab Emirates",
    "Canada",
    "Germany",
    "France",
    "Spain",
    "Italy",
    "Turkey",
  ].sort();
  const locationDatalist = document.getElementById("locationOptions");
  countries.forEach((country) => {
    const option = document.createElement("option");
    option.value = country;
    locationDatalist.appendChild(option);
  });

  const propertyTypes = [
    "Apartment",
    "Villa",
    "Townhouse",
    "Penthouse",
    "Studio",
    "Duplex",
  ];
  const typeSelect = document.getElementById("typeSelect");
  propertyTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type.toLowerCase();
    option.textContent = type;
    typeSelect.appendChild(option);
  });

  const priceSelect = document.getElementById("priceSelect");
  const priceRanges = [
    { val: "50-30", label: "$20k - $30k" },
    { val: "30-50", label: "$30k - $50k" },
    { val: "50-100", label: "$50k - $100k" },
    { val: "100+", label: "$100k+" },
  ];
  priceRanges.forEach((range) => {
    const option = document.createElement("option");
    option.value = range.val;
    option.textContent = range.label;
    priceSelect.appendChild(option);
  });

  var swiper = new Swiper(".residenceSwiper", {
    slidesPerView: 1,
    spaceBetween: 25,
    loop: true,
    centerSlide: true,
    fade: true,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });

  var testiSwiper = new Swiper(".testimonialSwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next-custom",
      prevEl: ".swiper-button-prev-custom",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });
});
