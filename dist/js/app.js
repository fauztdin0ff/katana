/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
__webpack_require__.r(__webpack_exports__);
/*==========================================================================
Stars
============================================================================*/
function initSoftStars(canvas, options = {}) {
   const ctx = canvas.getContext("2d");

   let w, h;

   const config = {
      count: options.count || 120,
      maxSpeed: options.maxSpeed || 0.15,
      minSpeed: options.minSpeed || 0.05,
      alpha: options.alpha || 0.65,
      color: options.color || "255,255,255",
   };

   function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
   }

   function createStar() {
      const angle = Math.random() * Math.PI * 2;

      const speed =
         Math.random() * (config.maxSpeed - config.minSpeed) +
         config.minSpeed;

      return {
         x: Math.random() * w,
         y: Math.random() * h,

         r: Math.random() * 1.2 + 0.3,

         vx: Math.cos(angle) * speed,
         vy: Math.sin(angle) * speed,

         phase: Math.random() * Math.PI * 2,
         phaseSpeed: Math.random() * 0.002 + 0.0005,
      };
   }

   function respawn(s) {
      s.x = Math.random() * w;
      s.y = Math.random() * h;

      const angle = Math.random() * Math.PI * 2;

      const speed =
         Math.random() * (config.maxSpeed - config.minSpeed) +
         config.minSpeed;

      s.vx = Math.cos(angle) * speed;
      s.vy = Math.sin(angle) * speed;

      s.phase = 0;
   }

   resize();

   const stars = Array.from(
      { length: config.count },
      createStar
   );

   function draw() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i++) {
         const s = stars[i];

         s.phase += s.phaseSpeed;

         const alpha = 0.5 + Math.sin(s.phase) * 0.5;
         const scale = 0.85 + Math.sin(s.phase * 1.3) * 0.15;

         s.x += s.vx;
         s.y += s.vy;

         if (
            s.x < -10 ||
            s.x > w + 10 ||
            s.y < -10 ||
            s.y > h + 10
         ) {
            respawn(s);
         }

         ctx.fillStyle = `rgba(${config.color},${alpha * config.alpha})`;

         ctx.beginPath();
         ctx.arc(s.x, s.y, s.r * scale, 0, Math.PI * 2);
         ctx.fill();
      }

      requestAnimationFrame(draw);
   }

   window.addEventListener("resize", resize, {
      passive: true
   });

   draw();
}

function initHeroEffects() {
   const canvases = document.querySelectorAll(".stars-canvas");

   canvases.forEach(canvas => {
      initSoftStars(canvas, {
         count: 200,
         maxSpeed: 0.12,
         minSpeed: 0.04,
         alpha: 0.7,
         color: "255,255,255"
      });
   });
}


/*==========================================================================
Header bg
============================================================================*/
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
   if (window.scrollY > 0) {
      header.classList.add('-bg');
   } else {
      header.classList.remove('-bg');
   }
});


/*==========================================================================
faq
============================================================================*/
function initFaqAccordion() {
   const faqItems = document.querySelectorAll('.faq__item');
   if (!faqItems.length) return;

   faqItems.forEach(item => {
      const question = item.querySelector('.faq__question');
      const answer = item.querySelector('.faq__answer');

      if (!question || !answer || item.dataset.inited) return;

      question.addEventListener('click', () => {
         const isActive = item.classList.contains('active');

         if (isActive) {
            item.classList.remove('active');
            answer.style.maxHeight = null;
         } else {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
         }
      });

      item.dataset.inited = 'true';
   });
}


/*==========================================================================
Phone field
============================================================================*/
function initPhoneField() {
   const phoneFields = document.querySelectorAll('.phone-field');

   phoneFields.forEach(phoneField => {
      const btn = phoneField.querySelector('.phone-field__btn');
      const list = phoneField.querySelector('.phone-field__list');
      const items = phoneField.querySelectorAll('.phone-field__list-item');
      const input = phoneField.querySelector('.phone-field__input');
      const btnFlag = btn.querySelector('.phone-field__flag');
      const btnCode = btn.querySelector('.phone-field__code');

      btn.addEventListener('click', () => {
         btn.classList.toggle('active');
         list.classList.toggle('show');
      });

      items.forEach(item => {
         item.addEventListener('click', () => {
            const itemFlag = item.querySelector('.phone-field__flag').innerHTML;
            const itemCode = item.querySelector('.phone-field__code').textContent;

            btnFlag.innerHTML = itemFlag;
            btnCode.textContent = itemCode;
            btn.classList.remove('active');
            list.classList.remove('show');
            input.focus();
         });
      });

      document.addEventListener('click', e => {
         if (!phoneField.contains(e.target)) {
            btn.classList.remove('active');
            list.classList.remove('show');
         }
      });
   });
}

/*==========================================================================
Dropdown
============================================================================*/
function initDropdowns() {
   const dropdowns = document.querySelectorAll('.dropdown');

   dropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('.dropdown__button');
      const buttonText = dropdown.querySelector('.dropdown__button-text');
      const list = dropdown.querySelector('.dropdown__list');
      const items = dropdown.querySelectorAll('.dropdown__item');

      button.addEventListener('click', () => {
         button.classList.toggle('active');
         list.classList.toggle('show');
      });

      items.forEach(item => {
         item.addEventListener('click', () => {
            const text = item.textContent.trim();

            buttonText.textContent = text;

            button.classList.remove('active');
            list.classList.remove('show');
         });
      });

      document.addEventListener('click', e => {
         if (!dropdown.contains(e.target)) {
            button.classList.remove('active');
            list.classList.remove('show');
         }
      });
   });
}


/*==========================================================================
Init
============================================================================*/
document.addEventListener("DOMContentLoaded", () => {
   initHeroEffects();
   initFaqAccordion();
   initPhoneField();
   initDropdowns();
});
/******/ })()
;