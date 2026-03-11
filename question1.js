document.getElementById("Execute").addEventListener("click", function(event){
    event.preventDefault();
    
    let sentence = document.getElementById("sentence").value;
    let wordsDiv = document.getElementById("words");
    let countDiv = document.getElementById("count");

    sentence = sentence.replace(",", "").replace(".", "").replace("*", "").replace(":", "");
    let wordsArray = sentence.split(" ");
    
    let wordCount = 0;
    for(let i = 0; i < wordsArray.length; i++){
        if(wordsArray[i] !== ""){
            wordCount++;
        }
    }

    let displayWords = "";
    for(let i = 0; i < wordsArray.length; i++){
        if(wordsArray[i] !== ""){
            displayWords += "<u>" + wordsArray[i] + "</u> ";
        }
    }
    wordsDiv.innerHTML = displayWords;
    countDiv.innerHTML = wordCount;
});