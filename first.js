let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let turno=true;
let newbtn=document.querySelector("#newbtn");
let msgcont=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
const win=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,7],[2,4,6],[3,4,5],[6,7,8]];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turno){
            box.innerText="O";
            turno=false;
        }
        else{
            box.innerText="X";
            turno=true;
        }
        box.disabled=true;
        checkwinner();
    });
});
const enabledboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resetgame=()=>{
    turno=true;
    enabledboxes();
    msgcont.classList.add("hide");
}
const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const showwinner=(winner)=>{
    msg.innerText=`Congratulations winner is ${winner}`;
    msgcont.classList.remove("hide");
}
const checkwinner=()=>{
    for(let pattern of win){
       let pos1=boxes[pattern[0]].innerText;
       let pos2=boxes[pattern[1]].innerText;
       let pos3=boxes[pattern[2]].innerText;
       if(pos1!="" && pos2!="" && pos3!=""){
        if(pos1===pos2 && pos2===pos3){
            console.log("winner",pos1);
            disabledboxes();
            showwinner(pos1);
        }
       }
    }
};
newbtn.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);

            