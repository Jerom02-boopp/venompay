// Screenshot slider (autoscroll)
let slideIndex = 0;
function cycleSlides() {
  const slides = document.querySelector(".slides");
  const images = slides.querySelectorAll("img");
  slideIndex = (slideIndex + 1) % images.length;
  slides.scrollTo({
    left: slideIndex * images[0].clientWidth,
    behavior: "smooth",
  });
}
setInterval(cycleSlides, 3000);

// Testimonials – auto-generated (30 countries × 5)
const countries = [
  "USA", "UK", "Canada", "Australia", "Nigeria", "Kenya", "South Africa", "Germany", "France", "Brazil",
  "India", "Pakistan", "Ghana", "Egypt", "UAE", "Singapore", "Malaysia", "Philippines", "Italy", "Spain",
  "Japan", "China", "Russia", "Mexico", "Uganda", "Tanzania", "Zimbabwe", "Turkey", "Saudi Arabia", "Bangladesh"
];

const testimonials = [
  "This bot changed my trading game forever!",
  "Profits are consistent and smooth — highly recommend.",
  "No stress, just results. One of the best I've used.",
  "Fantastic customer support and a killer algorithm.",
  "Passed my prop firm challenge in 4 days!"
];

function loadTestimonials() {
  const container = document.getElementById("testimonial-slider");
  countries.forEach((country) => {
    for (let i = 0; i < 5; i++) {
      const box = document.createElement("div");
      box.innerHTML = `<strong>${country}</strong><p>“${testimonials[i]}”</p>`;
      container.appendChild(box);
    }
  });
}
loadTestimonials();

// Review Form (EmailJS – requires real setup)
document.getElementById("reviewForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = this.name.value;
  const review = this.review.value;

  // Replace this block with real EmailJS or FormSubmit integration
  const mailtoLink = `mailto:jeromtrades01@gmail.com?subject=New Review from ${name}&body=${encodeURIComponent(review)}`;
  window.location.href = mailtoLink;

  document.getElementById("review-status").textContent = "Thank you! Your review has been sent.";
  this.reset();
});
