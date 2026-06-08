// let num1 = 3
// let num2 = 5
// let sum = 0

// document.querySelector("#numl-el").textContent = num1
// document.querySelector("#num2-el").textContent = num2

// function adding(){
//     sum = num1 + num2
//     document.querySelector("#sum-el").textContent = "Sum:" + sum;
// }



// function subtracting(){
//     sum = num1 - num2
//     document.querySelector("#sum-el").textContent = "Subtract:" + sum;
// }




// function multiplying(){
//     sum = num1 * num2
//     document.querySelector("#sum-el").textContent ="Product:" + sum;
// }



// function dividing(){
//     sum = num1 / num2
//     document.querySelector("#sum-el").textContent ="Divided:"+ sum;
// }

let homeTeam = 0
let awayTeam = 0


let homeSocre = document.querySelector("#home-score")
let awayScore = document.querySelector("#guest-score")


function changeScore(teamName,points){
    if(teamName == 'home'){
    homeTeam += points
    homeSocre.textContent = homeTeam}
    else {
        awayTeam += points
        awayScore.textContent = awayTeam
    }



    if(homeTeam > awayTeam){
        document.querySelector(".leading-team").innerHTML = 'Home Team is leading'
    }else if ( homeTeam == awayTeam){
        document.querySelector(".leading-team").innerHTML = 'Both Team score are Tie'
    }else{
        document.querySelector(".leading-team").innerHTML = 'Away Team is leading'
    }
}


function newGame(){
    homeTeam = 0
    awayTeam = 0
    awayScore.textContent = awayTeam
    homeSocre.textContent = homeTeam

    document.querySelector(".leading-team").innerHTML = 'New Game lets go'
    
}


