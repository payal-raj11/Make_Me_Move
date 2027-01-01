/*getting the  nav to switch sides */
type ScreenName='habits'|'tasks'|'focus'|'streaks';
let currtab:ScreenName='tasks';
const tasks=document.querySelector<HTMLElement>("#tasks");
const habits=document.querySelector<HTMLElement>("#habits");
const focus=document.querySelector<HTMLElement>("#focus");
const streaks=document.querySelector<HTMLElement>("#streaks");
const tasks_icon=document.querySelector("#tasks_icon");
const habits_icon=document.querySelector("#habits_icon");
const focus_icon=document.querySelector("#focus_icon");
const streaks_icon=document.querySelector("#Streaks_icon");

function returnele(ct:string){
    if(ct==='tasks')return tasks;
    else if(ct==='habits')return habits;
    else if(ct==='focus')return focus;
    else return streaks;
}
function returnicon(ct:string){
     if(ct==='tasks')return tasks_icon;
    else if(ct==='habits')return habits_icon;
    else if(ct==='focus')return focus_icon;
    else return streaks_icon;
}
function showscreen(name:ScreenName ){
    const oldscreen=returnele(currtab);
    const newscreen=returnele(name);
    const oldicon=returnicon(currtab);
    const newicon=returnicon(name);
    if(oldscreen && newscreen && oldicon && newicon){
        oldscreen.hidden = true;
        newscreen.hidden = false;
        currtab=name;
        oldicon.classList.remove("choosen");
        newicon.classList.add("choosen");
    }
}

tasks_icon?.addEventListener("click",()=>{
    showscreen('tasks')
})
habits_icon?.addEventListener("click",()=>{
    showscreen('habits')
})
focus_icon?.addEventListener("click",()=>{
    showscreen('focus')
})
streaks_icon?.addEventListener("click",()=>{
   showscreen('streaks')
})


/*working on the tasks now*/
type Priority='Low' |'Medium' |'High';
type Place='Work' | 'Personal';
type Time=string|null;
interface task{
    id:string;
    name:string;
    time:Time;
    place:Place;
    priority:Priority;
    done:boolean;
}

let AllTasks:task[]=[
    {id:"task_1",
    name:"Review weekly Plan",
    time:"9:00 AM",
    place:'Work',
    priority:'Low',
    done:false
    },
     {id:"task_2",
    name:"Book dentist Plan",
    time:"2:00 PM",
    place:'Personal',
    priority:'High',
    done:true
    },
    {id:"task_3",
    name:"Book dentist Plan",
    time:"2:00 PM",
    place:'Personal',
    priority:'High',
    done:false
    },
     {id:"task_1",
    name:"Review weekly Plan",
    time:"9:00 AM",
    place:'Work',
    priority:'Low',
    done:false
    }
];

