let button = document.querySelectorAll(".box");
let resetBtn= document.querySelector(".reset");
let mssg = document.querySelector(".mssg")
let turnO = true;
let NewGameBtn = document.querySelector(".NewGame")
const WinPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
button.forEach((box) => {
  box.addEventListener("click",() => {
        console.log("Box Was Clicked");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });

    });
    const resetGame = () =>{
        turnO= true;
        enableBoxes();
        mssg.classList.add("hide")
        NewGameBtn.classList.add("hide")
    }
    const enableBoxes = () =>{
       for(let box of button){
         box.disabled=false;
         box.innerText ="";
       }
    }
    const  showWinner=(pos1Val)=>{
        mssg.innerText=` Congratulations Winner is ${pos1Val}`;
        mssg.classList.remove("hide");
    }
 
    const checkWinner = () => {
        for(let pattern of WinPatterns){
          
           let pos1Val =button[pattern[0]].innerText;
           let pos2Val =button[pattern[1]].innerText;
           let pos3Val =button[pattern[2]].innerText;
           if(pos1Val !== "" && pos2Val !== "" && pos3Val !== ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("Winner:", pos1Val);
                // disable remaining boxes after a win
                button.forEach(b => b.disabled = true);
                NewGameBtn.classList.remove("hide")
                
                showWinner(pos1Val);
            }
           }

            
        }
          
    }
 NewGameBtn.addEventListener("click",resetGame);
 resetBtn.addEventListener("click",resetGame);
