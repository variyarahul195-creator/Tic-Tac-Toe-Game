let boxes = document.querySelectorAll(".box");
let rstbtn = document.querySelector("#rst-btn");
let body = document.querySelector("body");
let newbtn = document.querySelector("#new-btn");
let newgame = document.querySelector(".winner");
let msg = document.querySelector("#msg");

let turn0 = true;//player 0 track
let count = 0;

const winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetgame = () =>{
    turn0 = true;
    count = 0;
    enableboxes();
    newgame.classList.add("hide");
}


boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        // console.log("btn");
        if(turn0){
            
            box.innerText = "O";
            turn0 = false;
        }else{
           
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        count++; 
        checkwinner();
    })
    
})

const disbleboxes =() =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableboxes =() =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) =>{
    msg.innerText = `Congratulations ${winner} 🎉`;
    newgame.classList.remove("hide");
    disbleboxes();
}

const checkwinner = () =>{
    for (let pattern of winpattern){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                console.log("Winner is ",pos1);
               showWinner(pos1);
               return ;
            }
        }
    }
    if (count === 9) {
        msg.innerText = "Match Draw!";
        newgame.classList.remove("hide");
        disbleboxes();
    }
};

newbtn.addEventListener("click",resetgame);
rstbtn.addEventListener("click",resetgame);