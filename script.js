// script.js
    // LOADING SCREEN
    window.addEventListener('load', function() {
      setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 600);
      }, 1500);
    });

    // THEME TOGGLE
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme') || 'light';

    if (savedTheme === 'dark') {
      body.classList.add('dark-theme');
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-theme');
      if (body.classList.contains('dark-theme')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
      } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
      }
    });

    // TABS - Fixed version
    document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
    const tabGroup = tab.parentElement; // The .tabs container
    const targetId = tab.getAttribute('data-tab');

    // STEP 1: Deactivate all tabs in this group
    tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));

    // STEP 2: Hide ALL .tab-content elements in this section (siblings)
    // Find the parent section, then find all .tab-content within it
    const section = tab.closest('section');
    section.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });

    // STEP 3: Activate clicked tab
    tab.classList.add('active');

    // STEP 4: Show corresponding content
    const targetContent = document.getElementById(targetId);
    if (targetContent) {
      targetContent.classList.add('active');
    }
  });
});
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);

    // Populate time slots
    const timeSlotsContainer = document.getElementById('time-slots');
    const timeSlots = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];
    
    timeSlots.forEach(time => {
      const slot = document.createElement('div');
      slot.classList.add('time-slot');
      slot.textContent = time;
      slot.addEventListener('click', function() {
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        this.classList.add('selected');
      });
      timeSlotsContainer.appendChild(slot);
    });

    // Form submission
    document.getElementById('booking-form').addEventListener('submit', function(e) {
      e.preventDefault();

      const service = document.getElementById('service').value;
      const date = document.getElementById('date').value;
      const timeSlot = document.querySelector('.time-slot.selected');
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const car = document.getElementById('car').value;

      if (!timeSlot) {
        alert('Please select a time slot.');
        return;
      }

      const time = timeSlot.textContent;

      const formattedDate = new Date(date).toLocaleDateString('en-KE', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const booking = {
        service,
        date,
        time,
        name,
        phone,
        car,
        timestamp: new Date().toISOString()
      };

      localStorage.setItem('latestBooking', JSON.stringify(booking));

      const details = document.getElementById('confirmation-details');
      details.innerHTML = `
        <strong>Service:</strong> ${service}<br>
        <strong>Date:</strong> ${formattedDate}<br>
        <strong>Time:</strong> ${time}<br>
        <strong>Name:</strong> ${name}<br>
        <strong>Phone:</strong> ${phone}<br>
        ${car ? `<strong>Car:</strong> ${car}<br>` : ''}
      `;

      document.getElementById('confirmation-modal').style.display = 'flex';
      this.reset();
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    });

    // Close modal
    document.querySelectorAll('.close-modal, #close-confirmation').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('confirmation-modal').style.display = 'none';
      });
    });

    window.addEventListener('click', function(e) {
      const modal = document.getElementById('confirmation-modal');
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      });
    });

    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });
 