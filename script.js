const todo=document.getElementById('todo')
const progress=document.getElementById('progress')
const done=document.getElementById('done')
let dragElement=null
let allcols=[todo,progress,done]
//this var will store the task being dragged


const tasks=document.querySelectorAll('.task')
// returns an html coll, an array like element
//on which foreach can be run

tasks.forEach(task=>{
    task.addEventListener('drag',(e)=>{
        //eventlistener on each task, when it is dragged
        //console.log('dragging', e)
        dragElement=task
        //here we stored the dragged task
    })
})

// progress.addEventListener('dragenter',(e)=>{
//     //eventlistener if something is dragged inside this div
//     progress.classList.add('hover-over')
//dragenter means that mousenters with left click on
// })

// progress.addEventListener('dragleave' ,(e)=>{
//     progress.classList.remove('hover-over')
// })

function addDragEvents(col){
    col.addEventListener('dragenter', (e)=>{
        e.preventDefault()
        col.classList.add('hover-over')
    })
    col.addEventListener('dragleave', (e)=>{
        e.preventDefault()
        col.classList.remove('hover-over')
    })

    col.addEventListener('dragover',(e)=>{
        e.preventDefault()
        //by adding preventdefault, on dragenter a 
        //faint sign of add(+) appears beneath the cursor
    })

    col.addEventListener('drop',(e)=>{
        e.preventDefault()
        col.appendChild(dragElement)
        //in the col where the task is dropped
        //the dragElement, i.e the task being is dragged
        //is appended, so it shows inside that col

        col.classList.remove('hover-over')
        //post-drop, hover class is removed
        
        allcols.forEach((cols)=>{
            const tasks=cols.querySelectorAll('.task')
            //all tasks in a particular column
            //tasks is an html collection(arraylike)
            const count=cols.querySelector('.heading .right')

            count.innerText=tasks.length

        })

    })

}
//this function above makes the code less repetitive
addDragEvents(todo)
addDragEvents(progress)
addDragEvents(done)


//functionality to toggle the textarea
//in the middle of the screen
//on pressing ADD NEW TASK btn
const toggleModalbtn=document.querySelector("#toggle-modal")
const modal =document.querySelector('.modal')
const modalBg=document.querySelector('.bg')
const addTaskBtn=document.getElementById("add-new-task")


toggleModalbtn.addEventListener('click' ,function(){
    modal.classList.toggle('active')
})

modalBg.addEventListener('click',()=>{
    modal.classList.remove('active')
})

addTaskBtn.addEventListener('click',()=>{
    let taskTitle=document.getElementById('taskTitle').value
    let taskDsc=document.getElementById('taskdsc').value

    const div=document.createElement('div')
    div.classList.add('task')
    div.setAttribute('draggable','true')

    div.innerHTML=`<h2>${taskTitle}</h2>
                   <p>${taskDsc}</p>
                   <button>Delete</button>`

    todo.appendChild(div)

    //adds task to the todo list
    
    
    allcols.forEach(cols=>{
        const tasks=cols.querySelectorAll('.task')
            //all tasks in a particular column
            //tasks is an html collection(arraylike)
        const count=cols.querySelector('.heading .right')

        count.innerText=tasks.length
    })
    div.addEventListener('drag', function(){
        dragElement=div
        //makes the new task draggable 
    })
    modal.classList.remove('active')

    


})