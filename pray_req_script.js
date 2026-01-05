


// document.addEventListener("DOMContentLoaded", function () {
//     const swippers = document.querySelectorAll(".swipper");
//     const wrapper = document.querySelector(".swiper-wrapper");
//     let current = 0;

//     function showSwiper(index) {
//         swippers.forEach((swipper) => swipper.classList.remove("active"));
//         if (swippers[index]) {
//             swippers[index].classList.add("active");
//             wrapper.style.minHeight = swippers[index].offsetHeight + "px";
//             updateChevronState();
//         }
//     }

//     function nextSwiper() {
//         const activeSwiper = swippers[current];
//         const input = activeSwiper.querySelector("textarea, input");
//         const errorMsg = activeSwiper.querySelector(".error-msg");

//         if (input && input.hasAttribute("required") && !input.value.trim()) {
//             input.classList.add("is-invalid");
//             if (errorMsg) {
//                 errorMsg.classList.add("visible");
//             }
//             input.focus();
//             return;
//         }

//         input?.classList.remove("is-invalid");
//         errorMsg?.classList.remove("visible");

//         if (current < swippers.length - 1) {
//             current++;
//             showSwiper(current);
//         }
//     }

//     function prevSwiper() {
//         if (current > 0) {
//             current--;
//             showSwiper(current);
//         }
//     }

//     function updateChevronState() {
//         document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
//             const parentBtn = icon.closest("a");
//             if (current === 0) {
//                 parentBtn.classList.add("disabled");
//                 parentBtn.setAttribute("aria-disabled", "true");
//             } else {
//                 parentBtn.classList.remove("disabled");
//                 parentBtn.removeAttribute("aria-disabled");
//             }
//         });
//     }

//     // Ok buttons (next)
//     document.querySelectorAll(".btn_wrap a.btn, .btn_wrap_small a.btn").forEach((btn) => {
//         btn.addEventListener("click", function (e) {
//             e.preventDefault();
//             nextSwiper();
//         });
//     });

//     // Down arrows (next)
//     document.querySelectorAll(".bi-chevron-down").forEach((icon) => {
//         icon.closest("a").addEventListener("click", function (e) {
//             e.preventDefault();
//             nextSwiper();
//         });
//     });

//     // Up arrows (back)
//     document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
//         icon.closest("a").addEventListener("click", function (e) {
//             e.preventDefault();
//             prevSwiper();
//         });
//     });

//     // Left arrow single back buttons (FS & SS)
//     document.querySelectorAll(".bi-chevron-left").forEach((icon) => {
//         icon.closest("a").addEventListener("click", function (e) {
//             e.preventDefault();
//             prevSwiper();
//         });
//     });

//     // Enter/Shift+Enter behavior for textarea only
//     document.querySelectorAll("textarea.input_box").forEach((textarea) => {
//         textarea.addEventListener("keydown", function (e) {
//             if (e.key === "Enter") {
//                 if (e.shiftKey) {
//                     return; // allow newline
//                 } else {
//                     e.preventDefault();
//                     nextSwiper();
//                 }
//             }
//         });
//     });

//     showSwiper(current);
// });












