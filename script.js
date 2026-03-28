const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

function setActiveLink() {
  let index = sections.length;

  while (--index && window.scrollY + 110 < sections[index].offsetTop) {}

  navLinks.forEach((link) => link.classList.remove('active'));
  navLinks[index].classList.add('active');
}

setActiveLink();
window.addEventListener('scroll', setActiveLink);

// Optional: smooth scroll behavior for older browsers (anchors do it in modern browsers)
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      event.preventDefault();
      window.scrollTo({ top: targetSection.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// Book Visit modal behavior
const bookVisitBtn = document.getElementById('bookVisitBtn');
const bookVisitModal = document.getElementById('bookVisitModal');
const closeModal = document.getElementById('closeModal');
const visitForm = document.getElementById('visitForm');

bookVisitBtn.addEventListener('click', () => {
  bookVisitModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
  bookVisitModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === bookVisitModal) {
    bookVisitModal.style.display = 'none';
  }
});

visitForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(visitForm);
  const values = Object.fromEntries(formData.entries());

  // show confirm view with OK button
  document.getElementById('visitForm').style.display = 'none';
  document.getElementById('modalSuccess').style.display = 'block';

  const modalOkBtn = document.getElementById('modalOkBtn');
  modalOkBtn.onclick = () => {
    bookVisitModal.style.display = 'none';
    document.getElementById('visitForm').style.display = 'block';
    document.getElementById('modalSuccess').style.display = 'none';
    visitForm.reset();
  };
});

// Visit Site modal behavior
const visitSiteBtn = document.getElementById('visitSiteBtn');
const visitSiteModal = document.getElementById('visitSiteModal');
const closeVisitSiteModal = document.getElementById('closeVisitSiteModal');
const visitSiteOkBtn = document.getElementById('visitSiteOkBtn');

visitSiteBtn.addEventListener('click', () => {
  visitSiteModal.style.display = 'block';
});

closeVisitSiteModal.addEventListener('click', () => {
  visitSiteModal.style.display = 'none';
});

visitSiteOkBtn.addEventListener('click', () => {
  visitSiteModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === visitSiteModal) {
    visitSiteModal.style.display = 'none';
  }
});

function loadMore() {
  const container = document.getElementById("blogContainer");

  const newCard = `
    <div class="blog-card">
      <div class="blog-image">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c">
      </div>
      <div class="blog-content">
        <h3>New Property Trends 2026</h3>
        <p>Explore the latest real estate investment trends.</p>
        <span class="author">SSR Team • Mar 2026</span>
      </div>
      <div class="blog-hover">
        <p>Understand upcoming trends and opportunities in real estate.</p>
        <button>Read More</button>
      </div>
    </div>
  `; 

  container.insertAdjacentHTML("beforeend", newCard);
}

let visible = 4;

const cards = document.querySelectorAll(".blog-card");

function showCards() {
  for (let i = 0; i < visible; i++) {
    if (cards[i]) cards[i].style.display = "block";
  }
}

function loadMore() {
  visible += 4;
  showCards();

  if (visible >= cards.length) {
    document.querySelector(".load-more").style.display = "none";
  }
}

/* Initial load */
showCards();