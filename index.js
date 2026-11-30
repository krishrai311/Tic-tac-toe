function restart(){
    window.location="index.html";
}

const cells=document.getElementsByClassName('cell')
let player="O";
let isGameactive=true;

function playerClick(user){

    if (!isGameactive) {
        alert("Restart the game");
        return;
    }

    if (cells[user].innerHTML == "") {
        cells[user].innerHTML = player;
    }
    
    else {
        alert("Cell already filled!");
        return;
    }

    checkWinner();

     if (!isGameactive) {
        return;
    }


    if(player=="O") player="X"
    else player="O"

    document.getElementById('turn').innerHTML=player +" ' turn";
}

function checkWinner(){

    if(player==cells[0].innerHTML && player==cells[1].innerHTML && player==cells[2].innerHTML){
        alert(player + " Won the game");
        
    }


    else if(player==cells[3].innerHTML && player==cells[4].innerHTML && player==cells[5].innerHTML){
        alert(player + " Won the game");
    
    }

    else if(player==cells[6].innerHTML && player==cells[7].innerHTML && player==cells[8].innerHTML){
        alert(player + " Won the game");
    
    }

    else if(player==cells[0].innerHTML && player==cells[3].innerHTML && player==cells[6].innerHTML){
        alert(player + " Won the game");
    }

    else if(player==cells[1].innerHTML && player==cells[4].innerHTML && player==cells[7].innerHTML){
        alert(player + " Won the game");
    }

    else if(player==cells[2].innerHTML && player==cells[5].innerHTML && player==cells[8].innerHTML){
        alert(player + " Won the game");
    }

    else if(player==cells[0].innerHTML && player==cells[4].innerHTML && player==cells[8].innerHTML){
        alert(player + " Won the game");
    }

    else if(player==cells[2].innerHTML && player==cells[4].innerHTML && player==cells[6].innerHTML){
        alert(player + " Won the game");
    }

    else{
        let count=0;
        for(let i=0;i<cells.length;i++){
            if(cells[i].innerHTML!== ""){
                count++;
            }
        }

        if(count==9){
            alert("Match Draw!");
            isGameactive =false;
            document.getElementById('turn').innerHTML ="Match Draw!";
        }
        return;
    }

    isGameactive =false;
    document.getElementById('turn').innerHTML =player +" Won the game";
}