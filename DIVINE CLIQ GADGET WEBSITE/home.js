const counters = document.querySelectorAll('.stat-number');
  let started = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16);

      let count = 0;
      const updateCounter = () => {
        count += increment;
        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };

      updateCounter();
    });
  };

  // Trigger on scroll into view
  const statsSection = document.querySelector('.stats-section');

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      animateCounters();
      started = true;
    }
  }, {
    threshold: 0.3
  });

  observer.observe(statsSection);


  // for next 6

  document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.feature-item');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach(item => observer.observe(item));
  });