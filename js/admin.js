function checkAdmin(){

let role=localStorage.getItem('role');

if(role!=='admin'){

alert('Access Denied');

window.location.href='dashboard.html';

}

}

checkAdmin();

function addSubject(){

let branch=document.getElementById('branch').value;

let semester=document.getElementById('semester').value;

let name=document.getElementById('subjectName').value;

let pdf=document.getElementById('pdfLink').value;

if(branch==='' || semester==='' || name==='' || pdf===''){

alert('Please Fill All Fields');

return;

}

let subjects=JSON.parse(localStorage.getItem('subjects')) || [];

subjects.push({

branch:branch,
semester:semester,
name:name,
pdf:pdf

});

localStorage.setItem('subjects',JSON.stringify(subjects));

displaySubjects();

document.getElementById('branch').value='';

document.getElementById('semester').value='';

document.getElementById('subjectName').value='';

document.getElementById('pdfLink').value='';

}

function displaySubjects(){

let container=document.getElementById('subjectContainer');

container.innerHTML='';

let subjects=JSON.parse(localStorage.getItem('subjects')) || [];

subjects.forEach((subject,index)=>{

container.innerHTML+=`

<div class="note-card glass">

<h3>${subject.name}</h3>

<p>Branch: ${subject.branch}</p>

<p>Semester: ${subject.semester}</p>

<a href="${subject.pdf}" target="_blank">

<button>Open PDF</button>

</a>

<button onclick="deleteSubject(${index})">

Delete

</button>

</div>

`;

});

}

function deleteSubject(index){

let subjects=JSON.parse(localStorage.getItem('subjects')) || [];

subjects.splice(index,1);

localStorage.setItem('subjects',JSON.stringify(subjects));

displaySubjects();

}

displaySubjects();