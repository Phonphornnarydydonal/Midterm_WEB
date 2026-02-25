const pwd = document.getElementById('password');
const strength = document.getElementById('strength');
const toggle = document.getElementById('toggle');

pwd?.addEventListener('input', () => {
  let rules = 0;
  if (pwd.value.length >= 8) rules++;
  if (/\d/.test(pwd.value)) rules++;
  if (/[^A-Za-z0-9]/.test(pwd.value)) rules++;

  if (rules <= 1) { strength.textContent = 'Weak'; strength.style.color='red'; }
  else if (rules == 2) { strength.textContent = 'Medium'; strength.style.color='orange'; }
  else { strength.textContent = 'Strong'; strength.style.color='green'; }
});

toggle?.addEventListener('click', ()=>{
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
});

document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const role = document.getElementById('role').value;
  document.cookie = `active_role=${role}; path=/`;
  if(role === 'Nurse') location.href='nurse.html';
  else location.href='admin.html';
});

// Auto login
if(document.cookie.includes('active_role')){
  const role = document.cookie.split('=')[1];
  location.replace(role==='Nurse' ? 'nurse.html':'admin.html');
}