document.addEventListener("DOMContentLoaded", function () {
    const swippers = document.querySelectorAll(".swipper");
    const wrapper = document.querySelector(".swiper-wrapper");
    let current = 0;

    function showSwiper(index) {
        swippers.forEach((swipper) => swipper.classList.remove("active"));
        if (swippers[index]) {
            swippers[index].classList.add("active");
            wrapper.style.minHeight = swippers[index].offsetHeight + "px";
            updateChevronState();
        }
    }

    function nextSwiper() {
        const activeSwiper = swippers[current];
        const input = activeSwiper.querySelector("textarea, input");
        const errorMsg = activeSwiper.querySelector(".error-msg");

        if (input && input.hasAttribute("required")) {
            const value = input.value.trim();
            const type = input.getAttribute("type") || input.tagName.toLowerCase();

            if (!value) {
                input.classList.add("is-invalid");
                if (errorMsg) {
                    errorMsg.textContent = "This field is required.";
                    errorMsg.classList.add("visible");
                }
                input.focus();
                return;
            }

            if (type === "email") {
                const emailValid = /^[^@]+@[^@]+\.[^@]+$/.test(value);
                if (!emailValid) {
                    input.classList.add("is-invalid");
                    if (errorMsg) {
                        errorMsg.textContent = "Please enter a valid email address.";
                        errorMsg.classList.add("visible");
                    }
                    input.focus();
                    return;
                }
            }

            if (type === "tel" || input.id === "phoneNumber") {
                const telValid = /^[0-9]{10,}$/.test(value);
                if (!telValid) {
                    input.classList.add("is-invalid");
                    if (errorMsg) {
                        errorMsg.textContent = "Please enter a valid phone number.";
                        errorMsg.classList.add("visible");
                    }
                    input.focus();
                    return;
                }
            }

            input.classList.remove("is-invalid");
            if (errorMsg) {
                errorMsg.classList.remove("visible");
            }
        }

        if (current < swippers.length - 1) {
            current++;
            showSwiper(current);
        }
    }

    function prevSwiper() {
        if (current > 0) {
            current--;
            showSwiper(current);
        }
    }

    function updateChevronState() {
        document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
            const parentBtn = icon.closest("a");
            if (current === 0) {
                parentBtn.classList.add("disabled");
                parentBtn.setAttribute("aria-disabled", "true");
            } else {
                parentBtn.classList.remove("disabled");
                parentBtn.removeAttribute("aria-disabled");
            }
        });
    }

    // ✅ Next buttons in btn_wrap
    document.querySelectorAll(".btn_wrap a.btn").forEach((btn) => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            nextSwiper();
        });
    });

    // ✅ Next buttons in btn_wrap_small
    document.querySelectorAll(".btn_wrap_small a.btn").forEach((btn) => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            nextSwiper();
        });
    });

    // ✅ Down arrows (Next)
    document.querySelectorAll(".bi-chevron-down").forEach((icon) => {
        const downBtn = icon.closest("a");
        if (downBtn) {
            downBtn.addEventListener("click", function (e) {
                e.preventDefault();
                nextSwiper();
            });
        }
    });

    // ✅ Up arrows (Back)
    document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
        const upBtn = icon.closest("a");
        if (upBtn) {
            upBtn.addEventListener("click", function (e) {
                e.preventDefault();
                prevSwiper();
            });
        }
    });

    // ✅ Left arrows in btn_wrap_small (Back)
    document.querySelectorAll(".btn_wrap_small .bi-chevron-left").forEach((icon) => {
        const leftBtn = icon.closest("a");
        if (leftBtn) {
            leftBtn.addEventListener("click", function (e) {
                e.preventDefault();
                prevSwiper();
            });
        }
    });
m 

    // ✅ Enter key behavior for textarea
    document.querySelectorAll("textarea.input_box").forEach((textarea) => {
        textarea.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                if (e.shiftKey) return; // allow newline
                e.preventDefault();
                nextSwiper();
            }
        });
    });

    showSwiper(current);
});


// TEXTAREA AUTO RESIZING FUNCTION

document.addEventListener("DOMContentLoaded", () => {
    const swipeTextarea = document.querySelector(".swipe_textarea");

    if (swipeTextarea) {
        swipeTextarea.addEventListener("input", () => {
            swipeTextarea.style.height = "auto"; // reset height
            swipeTextarea.style.height = swipeTextarea.scrollHeight + "px"; // set to new scroll height
        });
    }
});



// SECTION OPTION FUNCTION FOR COUNTRY CODE



// // Country list with ISO code, name, and dial code
// const countries = [
//     { name: "Nigeria", code: "+234", iso: "ng" },
//     { name: "United States", code: "+1", iso: "us" },
//     { name: "United Kingdom", code: "+44", iso: "gb" },
//     { name: "India", code: "+91", iso: "in" },
//     { name: "Canada", code: "+1", iso: "ca" },
//     { name: "Germany", code: "+49", iso: "de" },
//     { name: "France", code: "+33", iso: "fr" },
//     { name: "Ghana", code: "+233", iso: "gh" },
//     { name: "South Africa", code: "+27", iso: "za" },
//     { name: "Kenya", code: "+254", iso: "ke" },
//     // ... Add more countries as needed
// ];

// const selectElement = document.getElementById("countrySelect");

// countries.forEach((country, index) => {
//     const option = document.createElement("option");
//     option.value = country.code;
//     option.innerHTML = `🇨🇮`.replace("🇨🇮", countryFlagEmoji(country.iso)) + 
//         ` ${country.name} (${country.code})`;
//     if (country.name === "Nigeria") option.selected = true;
//     selectElement.appendChild(option);
// });

// // Utility to get flag emoji from country ISO code
// function countryFlagEmoji(isoCode) {
//     return isoCode.toUpperCase()
//         .replace(/./g, char => 
//             String.fromCodePoint(127397 + char.charCodeAt()));
// }


