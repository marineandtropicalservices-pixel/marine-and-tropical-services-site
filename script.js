// ================================================================================================
// NAVBAR
// ================================================================================================

const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');

if (menuBtn && navLinks && navbar) {
    menuBtn.addEventListener('click', () => {
        const isShown = navLinks.classList.toggle('show');
        navbar.style.borderRadius = isShown ? '20px 20px 0 0' : '20px';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            navbar.style.borderRadius = '20px';
        });
    });
}

// ================================================================================================
// SCROLL ANIMATIONS
// ================================================================================================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -5% 0px'
});

revealElements.forEach((element) => {
    const delay = Number(element.dataset.delay || 0);
    element.style.setProperty('--reveal-delay', `${delay}ms`);
    revealObserver.observe(element);
});

// ================================================================================================
// REFERAL PROMOTION CODE
// ================================================================================================

// ============ Banner Ribbon ============
const banner = document.getElementById('banner');
const targetUrl = 'referral.html';

if (banner) {
    banner.addEventListener('click', () => {
        window.location.href = targetUrl;
    });

    banner.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.location.href = targetUrl;
        }
    });
}

const ribbonTrack = document.querySelector('.banner-track');
if (ribbonTrack) {
    const originalContent = ribbonTrack.innerHTML;

    function setupRibbon() {
        ribbonTrack.replaceChildren();
        ribbonTrack.style.width = 'max-content';

        const message = document.createElement('p');
        message.innerHTML = originalContent;
        ribbonTrack.appendChild(message);

        while (ribbonTrack.scrollWidth < window.innerWidth) {
            const copy = message.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            ribbonTrack.appendChild(copy);
        }

        Array.from(ribbonTrack.children).forEach((item) => {
            const copy = item.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            ribbonTrack.appendChild(copy);
        });
    }

    setupRibbon();
    window.addEventListener('resize', setupRibbon);
}

// ============ Popup window ============
document.addEventListener("DOMContentLoaded", () => {
    const popupOverlay = document.getElementById("popupOverlay");
    const closeBtn = document.getElementById("closeBtn");
    const actionBtn = document.getElementById("actionBtn");

    if (!popupOverlay || !closeBtn || !actionBtn) return;
    const popupShownKey = "referralPopupShown";

    if (localStorage.getItem(popupShownKey) === "true") return;

    localStorage.setItem(popupShownKey, "true");
    popupOverlay.classList.add("show");
    popupOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();

    const closePopup = () => {
        popupOverlay.classList.remove("show");
        popupOverlay.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", closePopup);
    actionBtn.addEventListener("click", closePopup);

    popupOverlay.addEventListener("click", (event) => {
        if (event.target === popupOverlay) {
            closePopup();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && popupOverlay.classList.contains("show")) {
            closePopup();
        }
    });
});

// ================================================================================================
// RESULTS GALLERY EXPLAND/COLLAPES
// ================================================================================================

const resultsGallery = document.getElementById('resultsGallery');
const toggleGalleryBtn = document.getElementById('toggleGalleryBtn');

if (resultsGallery && toggleGalleryBtn) {
    const galleryItems = Array.from(resultsGallery.querySelectorAll('.results-image-container'));
    let galleryExpanded = false;

    function getVisibleGalleryCount() {
        if (window.innerWidth <= 533) return 3;
        if (window.innerWidth <= 900) return 4;
        return 8;
    }

    function updateGallery() {
        const visibleCount = galleryExpanded ? galleryItems.length : getVisibleGalleryCount();

        galleryItems.forEach((item, index) => {
            item.hidden = index >= visibleCount;
        });

        toggleGalleryBtn.textContent = galleryExpanded ? 'Show Less' : 'Show More';
        toggleGalleryBtn.setAttribute('aria-expanded', String(galleryExpanded));
        toggleGalleryBtn.hidden = galleryItems.length <= getVisibleGalleryCount();
    }

    toggleGalleryBtn.addEventListener('click', () => {
        galleryExpanded = !galleryExpanded;
        updateGallery();
    });

    window.addEventListener('resize', updateGallery);
    updateGallery();
}

// ================================================================================================
// WATER TESTING IMAGE CHANGER
// ================================================================================================

const images = [
    "test-1.png", "test-2.png", "test-3.png", "test-4.png", "test-5.png",
    "test-6.jpg", "test-7.jpg", "test-8.jpg", "test-9.jpg", "test-10.jpeg",
];

const display = document.getElementById("carouselDisplay");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const carouselContainer = document.querySelector(".carousel-container");

let page = 0;
let autoSwitchTimer = null;
let autoPauseTimeout = null;
let renderTimeout = null;
const AUTO_SWITCH_INTERVAL = 5000;
const AUTO_REENABLE_DELAY = 15000;

function getImagesPerPage() {
    if (window.innerWidth < 400) return 1;
    if (window.innerWidth < 600) return 2;
    if (window.innerWidth < 900) return 3;
    return 5;
}

function getTotalPages() {
    const perPage = getImagesPerPage();
    return Math.max(1, Math.ceil(images.length / perPage));
}

function normalizePage() {
    const totalPages = getTotalPages();
    if (page >= totalPages) page = totalPages - 1;
    if (page < 0) page = 0;
}

function renderImages() {
    const perPage = getImagesPerPage();
    normalizePage();
    const start = page * perPage;
    const end = start + perPage;

    display.style.setProperty("--carousel-columns", perPage);
    display.style.opacity = 0;

    clearTimeout(renderTimeout);
    renderTimeout = setTimeout(() => {
        display.innerHTML = "";
        images.slice(start, end).forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = "Water testing equipment";
            display.appendChild(img);
        });
        display.style.opacity = 1;
    }, 200);
}

