// DARK MODE

const themeToggle = document.getElementById("themeToggle");

if(themeToggle){

  themeToggle.onclick = () => {

    document.body.classList.toggle("dark-mode");

  };

}

/* FLOATING SCROLL */

const cards = document.querySelectorAll(
".hero-card, .gallery-card, .product-item, .outfit-card"
);

window.addEventListener("scroll", () => {

  let scrollY = window.scrollY;

  cards.forEach((card, index) => {

    card.style.transform =
    `translateY(${scrollY * 0.01 * (index + 1)}px)`;

  });

});

/* APPEAR ANIMATION */

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

});

document.querySelectorAll(
".gallery-card, .hero-card, .editorial-text, .product-item, .outfit-card"
).forEach(el => {

  el.classList.add("hidden");

  observer.observe(el);

});

/* SEARCH SYSTEM */

const searchInput = document.getElementById("searchInput");

if(searchInput){

  searchInput.addEventListener("keyup", () => {

    let filter = searchInput.value.toLowerCase();

    let products = document.querySelectorAll(".product-item");

    products.forEach(product => {

      let text =
      product.innerText.toLowerCase();

      if(text.includes(filter)){

        product.style.display = "block";

      }

      else{

        product.style.display = "none";

      }

    });

  });

}

/* OUTFIT BUILDER */

const outfitButtons =
document.querySelectorAll(".add-outfit");

const outfitPreview =
document.getElementById("outfitPreview");

if(outfitButtons.length > 0){

  outfitButtons.forEach(button => {

    button.onclick = () => {

      let itemName =
      button.parentElement.querySelector("h2").innerText;

      let item =
      document.createElement("div");

      item.classList.add("preview-item");

      item.innerText = itemName;

      outfitPreview.appendChild(item);

    };

  });

}