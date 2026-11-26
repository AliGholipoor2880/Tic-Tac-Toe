const allnumber = [];
let player1 = [];
let player2 = [];
let btn = document.querySelectorAll(".btn");
let nobat = document.getElementById("alamNobat");
let conterX = document.getElementById("conterX");
let conterO = document.getElementById("conterO");
let game = false ;
let player = true ; 
let conterx = 0 ;
let contero = 0 ;
let bab = document.getElementById("bab");
//حالات برنده شدن

let winPatterns = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],

    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],

    [1, 5, 9],
    [3, 5, 7]
];

// modal
let modal = document.getElementById("modal");
let play = document.getElementById("confirmModal");

function startGame(){
    game = true ; 
    modal.style.display = "none"
    nobat.innerHTML = "Turn X"
    conterX.innerHTML = `X = ${conterx}`;
    conterO.innerHTML = `O = ${contero}`;

    allnumber.length = 0;
    player1.length = 0;
    player2.length = 0; 
    player = true ; 
    btn.forEach((btn) => {
        btn.innerHTML = "" ;
    })
}

btn.forEach((btn) => {
    btn.addEventListener("click" , () =>{
        if(allnumber.includes(Number(btn.name))){
            return;
        }
        if(player === true){
            if(game === false){
                return;
            }
            btn.innerText = "X";
            player1.push(Number(btn.name));
            allnumber.push(Number(btn.name));
            nobat.innerHTML = "Turn O"
            player = false ;
            CheckingStatus();
        }
        else{
            if(game === false){
                return;
            }
            btn.innerText = "O";
            player2.push(Number(btn.name));
            allnumber.push(Number(btn.name));
            nobat.innerHTML = "Turn X"
            player = true ;
            CheckingStatus();
        }
        console.log(`${btn} clicked!`);
    });

})

function CheckingStatus(){
    let winnerX = winPatterns.some((pattern) => {
        return pattern.every((number) => {
            return player1.includes(number);
        });
    });
    let winnerO = winPatterns.some((pattern) => {
        return pattern.every((number) => {
            return player2.includes(number);
        });
    }); 
    
    
    if(winnerX === true){
        bab.innerText = "X Winner";
        nobat.innerHTML = "X Winner";
        conterx++ ;
        game = false;
        modal.style.display = "flex"
    }
    else if(winnerO === true){
        bab.innerText = "O Winner";
        nobat.innerHTML = "O Winner";
        contero++ ; 
        game = false;
        modal.style.display = "flex"
    }
    else if(allnumber.length === 9){
        nobat.innerHTML = "The game ended in a draw.";
        game = false;
        bab.innerText = "The game ended in a draw.";
        modal.style.display = "flex"
    }
}