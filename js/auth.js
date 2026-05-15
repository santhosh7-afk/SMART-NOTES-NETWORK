function login(){

let role=document.getElementById('role').value;

let username=document.getElementById('username').value;

let password=document.getElementById('password').value;

let message=document.getElementById('message');

if(role==='admin'){

if(username==='admin' && password==='1234'){

localStorage.setItem('role','admin');

window.location.href='dashboard.html';

}else{

message.innerHTML='Invalid Admin Credentials';

message.style.color='red';

}

}else{

localStorage.setItem('role','user');

window.location.href='dashboard.html';

}

}

function logout(){

localStorage.clear();

window.location.href='login.html';

}