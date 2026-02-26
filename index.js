// 	DROPDOWN EVENT HANDLER

// document.addEventListener("click", (event) => {
// 	// check click event target
// 	const isDropdownButton = event.target.matches(
// 		".js-dropdown__toggle"
// 	);
// 	const isDropdown = event.target.closest(".js-dropdown");

// 	if (!isDropdownButton && isDropdown) return;

// 	// if target is the dropdown button toggle the class js-active for clicked dropdown
// 	let currentDropdown;

// 	if (isDropdownButton) {
// 		currentDropdown = event.target.closest(".js-dropdown");
// 		currentDropdown.classList.toggle("js-active");
// 	}
// 	// close any other dropdown already open
// 	document
// 		.querySelectorAll(".js-dropdown.js-active")
// 		.forEach((dropdown) => {
// 			if (dropdown === currentDropdown) return;
// 			dropdown.classList.toggle("js-active");
// 		});
// });

// 	HAMBURGER MENU EVENT HANDLER

const mainMenuButton = setupHamburgerButton(
	"hamburger-button",
	"main-menu"
);

mainMenuButton.create();

function setupHamburgerButton(hamburgerId, menuId) {
	const hamburgerButton = document.querySelector(
		`#${hamburgerId}`
	);
	const hamburgerMenu = document.querySelector(`#${menuId}`);

	if (!hamburgerButton || !hamburgerMenu) return;

	function create() {
		hamburgerButton.addEventListener("click", () => {
			hamburgerMenu.classList.toggle("js-active");
		});
	}
	function destroy() {
		hamburgerButton.removeEventListener();
	}

	return { create, destroy };
}

// document.addEventListener("click", (event) => {
// 	const isHamburgerButton = event.target.matches(
// 		".js-hamburger-button"
// 	);

// 	if (isHamburgerButton) {
// 		const hamburgerMenu = document.querySelector("#main-menu");

// 		hamburgerMenu.classList.toggle("js-active");
// 	}
// });

// // MODAl
// const allImages = document.querySelectorAll("img");
// const modal = document.querySelector("#modal");
// const modalImg = modal.querySelector("#modal__img");
// const modalCloseBtn = modal.querySelector("#modal__close-btn");

// allImages.forEach((img) => {
// 	img.onclick = function () {
// 		modal.style.display = "block";
// 		modalImg.src = this.src;
// 		modalImg.alt = this.alt;
// 	};
// });

// modalCloseBtn.onclick = function () {
// 	modal.style.display = "none";
// };
