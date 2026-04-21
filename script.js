const revealElements = document.querySelectorAll(".reveal");
const rotatingMessage = document.getElementById("rotating-message");
const galleryCards = document.querySelectorAll(".gallery-card");
const floatingHearts = document.querySelector(".floating-hearts");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const surpriseTrigger = document.getElementById("surprise-trigger");
const surpriseMessage = document.getElementById("surprise-message");

const messages = [
	"You are the most beautiful part of my world.",
	"Happy birthday to the woman who makes love feel peaceful and exciting at the same time.",
	"Every year you become even more radiant, more graceful, and more unforgettable.",
	"If smiles were candles, yours would light up the whole sky tonight.",
	"You deserve soft moments, answered prayers, and a lifetime of being deeply loved.",
];

const surpriseNotes = [
	"Surprise: if love had a face, I would still choose yours every single time.",
	"Little reminder: today is beautiful because it belongs to you.",
	"Birthday kiss sent. Heart still attached.",
	"You are loved loudly, deeply, and without hesitation.",
	"Another wish for you: more laughter, more peace, and more reasons to smile at your phone.",
];

if (revealElements.length > 0) {
	const revealObserver = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			});
		},
		{
			threshold: 0.18,
		},
	);

	revealElements.forEach((element) => revealObserver.observe(element));
}

if (rotatingMessage) {
	let messageIndex = 0;

	window.setInterval(() => {
		messageIndex = (messageIndex + 1) % messages.length;
		rotatingMessage.classList.remove("is-visible");

		window.setTimeout(() => {
			rotatingMessage.textContent = messages[messageIndex];
			rotatingMessage.classList.add("is-visible");
		}, 180);
	}, 3500);

	rotatingMessage.classList.add("is-visible");
}

const createHeart = () => {
	if (!floatingHearts) {
		return;
	}

	const heart = document.createElement("span");
	const size = Math.floor(Math.random() * 14) + 12;
	const duration = Math.random() * 5 + 7;

	heart.className = "floating-heart";
	heart.textContent = "♥";
	heart.style.left = `${Math.random() * 100}%`;
	heart.style.fontSize = `${size}px`;
	heart.style.animationDuration = `${duration}s`;
	heart.style.opacity = `${Math.random() * 0.4 + 0.25}`;

	floatingHearts.appendChild(heart);

	window.setTimeout(() => {
		heart.remove();
	}, duration * 1000);
};

const createHeartBurst = (count) => {
	for (let index = 0; index < count; index += 1) {
		window.setTimeout(createHeart, index * 120);
	}
};

for (let index = 0; index < 16; index += 1) {
	window.setTimeout(createHeart, index * 420);
}

window.setInterval(createHeart, 1100);

if (surpriseTrigger && surpriseMessage) {
	surpriseTrigger.addEventListener("click", () => {
		const randomIndex = Math.floor(Math.random() * surpriseNotes.length);
		surpriseMessage.classList.remove("is-visible");

		window.setTimeout(() => {
			surpriseMessage.textContent = surpriseNotes[randomIndex];
			surpriseMessage.classList.add("is-visible");
		}, 80);

		createHeartBurst(10);
	});
}

const openLightbox = (imageSrc, caption, altText) => {
	if (!lightbox || !lightboxImage || !lightboxCaption) {
		return;
	}

	lightboxImage.src = imageSrc;
	lightboxImage.alt = altText;
	lightboxCaption.textContent = caption;
	lightbox.hidden = false;
	document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
	if (!lightbox || !lightboxImage) {
		return;
	}

	lightbox.hidden = true;
	lightboxImage.src = "";
	document.body.style.overflow = "";
};

galleryCards.forEach((card) => {
	card.addEventListener("click", () => {
		const image = card.querySelector("img");
		const imageSrc = card.dataset.image;
		const caption = card.dataset.caption || "";
		const altText = image ? image.alt : "Expanded gallery image";

		openLightbox(imageSrc, caption, altText);
	});
});

if (lightboxClose) {
	lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
	lightbox.addEventListener("click", (event) => {
		if (event.target === lightbox) {
			closeLightbox();
		}
	});
}

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && lightbox && !lightbox.hidden) {
		closeLightbox();
	}
});
