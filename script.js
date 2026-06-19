const taskinput =document.getElementById('taskinput');
const addtaskbtn = document.getElementById('addtaskbtn');
const tasklist = document.getElementById('tasklist');

addtaskbtn.addEventListener('click',()=>{
    const tasktext = taskinput.value.trim();
    if(tasktext !==''){
        addtask(tasktext);
        taskinput.value ='';
    }
});

taskinput.addEventListener('keypress',(e)=>{
    if(e.key === 'Enter'){
        const tasktext = taskinput.value.trim();
    if(tasktext !==''){
        addtask(tasktext);
        taskinput.value ='';
    }
    }
});

function addtask(tasktext){
    const li = document.createElement('li');
    li.innerHTML =`<span>${tasktext}</span> 
    <button class="delbtn">Delete</button>`;
    tasklist.appendChild(li);

    li.addEventListener('click',()=>{
        li.classList.toggle('completed');
    });

    const deletebtn = li.querySelector('.delbtn');
    deletebtn.addEventListener('click',(e)=>{
        e.stopPropagation();
        tasklist.removeChild(li);
    });
}