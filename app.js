let textarea=document.querySelector("textarea");

textarea.addEventListener("input",()=>{
      
    let characters=textarea.value.replace(/\s/g,"").length;
    
    let alltext=textarea.value;
    let words=alltext===""?0:alltext.trim().split(" ").length;

    
    
    document.querySelector("#char").innerHTML=`You've written <b class="highlight">${characters} characters</b> and <b>${words} words</b>`;
});



