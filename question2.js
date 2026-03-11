document.getElementById("add").addEventListener("click", function(event){
    event.preventDefault();
    
    let list = document.getElementById("list");
    let item = document.getElementById("item").value.trim();

    if(item === "") return; 

    let words = item.split(" ");
    for(let i = 0; i < words.length; i++){
        if(words[i] !== ""){
            let li = document.createElement("li");
            li.textContent = words[i];
            list.appendChild(li);
        }
    }

    
    for(let i = 0; i < list.children.length; i++){
        if(i % 2 === 0){
            list.children[i].style.backgroundColor = "white";
        } else {
            list.children[i].style.backgroundColor = "yellow";
        }
    }

    document.getElementById("item").value = ""; 
});


let removedCount = 0;
let removedDiv = document.createElement("div");
document.getElementById("remove").insertAdjacentElement("afterend", removedDiv);

document.getElementById("remove").addEventListener("click", function(event){
    event.preventDefault();
    
    let list = document.getElementById("list");
    let item = document.getElementById("item").value.trim();
    if(item === "") return; 

    for(let i = 0; i < list.children.length; i++){
        if(list.children[i].textContent.toLowerCase() === item.toLowerCase()){
            let removedItem = list.children[i].textContent;
            list.removeChild(list.children[i]);

           
            let p = document.createElement("p");
            p.textContent = removedItem;
            p.style.color = "red";
            p.style.fontWeight = "bold";
            removedDiv.appendChild(p);

            removedCount++;

        
            let countP = document.getElementById("removed-count");
            if(!countP){
                countP = document.createElement("p");
                countP.id = "removed-count";
                countP.style.color = "green";
                removedDiv.appendChild(countP);
            }
            countP.textContent = "Number of items removed: " + removedCount;

            break; 
        }
    }

   
    for(let i = 0; i < list.children.length; i++){
        if(i % 2 === 0){
            list.children[i].style.backgroundColor = "white";
        } else {
            list.children[i].style.backgroundColor = "yellow";
        }
    }

    document.getElementById("item").value = ""; 
});