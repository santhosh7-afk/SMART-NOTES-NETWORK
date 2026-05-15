let grid=document.getElementById('subjects-grid');

let subjects=JSON.parse(localStorage.getItem('subjects')) || [];

function renderSubjects(data){

grid.innerHTML='';

if(data.length===0){

grid.innerHTML=`

<div class="subject-card glass">

<h3>No Subjects Found</h3>

</div>

`;

return;

}

data.forEach(subject=>{

grid.innerHTML+=`

<div class="subject-card glass">

<h3>${subject.name}</h3>

<p>Branch: ${subject.branch}</p>

<p>Semester: ${subject.semester}</p>

<a href="${subject.pdf}" target="_blank">

<button>Open PDF</button>

</a>

</div>

`;

});

}

renderSubjects(subjects);

function filterSubjects(){

let branch=document.getElementById('branchFilter').value;

let semester=document.getElementById('semesterFilter').value;

let filtered=subjects.filter(subject =>

(branch==='' || subject.branch===branch) &&

(semester==='' || subject.semester===semester)

);

renderSubjects(filtered);

}