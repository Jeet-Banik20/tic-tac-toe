let boxs= document.querySelectorAll(".box");
let msgTxt= document.getElementById("msg");
let player1= true;
let winCnd= [[0,1,2], [0,3,6], [0,4,8], [1,4,7], [2,5,8], [2,4,6], [3,4,5], [6,7,8]];
boxs.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(player1===true)
        {
            box.innerText= "x";
            player1= false;
        }
        else
        {
            box.innerText= "o";
            player1= true;
        }
        box.disabled= true;
        winner();
    });
});


function winner() {
    for(let cnd of winCnd)
    {
        let pos1val= boxs[cnd[0]].innerText;
        let pos2val= boxs[cnd[1]].innerText;
        let pos3val= boxs[cnd[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!="")
        {
            if(pos1val===pos2val && pos2val===pos3val)
            {
                showWinner(pos1val);
                boxs[cnd[0]].style.backgroundColor= "#ddffdd";
                boxs[cnd[1]].style.backgroundColor= "#ddffdd";
                boxs[cnd[2]].style.backgroundColor= "#ddffdd";
            }
        }
    }
};

function showWinner(winval) {
    if(winval==="x")
    {
        msgTxt.innerText= "Player1 winner";
    }
    else
    {
        msgTxt.innerText= "Player2 winner";
    }
    for(let i=0;i<9;i++)
    {
        boxs[i].disabled= true;
    }
};