console.log(AllTasks);
/*displaying it on screen */
function rendertasks(){
    let donecount:number=0;
const taskslist=document.querySelector("#task-list") as HTMLUListElement | null;
taskslist?.replaceChildren();
for(let i:number=0;i<AllTasks.length;i++){
        if(taskslist && AllTasks[i]){
            if(AllTasks[i].done)donecount++;
            const li=document.createElement("li");
            /*checkbox*/
            const checkbox:HTMLInputElement=document.createElement('input');
            checkbox.type='checkbox';
            checkbox.classList.add("tick_box");
            checkbox.addEventListener("change",()=>{
                AllTasks[i].done=!AllTasks[i].done;
                if(AllTasks[i].done){
                    checkbox.checked=true;
                    donecount++;
                }
                else{
                    checkbox.checked=false;
                    donecount--;
                }
                saveTasks();
                updateprogress();
            })
            if(AllTasks[i].done){
                    checkbox.checked=true;
            }
            

            li.classList.add("task");
            li.append(checkbox);
            
            /*div content*/
            const div1=document.createElement('div');
            div1.classList.add('details');
            li.append(div1);
                /*div2 info*/
                const div2=document.createElement('div');
                 div2.classList.add('info');
                 const content=document.createElement('label');
                 content.classList.add('content');
                 content.textContent=AllTasks[i].name;
                 const time=document.createElement('label');
                 time.classList.add('time');
                 time.textContent=AllTasks[i].time+' . '+ AllTasks[i].place;
                 div2.append(content);
                 div2.append(time);
                 div1.append(div2);
                
                 //div 3  priority
                const div3=document.createElement('div');
                 div3.classList.add('priority' ,AllTasks[i].priority);
                 div3.textContent=AllTasks[i].priority;
                 div1.append(div3);
                 //dots
                 const dots=document.createElement('button');
                 dots.classList.add('dots');
                 dots.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.00001 7.99999C4.00001 8.36818 3.70153 8.66666 3.33334 8.66666C2.96515 8.66666 2.66667 8.36818 2.66667 7.99999C2.66667 7.63181 2.96515 7.33333 3.33334 7.33333C3.70153 7.33333 4.00001 7.63181 4.00001 7.99999Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke="#56675F"/>
<path d="M8.66668 7.99999C8.66668 8.36818 8.3682 8.66666 8.00001 8.66666C7.63182 8.66666 7.33334 8.36818 7.33334 7.99999C7.33334 7.63181 7.63182 7.33333 8.00001 7.33333C8.3682 7.33333 8.66668 7.63181 8.66668 7.99999Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke="#56675F"/>
<path d="M13.3333 7.99999C13.3333 8.36818 13.0349 8.66666 12.6667 8.66666C12.2985 8.66666 12 8.36818 12 7.99999C12 7.63181 12.2985 7.33333 12.6667 7.33333C13.0349 7.33333 13.3333 7.63181 13.3333 7.99999Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke="#56675F"/>
</svg>`
            div1.append(dots);

             li.append(div1);
            taskslist.append(li);

        }
}
/*today's task*/

document.querySelector('#items_no').textContent=AllTasks.length+' items';
/*status*/
function updateprogress(){
const words = ["Zero", "One", "Two", "Three", "Four", "Five","Six" ,"Seven" ,"Eight","Nine","Ten"];
if(donecount>10){
    document.querySelector('#quote').textContent='More than ten tasks down.keep going'; 
}
else{
    document.querySelector('#quote').textContent=  words[donecount]+' tasks down.keep going'; 
}

 document.querySelector('#comp_st').textContent=donecount + ' of ' + AllTasks.length + ' done';

}
updateprogress();
}

const addbtn=document.querySelector<HTMLElement>("#add_task");
const addDialog=document.querySelector<HTMLDialogElement>("#add_task_dialog")
addbtn.addEventListener('click',()=>{
       
        addDialog?.showModal();
        })
function addtask(info:task){
     AllTasks.push(info);
     saveTasks();
    rendertasks();
    addDialog?.close();
}
const saved = localStorage.getItem("tasks");
if (saved) {
  AllTasks = JSON.parse(saved) as task[];
}


rendertasks();

const dueInput = document.querySelector<HTMLInputElement>("#due-input");
const dueText=document.querySelector<HTMLElement>("#due-text");

dueInput?.addEventListener("click", () => {
    //showpicker is built in of browser used to open the small dialog of date and time
    
  dueInput.showPicker();

    
});
dueInput?.addEventListener("change", () => {
    //showpicker is built in of browser used to open the small dialog of date and tim

    if(dueText){
        dueText.textContent=dueInput.value;
    }
});

//for the time 
const timeInput=document.querySelector<HTMLInputElement>("#time_input");
const timeText=document.querySelector<HTMLElement>("#time_text");

timeInput?.addEventListener("click",()=>{
    timeInput.showPicker();
})
timeInput?.addEventListener("change",()=>{
    if(timeText){
        timeText.textContent=timeInput.value;
    }
})
//closing of dialog
const cross_task=document.querySelector<HTMLElement>("#cross_task");
cross_task?.addEventListener("click",()=>{
    addDialog?.close();
})

const buttons=document.querySelectorAll<HTMLButtonElement>(".priority_bar");
let prev_prior:HTMLButtonElement | undefined;;
prev_prior=buttons[1];
buttons?.forEach((button)=>{
     if(button.classList.contains("chose_add_pr")){
        prev_prior=button;
    }
    button.addEventListener('click',()=>{
         if(prev_prior)prev_prior.classList.remove("chose_add_pr")
        button.classList.add("chose_add_pr");
        prev_prior=button;
       
    })
}
)
/*interface task{
    id:string;
    name:string;
    
    time:Time;
    place:Place;
    priority:Priority;
    done:boolean;
}
*/
//make the add _task we can use the value of each boxes and if no value is there throw an alert to  put something there 
const submit_task=document.querySelector<HTMLElement>("#submit_task");
const task_input=document.querySelector<HTMLInputElement>("#task_input");
submit_task?.addEventListener('click',()=>{
    let id_name=`task_${AllTasks.length+1}`;
    if(!task_input.value){
        alert("enter the task name");

    }
    else if(!dueInput.value){
        alert("enter the  date");
    }
    else if(!timeInput.value){
         alert("enter the  date");
    }
    else{
        addtask({id:id_name,name: task_input.value,time:timeInput.value,place:"Work",priority:prev_prior?.textContent .trim() as Priority,done:false});
    }

})
function saveTasks(): void {
    console.log("saving", AllTasks.length);
  
  localStorage.setItem("tasks", JSON.stringify(AllTasks));
}

//filters 
//ALL:shows all the tasks 
//to do:shows all the incomplete task
//Done:shows all the completed task

const all=document.querySelector("#all");
const todo=document.querySelector("#todo");
const done=document.querySelector("#done");
type chip_type='all'|'todo'|'done';
let prev_chip:chip_type='all';
function findchip(info:chip_type){
    if(info=='all')return all;
    else if(info=='todo')return todo;
    else return done;
}
all?.addEventListener("click",()=>{
 rendertasks();
    findchip(prev_chip)?.classList.remove("selected");
    all.classList.add("selected");
    prev_chip='all';
    
})
todo?.addEventListener("click",()=>{
 rendertasks();
    findchip(prev_chip)?.classList.remove("selected");
    todo.classList.add("selected");
     prev_chip='todo';
    
})
done?.addEventListener("click",()=>{
 rendertasks();
    findchip(prev_chip)?.classList.remove("selected");
    done.classList.add("selected");
     prev_chip='done';
    
})

//filter
const filter_dialog=document.querySelector<HTMLDialogElement>("#filter_dialog");
const filter=document.querySelector<HTMLElement>(".filter-btn")
filter?.addEventListener("click",()=>{
    console.log("filter clicked");
    filter_dialog?.showModal();
})