function advancePage() {
    const totalPages = getTotalPages();
    page = (page + 1) % totalPages;
    renderImages();
}

function previousPage() {
    const totalPages = getTotalPages();
    page = page === 0 ? totalPages - 1 : page - 1;
    renderImages();
}

function stopAutoSwitch() {
    if (autoSwitchTimer) {
        clearInterval(autoSwitchTimer);
        autoSwitchTimer = null;
    }
}

function startAutoSwitch() {
    if (autoSwitchTimer) return;
    autoSwitchTimer = setInterval(advancePage, AUTO_SWITCH_INTERVAL);
}

function disableAutoSwitchTemporarily() {
    stopAutoSwitch();
    clearTimeout(autoPauseTimeout);
    autoPauseTimeout = setTimeout(() => {
        autoPauseTimeout = null;
        startAutoSwitch();
    }, AUTO_REENABLE_DELAY);
}

if (display && prevBtn && nextBtn) {
nextBtn.addEventListener("click", () => {
    disableAutoSwitchTemporarily();
    advancePage();
});

prevBtn.addEventListener("click", () => {
    disableAutoSwitchTemporarily();
    previousPage();
});

if (carouselContainer) {
    carouselContainer.addEventListener("mouseenter", () => {
        stopAutoSwitch();
    });

    carouselContainer.addEventListener("mouseleave", () => {
        if (!autoPauseTimeout) {
            startAutoSwitch();
        }
    });
}

window.addEventListener("resize", () => {
    page = 0; // reset to first page on resize
    renderImages();
});

renderImages();
startAutoSwitch();
}

// ================================================================================================
// CONTACT FORM CODE
// ================================================================================================

// ============ Contact Form ============
const contactForm = document.getElementById('contactForm');

if (contactForm) {
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const form = e.target;
    const referralName = form.elements.namedItem('referralsName').value.trim();

    console.log("Submitting form");

    const response = await fetch('https://contact-form.marineandtropicalservices.workers.dev/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          phone: form.phone.value,
          address: document.getElementById("address").value,
          referralsName: form.referralsName.value,
          referralsEmail: form.referralsEmail.value,
          referralsPhone: form.referralsPhone.value,
          message: form.message.value
        })
      }
    );

    const text = await response.text();

    console.log("Status:", response.status);
    console.log("Response:", text);

    if (response.ok) {
      sessionStorage.setItem("referralSubmitted", String(referralName !== ''));
      window.location.href = 'Sent.html'
    } else {
      alert(`Error ${response.status}: ${text}`);
    }
});
}

