const revealSections = document.querySelectorAll(".reveal");
const revealItems = document.querySelectorAll(".reveal-item");

revealItems.forEach((item, index) => {
  const delay = Math.min(index * 120, 600);
  item.style.transitionDelay = `${delay}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealSections.forEach((section) => observer.observe(section));

const signalForm = document.querySelector(".signal-form");
if (signalForm) {
  signalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    signalForm.classList.add("sent");
    const button = signalForm.querySelector("button");
    if (button) {
      button.textContent = "Signal sent";
    }
  });
}
