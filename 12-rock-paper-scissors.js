const score = JSON.parse(localStorage.getItem('score')) || { wins: 0, looses: 0, ties: 0 };
        console.log(JSON.parse(localStorage.getItem('score')));
        function resetScore(){
            score.wins = 0;
            score.looses = 0;
            score.ties = 0;
            localStorage.setItem('score', JSON.stringify(score));
            document.querySelector("h4").innerHTML = "Score - Wins : "+score.wins+", "+"Looses : "+score.looses+", "+"Ties : "+score.ties
            document.querySelector("h5").innerHTML = "Score Reset Successfully!";
        }
        

        let isAutoPlaying = false;
        let intevalId;
        function autoPlay(){
            
                if(!isAutoPlaying){
                    let autoPlayBtn = document.querySelector(".auto-play-btn").innerText = 'Stop Auto Play';
                    
                    console.log(autoPlayBtn)

                        intevalId = setInterval( () => {
                        let Choice = ["Rock", "Paper", "Scissor"]
                        const option = Choice[Math.floor(Math.random() * 3)];
                        playGame(option);
                        isAutoPlaying = true;
                    },1000)
                }
                else{
                    let stopautoPlayBtn = document.querySelector(".auto-play-btn").innerText = 'Auto Play';

                    console.log(stopautoPlayBtn)


                    clearInterval(intevalId);
                    isAutoPlaying = false;

                    let autoPlayBtn = document.querySelector(".auto-play-btn").textContent;
                    console.log(autoPlayBtn)
                }

            
        }
        document.querySelector(".rock-btn").addEventListener('click',() => {
            playGame('rock');
        })

        document.querySelector(".paper-btn").addEventListener('click',() => {
            playGame('paper');
        })

        document.querySelector(".scissor-btn").addEventListener('click',() => {
            playGame('Scissor');
        })


        document.body.addEventListener('keydown',(event) =>{
            if(event.key === 'r'){
                playGame('Rock');
            }
            else if(event.key === 'p'){
                playGame('Paper')
            }
            else if(event.key === 's'){
                playGame('Scissor')
            }
        })

        function playGame(option){
            let Choice = ["Rock", "Paper", "Scissor"];
            let userChoice = option;
            let computerChoice = Choice[Math.floor(Math.random() * 3)];
            

            if(userChoice === computerChoice){
                document.querySelector("h5").innerHTML = "It's a Tie";
                bothChoices(userChoice,computerChoice);
                score.ties++;
            }
            else if(userChoice === 'Rock' && computerChoice === 'Paper'){
                document.querySelector("h5").innerHTML = "You Lost.";
                bothChoices(userChoice,computerChoice);
                score.looses++;
            }
            else if(userChoice === 'Rock' && computerChoice === 'Scissor'){
                document.querySelector("h5").innerHTML = "You Won.";
                bothChoices(userChoice,computerChoice);
                score.wins++;
            }
            else if(userChoice === 'Paper' && computerChoice === 'Scissor'){
                document.querySelector("h5").innerHTML = "You Lost.";
                bothChoices(userChoice,computerChoice);
                score.looses++;
            }
            else if(userChoice === 'Paper' && computerChoice === 'Rock'){
                document.querySelector("h5").innerHTML = "You Won.";
                bothChoices(userChoice,computerChoice);
                score.wins++;
            }
            else if(userChoice === 'Scissor' && computerChoice === 'Paper'){
                document.querySelector("h5").innerHTML = "You Won.";
                bothChoices(userChoice,computerChoice);
                score.wins++;
            }
            else if(userChoice === 'Scissor' && computerChoice === 'Rock'){
                document.querySelector("h5").innerHTML = "You Lost.";
                bothChoices(userChoice,computerChoice);
                score.looses++;
            }
            //Store Score Json in LocalStorage
            localStorage.setItem('score', JSON.stringify(score));
            document.querySelector("h4").innerHTML = "Score - Wins : "+score.wins+", "+"Looses : "+score.looses+", "+"Ties : "+score.ties
        }
        document.querySelector("h4").innerHTML = "Score - Wins : "+score.wins+", "+"Looses : "+score.looses+", "+"Ties : "+score.ties
        
        function bothChoices(userChoice,computerChoice){
            document.querySelector("p").innerHTML = `you 
        <img src="./${userChoice}-emoji.png" alt="" class="move-icon">
        <img src="./${computerChoice}-emoji.png" alt="" class="move-icon">
        Computer`
        }