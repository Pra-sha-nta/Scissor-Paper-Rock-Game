let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.getElementById('msg');
const player_score_para = document.getElementById('player_score');
const computer_score_para = document.getElementById('computer_score');

const drawGame = () => {
    msg.innerText = 'Game was draw, Play again';
    msg.style.backgroundColor = 'grey';
}

const showWinner = (userwin, userChoice, computerChoice) => {
    if (userwin) {
        userScore++;
        msg.innerText = `You win ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = 'green';
        player_score_para.innerText = userScore;
        computer_score_para.innerText = computerScore;
    } else {
        computerScore++;
        msg.innerText = `You lose ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor = 'red';
        player_score_para.innerText = userScore;
        computer_score_para.innerText = computerScore;
    }
}
const playgame = (userChoice) => {


    const computerChoice = gencomputerChoice();

    if (userChoice === computerChoice) {
        drawGame();

    }
    else {
        let userwin = true;
        if (userChoice === 'rock') {
            userwin = computerChoice === "paper" ? false : true;
        }
        else if (userChoice === 'scissor') {
            userwin = computerChoice === "rock" ? false : true;
        }
        else if (userChoice === 'paper') {
            userwin = computerChoice === "scissor" ? false : true;
        }
        showWinner(userwin, userChoice, computerChoice);

    }

}

const gencomputerChoice = () => {
    const rand = Math.floor(Math.random() * 3);
    if (rand === 0) {
        return 'rock';
    } else if (rand === 1) {
        return 'paper';
    } else {
        return 'scissor';
    }


}

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        playgame(userChoice);
    });
});
