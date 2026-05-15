let notes=JSON.parse(localStorage.getItem('subjects')) || [];

const notesGrid=document.getElementById('notesGrid');

const searchInput=document.getElementById('searchInput');

function renderNotes(data){

notesGrid.innerHTML='';

if(data.length===0){

notesGrid.innerHTML=`

<div class="note-card glass">

<h3>No Notes Found</h3>

</div>

`;

return;

}

data.forEach(note=>{

notesGrid.innerHTML+=`

<div class="note-card glass">

<h3>${note.name}</h3>

<p>${note.department}</p>

<a href="${note.pdf}" target="_blank">

<button>Open PDF</button>

</a>

</div>

`;

});

}

renderNotes(notes);

searchInput.addEventListener('keyup',function(){

let value=this.value.toLowerCase();

let filtered=notes.filter(note=>

note.name.toLowerCase().includes(value) ||

note.department.toLowerCase().includes(value)

);

renderNotes(filtered);

});