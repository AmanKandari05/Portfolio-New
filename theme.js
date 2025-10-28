// Apply saved theme
const bulb = document.getElementById('bulbButton');
const savedMode = localStorage.getItem('theme');
if (savedMode === 'dark') document.body.classList.add('dark');

// Toggle theme and save
function darktoggle() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  bulb.classList.toggle('on', isDark);
}
bulb.addEventListener('click', darktoggle);
 // SMOOTH SCROLL for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // TOP BUTTON
    const topBtn = document.getElementById('topBtn');
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // CONTACT FORM -> opens mailto
    function handleContact(e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:amangehuwork124@gmail.com?subject=${subject}&body=${body}`;
    }