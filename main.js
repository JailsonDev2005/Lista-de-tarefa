const inputBox = document.getElementById("inputBox");
const listContainer = document.getElementById("list-container");

function addTarefa(){
    if(inputBox.value === ''){
        alert("Digite uma tarefa")
    }else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "❌";
        li.appendChild(span)
    }
 
    inputBox.value = ''
}

listContainer.addEventListener("click", (e)=>{
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove()
    }
}, false)