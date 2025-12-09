const pages = document.querySelector(".page-size");
const sliderContainer = document.querySelector(".slider-container");
const package = document.querySelector(".packages");
const toggle = document.querySelector(".toggle");
const pricing = document.querySelector(".pricing");
const pill = document.querySelector(".billing");

function discountRender() {
  const screenWidth = window.innerWidth;
  if (screenWidth < 768) {
    text.innerHTML = "-25%";
  } else {
    text.innerHTML = "25% discount";
  }
}
const text = document.createElement("span");
text.classList.add("pill", "hidden");
discountRender();

pill.appendChild(text);

const label = document.createElement("label");
label.classList.add("switch");

const input = document.createElement("input");
input.type = "checkbox";
input.name = "subscription";
input.checked = false;

const span = document.createElement("span");
span.classList.add("slide");

input.addEventListener("change", () => {
  input.checked = input.checked;
  if (input.checked) {
    text.classList.remove("hidden");
  } else {
    text.classList.add("hidden");
  }
});

label.appendChild(input);
label.appendChild(span);
toggle.appendChild(label);

fetch("data.json")
  .then((res) => res.json())
  .then((item) => {
    const div = document.createElement("span");
    div.innerHTML = item[0].page + " PAGEVIEWS";

    const div2 = document.createElement("span");
    div2.classList.add("page-cost");
    div2.innerHTML = item[0].cost;

    const div4 = document.createElement("input");
    div4.type = "range";
    div4.min = 0;
    div4.max = 4;
    div4.value = 0;
    div4.classList.add("slider");

    div4.addEventListener("input", function () {
      const index = Number(div4.value);
      const percentage = (index / div4.max) * 100;
      div4.style.background = `
    linear-gradient(
    to right,
    hsl(174, 86%, 45%) 0%,
    hsl(174, 86%, 45%) ${percentage}%,
    hsl(224, 65%, 95%) ${percentage}%,
    hsl(224, 65%, 95%) 100%
    )
    `;
      div.innerHTML = item[index].page + " PAGEVIEWS";
      div2.innerHTML = item[index].cost;
    });

    pages.appendChild(div);
    sliderContainer.appendChild(div4);
    pricing.appendChild(div2);
  })
  .catch((err) => console.log(err));
