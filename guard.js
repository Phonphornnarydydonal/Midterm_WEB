function getRole(){
  const match = document.cookie.match(/active_role=([^;]+)/);
  return match ? match[1] : null;
}

const role = getRole();
if(!role) location.href='error.html';

if(location.pathname.includes('admin') && role !== 'Admin'){
  location.href='error.html';
}

function logout(){
  document.cookie = "active_role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  location.href='index.html';
}