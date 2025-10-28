const carousel = document.getElementById('carousel');
const leftArrow = document.getElementById('left-arrow');
const rightArrow = document.getElementById('right-arrow');
let scrollAmount = 0;
const maxScroll = (220 * 7); // 200px width + 20px margin * (10 boxes - 3 visible boxes)

// Touch/drag variables
let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;

// Arrow navigation
rightArrow.addEventListener('click', () => {
    if (scrollAmount < maxScroll) {
        scrollAmount += 220; // 200px width + 20px margin
        carousel.style.transform = `translateX(-${scrollAmount}px)`;
        currentTranslate = -scrollAmount;
        prevTranslate = currentTranslate;
    }
});

leftArrow.addEventListener('click', () => {
    scrollAmount -= 220; // 200px width + 20px margin
    if (scrollAmount < 0) scrollAmount = 0;
    carousel.style.transform = `translateX(-${scrollAmount}px)`;
    currentTranslate = -scrollAmount;
    prevTranslate = currentTranslate;
});

// Touch events for drag functionality
carousel.addEventListener('touchstart', touchStart);
carousel.addEventListener('touchend', touchEnd);
carousel.addEventListener('touchmove', touchMove);

// Mouse events for desktop testing (optional)
carousel.addEventListener('mousedown', touchStart);
carousel.addEventListener('mouseup', touchEnd);
carousel.addEventListener('mouseleave', touchEnd);
carousel.addEventListener('mousemove', touchMove);

function touchStart(event) {
    isDragging = true;
    startPos = getPositionX(event);
    animationID = requestAnimationFrame(animation);
    carousel.style.transition = 'none'; // Disable transition during drag
}

function touchEnd() {
    isDragging = false;
    cancelAnimationFrame(animationID);

    // Snap to nearest movie
    const movedBy = currentTranslate - prevTranslate;
    if (movedBy < -100 && scrollAmount < maxScroll) {
        scrollAmount += 220;
    } else if (movedBy > 100 && scrollAmount > 0) {
        scrollAmount -= 220;
        if (scrollAmount < 0) scrollAmount = 0;
    }

    carousel.style.transition = 'transform 0.5s ease'; // Re-enable transition
    carousel.style.transform = `translateX(-${scrollAmount}px)`;
    currentTranslate = -scrollAmount;
    prevTranslate = currentTranslate;
}

function touchMove(event) {
    if (isDragging) {
        const currentPosition = getPositionX(event);
        currentTranslate = prevTranslate + currentPosition - startPos;
    }
}

function getPositionX(event) {
    return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
}

function animation() {
    if (isDragging) {
        carousel.style.transform = `translateX(${currentTranslate}px)`;
        requestAnimationFrame(animation);
    }
}




  document.querySelectorAll('.faq-items').forEach((item) => {
    item.addEventListener('click', function () {
      // Close all open answers except the one clicked
      document.querySelectorAll('.faq-items').forEach(i => {
        if (i !== item) i.classList.remove('active');
      });
      document.querySelectorAll('.faq-answer').forEach(ans => ans.style.display = 'none');

      // Toggle current
      item.classList.toggle('active');
      const answer = item.nextElementSibling;
      if (item.classList.contains('active')) {
        answer.style.display = 'block';
      } else {
        answer.style.display = 'none';
      }
    });
  });
