'use strict';
const tbody = document.querySelector('tbody');
const btn = document.querySelector('#btn');
const sort = document.querySelector('#sort');
let isEditing = false
let editingId = null;
document.addEventListener('DOMContentLoaded', function () { desc(todos) })
const form = document.querySelector('form');
let todos = JSON.parse(localStorage.getItem('todos')) || [];
btn.addEventListener('click', function (e) {
  e.preventDefault();
  const description = document.querySelector('#description').value;
  const todoDes = { description: description }
  if (!description) {
    alert("Please enter value");
    return
  }

  if(isEditing) {
    todos = todos.map(todo=> todo.id === editingId ? {...todo, ...todoDes} : todo )
    desc(todos);
    isEditing = false;
    editingId = null;
    btn.textContent = 'ADD'
  }  else {
    saveTodos({...todoDes, date: new Date().toDateString(), id: Date.now()})
    desc(todos);
  }
  
    localStorage.setItem('todos', JSON.stringify(todos));
    desc(todos);
    form.reset()

})

function desc(items) {
  tbody.innerHTML = "";
  items.forEach((item, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td >${index + 1}</td>
        <td >${item.description}</td>
        <td class="text-right" >${item.date}</td>
        <td class="text-right">
        <button  class="   hover:scale-102  edit cursor-pointer hover:opacity-[0.8] text-[#16a34a] border-b px-2 py-1 border-b-[#ccc]  rounded-sm text-xl "><ion-icon  data-index="${item.id}"  name="create"></ion-icon></script>
        <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script></button>
        <button  class=" hover:scale-102 text-[#dc2626]  cursor-pointer hover:opacity-[0.8]  border-b px-2 py-1 border-b-[#ccc] rounded-sm "><ion-icon data-delete=${item.id} name="trash-outline"></ion-icon></button>
        </td>
        
      `
    tbody.appendChild(row);

  })

}


function saveTodos(todo) {
  todos.push(todo);
  localStorage.setItem('todos', JSON.stringify(todos))
}


tbody.addEventListener('click', (e)=> {
  // delete functionality
  const isDeleteButton = e.target.name === 'trash-outline'
  if(isDeleteButton){
    const index = +(e.target.dataset.delete);
     todos = todos.filter(todo=>todo.id !== index)
     const yes = confirm("Are you sure ?")
     if(!yes) return
    localStorage.setItem('todos', JSON.stringify(todos));
    desc(todos);
  }

   //edit functionality
   const isEdit = e.target.name === 'create'
    if(isEdit){
    const description = document.querySelector('#description');
      const editingId = +(e.target.dataset.index);
      const currentTodo = todos.find(todo=> todo.id === editingId);
      description.value = currentTodo.description;
      btn.textContent = 'Update'
      isEditing = true;
      
    }

})

let sorted = true;
sort.addEventListener('click', ()=> {
 const sortTodos = sorted  ?  todos.sort((a,b)=> a.description.localeCompare(b.description)) : 
                    todos.sort((a,b)=> b.description.localeCompare(a.description))
 sorted = !sorted;
desc(sortTodos)
})