// ============ Phone Number Input ============
const inputs = document.querySelectorAll('.phone');
const PREFIX = '+44 ';
const minDigits = 7;

inputs.forEach((input) => {
  function validateDigits() {
    const localDigits = input.value.replace(/^\+44\s?/, '').replace(/\D/g, '');

    if (!input.required && localDigits.length === 0) {
        input.setCustomValidity('');
    } else if (localDigits.length < minDigits) {
        input.setCustomValidity(`Please enter at least ${minDigits} digits.`);
    } else {
        input.setCustomValidity('');
    }
  }

  // Clear the '+44' prefix if the user clicks without entering any digits
  input.addEventListener('blur', () => {
    if (input.value.trim() === '+44') {
        input.value = '';
        validateDigits();
    }
  });

  input.addEventListener('focus', () => {
    if (!input.value.startsWith(PREFIX)) {
      input.value = PREFIX;
    }

    validateDigits();

    setTimeout(() => {
      input.setSelectionRange(input.value.length, input.value.length);
    }, 0);
  });

  input.addEventListener('keydown', (e) => {
    const start = input.selectionStart;

    if ((e.key === 'Backspace' && start <= PREFIX.length) ||
        (e.key === 'Delete' && start < PREFIX.length)) {
      e.preventDefault();
    }
  });

  input.addEventListener('input', () => {
    if (!input.value.startsWith(PREFIX)) {
      input.value = PREFIX;
    }

    let digits = input.value.slice(PREFIX.length).replace(/\D/g, '');
    digits = digits.slice(0, 10);

    let formatted = '';
    const first = digits.slice(0, 4);
    const rest = digits.slice(4);

    if (first) {
        formatted = first;
    }
    if (rest) {
        formatted += ' ' + rest;
    }

    input.value = PREFIX + formatted;
    validateDigits();

    input.setSelectionRange(input.value.length, input.value.length);
  });
});

// ============ Capital letter inputs ============
document.querySelectorAll('#fullName, #referralName, #message').forEach((inputField) => {
    inputField.addEventListener('input', function(e) {
        const value = e.target.value;
        if (value.length > 0) {
            e.target.value = value.charAt(0).toUpperCase() + value.slice(1);
        }
    });
});

// ============ Referral inputs grouped together ============
const referralInputs = document.querySelectorAll('input.referral-group');

function updateRequiredState() {
    const hasValue = input => {
        if (input.type === 'tel') {
            return input.value.replace(/^\+44\s?/, '').replace(/\D/g, '').length > 0;
        }

        return input.value.trim() !== '';
    };
    const isAnyFilled = Array.from(referralInputs).some(hasValue);

    // Toggle the 'required' attribute on all 3 inputs
    referralInputs.forEach(input => {
        input.required = isAnyFilled;

        if (isAnyFilled && !hasValue(input)) {
            input.setCustomValidity('Please complete all referrals information');
        } else {
            input.setCustomValidity('');
        }
    });
}

// Listen for typing, pasting or clearing in any of the inputs
referralInputs.forEach(input => {
    input.addEventListener('input', updateRequiredState);
});

updateRequiredState();

// ================================================================================================
// CONTACT FORM SENT PAGE
// ================================================================================================

document.addEventListener("DOMContentLoaded", () => {
    const extra = document.getElementById("extraText");

    if (extra) {
        const referralSubmitted = sessionStorage.getItem("referralSubmitted") === "true";
        extra.style.display = referralSubmitted ? "block" : "none";
        sessionStorage.removeItem("referralSubmitted");
    }
});

// ================================================================================================
// BACK TO TOP BUTTON
// ================================================================================================

const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
