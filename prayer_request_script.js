// /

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

//     // Enter/Shift+Enter behavior for input/textarea
//     document.querySelectorAll(".input_box").forEach((field) => {
//         field.addEventListener("keydown", function (e) {
//             if (e.key === "Enter") {
//                 if (e.shiftKey) {
//                     // Allow line break
//                     return;
//                 } else {
//                     // Prevent line break, validate before moving forward
//                     e.preventDefault();
//                     nextSwiper();
//                 }
//             }
//         });
//     });

//     showSwiper(current);
// });

// 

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

        if (input && input.hasAttribute("required") && !input.value.trim()) {
            input.classList.add("is-invalid");
            if (errorMsg) {
                errorMsg.classList.add("visible");
            }
            input.focus();
            return;
        }

        input?.classList.remove("is-invalid");
        errorMsg?.classList.remove("visible");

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

    // Ok buttons (next)
    document.querySelectorAll(".btn_wrap a.btn, .btn_wrap_small a.btn").forEach((btn) => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            nextSwiper();
        });
    });

    // Down arrows (next)
    document.querySelectorAll(".bi-chevron-down").forEach((icon) => {
        icon.closest("a").addEventListener("click", function (e) {
            e.preventDefault();
            nextSwiper();
        });
    });

    // Up arrows (back)
    document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
        icon.closest("a").addEventListener("click", function (e) {
            e.preventDefault();
            prevSwiper();
        });
    });

    // Left arrow single back buttons (FS & SS)
    document.querySelectorAll(".bi-chevron-left").forEach((icon) => {
        icon.closest("a").addEventListener("click", function (e) {
            e.preventDefault();
            prevSwiper();
        });
    });

    // Enter/Shift+Enter behavior for textarea only
    document.querySelectorAll("textarea.input_box").forEach((textarea) => {
        textarea.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                if (e.shiftKey) {
                    return; // allow newline
                } else {
                    e.preventDefault();
                    nextSwiper();
                }
            }
        });
    });

    showSwiper(current);
});











// document.addEventListener("DOMContentLoaded", function () {
//     const swippers = document.querySelectorAll(".swipper");
//     const wrapper = document.querySelector(".swiper-wrapper");
//     let current = 0;

//     function showSwiper(index) {
//         swippers.forEach((swipper) => swipper.classList.remove("active"));
//         if (swippers[index]) {
//             swippers[index].classList.add("active");
//             wrapper.style.minHeight = swippers[index].offsetHeight + "px";
//         }
//     }

//     // function nextSwiper() {
//     //     const activeSwiper = swippers[current];
//     //     const input = activeSwiper.querySelector("input");

//     //     // Check if input is required and empty
//     //     if (input && input.hasAttribute("required") && !input.value.trim()) {
//     //         input.classList.add("is-invalid"); // Optional: add red border
//     //         input.focus();
//     //         return;
//     //     }

//     //     input?.classList.remove("is-invalid"); // Remove error state

//     //     if (current < swippers.length - 1) {
//     //         current++;
//     //         showSwiper(current);
//     //     }
//     // }
//     function nextSwiper() {
//         const activeSwiper = swippers[current];
//         const input = activeSwiper.querySelector("input");
//         const errorMsg = activeSwiper.querySelector(".error-msg");

//         if (input && input.hasAttribute("required") && !input.value.trim()) {
//             input.classList.add("is-invalid");
//             if (errorMsg) {
//                 errorMsg.classList.add("visible");
//             }
//             input.focus();
//             return;
//         }

//         // Clear error state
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

//     // Ok buttons
//     document.querySelectorAll(".btn_wrap a.btn, .btn_wrap_small a.btn").forEach((btn) => {
//         btn.addEventListener("click", function (e) {
//             e.preventDefault();
//             nextSwiper();
//         });
//     });

//     // Arrows
//     document.querySelectorAll(".bi-chevron-down").forEach((icon) => {
//         icon.closest("a").addEventListener("click", function (e) {
//             e.preventDefault();
//             nextSwiper();
//         });
//     });

//     document.querySelectorAll(".bi-chevron-up").forEach((icon) => {
//         icon.closest("a").addEventListener("click", function (e) {
//             e.preventDefault();
//             prevSwiper();
//         });
//     });

//     showSwiper(current);
// });




// Detect Enter keypress in textarea
// document.querySelectorAll(".input_box").forEach((textarea) => {
//     textarea.addEventListener("keydown", function (e) {
//         if (e.key === "Enter") {
//             if (e.shiftKey) {
//                 // Allow line break
//                 return;
//             } else {
//                 // Prevent new line, trigger next swipper
//                 e.preventDefault();
//                 nextSwiper();
//             }
//         }
//     });
// });






