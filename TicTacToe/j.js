let first=prompt("enter 1st player name");
let second=prompt("enter 2nd player name");

let boxes=document.querySelectorAll(".box");
let resb=document.querySelector(".reset");
let winning=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
let gameb=document.querySelector("#bt");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            console.log("x");
            box.innerText="X";
            turnO=false;
        }
        else{
            console.log("o");
            box.innerText="O";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const showwinner = (winner)=>{
    msg.innerText=`Congratulations winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();

};
const checkwinner=(()=>{
    for(let winner of winning){
        let pos1=boxes[winner[0]].innerText;
        let pos2=boxes[winner[1]].innerText;
        let pos3= boxes[winner[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("winner",pos1);
                showwinner(pos1);

            } 
        }
    }
});
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resetbtn=()=>{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");
}
resb.addEventListener(("click"),(resetbtn)); 
gameb.addEventListener(("click"),(resetbtn));