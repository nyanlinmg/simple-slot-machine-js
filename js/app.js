const display1 = document.getElementById("display1");
const display2 = document.getElementById("display2");
const display3 = document.getElementById("display3");
const input_bet = document.getElementById("input_bet");
const spin = document.getElementById("spin_btn");
const amount = document.getElementById("input_amount");
const show = document.getElementById("show_box");
const current_money = document.getElementById("current_money");

spin.onclick = function(){
    let animals = ["🦬","🐎","🐄"];
    let newArray = [];

    let total = Number(amount.value);
    let bet = Number(input_bet.value);
    let getPrice;

    for(let i = 0; i < animals.length; i++){
        let randomIndex = Math.floor(Math.random()*animals.length);
        newArray.push(animals[randomIndex]);
    }

    if(total < 1000 || isNaN(total)){
        show.textContent = "(Enter amount💵) Total amount must be at least $1000";
        show.style.color = "Red";
        return;
    }

    if(bet < 100 || isNaN(bet)){
        show.textContent = "Bet amount must be at least $100.";
        show.style.color = "Red";
        return;
    }else if(bet >= total){
        show.textContent = "Bet amount must be less than total amount.";
        show.style.color = "Red";
        return;
    }

    show.textContent = "";
    total -= bet;

    display1.textContent = newArray[0];
    display2.textContent = newArray[1];
    display3.textContent = newArray[2];

    input_bet.value = "";

    if(newArray[0] === newArray[1] && newArray[1] === newArray[2]){
        if(newArray[0] === "🦬"){
            total = (bet * 20) + total;
            show.textContent = "Bingo,You win! 20x of your bet 🥳";
            show.style.color = "Green";
        }else if(newArray[0] === "🐎"){
            total = (bet * 10) + total;
            show.textContent = "Bingo,You win! 10x of your bet 🥳";
            show.style.color = "Green";
        }else if(newArray[0] === "🐄"){
            total = (bet * 5) + total;
            show.textContent = "Bingo,You win! 5x of your bet 🥳";
            show.style.color = "Green";
        }
    }else{
            show.textContent = "Try again......Loser";
            show.style.color = "Red";
        }

    current_money.value = `$ ${total}`;
    amount.value = total;
    input_bet.value = "";
}