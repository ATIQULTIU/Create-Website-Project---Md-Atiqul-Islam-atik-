// Basic interactions and client-side demo auth
document.addEventListener('DOMContentLoaded',()=>{
// update year in footers
const years = document.querySelectorAll('#year');
years.forEach(el=>el.textContent = new Date().getFullYear());


// contact form demo: no backend — simulate send
const contactForm = document.getElementById('contactForm');
if(contactForm){
contactForm.addEventListener('submit',(e)=>{
e.preventDefault();
document.getElementById('contactStatus').textContent = 'Thanks — message simulated (no backend)!';
contactForm.reset();
});
}


// Simple client-side auth demo
const loginForm = document.getElementById('loginForm');
const dashboard = document.getElementById('dashboard');
const userNameSpan = document.getElementById('userName');
const logoutBtn = document.getElementById('logout');


function showDashboard(user){
loginForm.style.display = 'none';
dashboard.style.display = 'block';
userNameSpan.textContent = user;
}


function showLogin(){
loginForm.style.display = 'block';
dashboard.style.display = 'none';
}


// check localStorage for session
const sessionUser = localStorage.getItem('atik_user');
if(sessionUser){ showDashboard(sessionUser); }


if(loginForm){
loginForm.addEventListener('submit',(e)=>{
e.preventDefault();
const data = new FormData(loginForm);
const username = data.get('username');
const password = data.get('password');
// demo credentials: user: atik / pass: demo123
if(username === 'atik' && password === 'demo123'){
localStorage.setItem('atik_user', username);
showDashboard(username);
} else {
alert('Invalid credentials for demo. Use atik / demo123');
}
});
}


if(logoutBtn){
logoutBtn.addEventListener('click',()=>{
localStorage.removeItem('atik_user');
showLogin();
});