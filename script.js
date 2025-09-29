const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
function isEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
form.addEventListener('submit', (ev)=>{
ev.preventDefault();
const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
const phone = document.getElementById('phone').value.trim();
const message = document.getElementById('message').value.trim();


if(!name || !email || !phone || !message){
msg.textContent = 'Please fill all fields.';
return;
}
if(!isEmail(email)){
msg.textContent = 'Please enter a valid email.';
return;
}
if(!/^\d{7,15}$/.test(phone)){
msg.textContent = 'Enter phone with only digits (7-15 digits).';
return;
}
msg.textContent = 'Thanks! (This demo form is non-functional.)';
form.reset();
});
// Dark Mode Toggle
const themeBtn = document.getElementById('themeToggle');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    themeBtn.textContent = "☀️ Light Mode";
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
  }
});
