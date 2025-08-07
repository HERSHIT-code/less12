const input = document.querySelector('.input')
const btn = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox = document.querySelector('.game__box')
let score = 0
let time = 0
let interval = 0


btn.addEventListener('click', () => {
    if(input.value > 4){
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        clearInterval(interval)
        startGame()
        
        
    }else{
        alert('Вы ввели меньше 5 секунд')
    }
})
gameBox.addEventListener('click', (event)=>{
    if(event.target.classList.contains('ball')){
        score++
        event.target.remove()
        createBall()
    }
})

function startGame(){
    btn.disabled = true
    gameTime.innerHTML = time
    
    interval = setInterval(() => decreaseTime(), 1000)
    createBall()
    

}

function decreaseTime(){
    if(time == 1 ){
        endGame()
        gameTime.innerHTML = 0
    }else{
        gameTime.innerHTML = --time
    }
}

function endGame(){
    btn.disabled = false
    gameBox.innerHTML = `<h2 class = "result">Вы набрали ${score}</h2>`
    
}


function createBall(){
    let ball = document.createElement('div')
    ball.classList.add('ball')

    let color = random(1,6)
    let size = random(20,100)
    let form = random(1,3)

    ball.style.width = size + 'px'
    ball.style.height = size + 'px'
    
    if (color == 1){
        ball.style.background = 'red'
    }else if(color == 2){
        ball.style.background = 'blue'
    }else if(color == 3){
        ball.style.background = 'green'
    }else if(color == 4){
        ball.style.background = 'purple'
    }else if(color == 5){
        ball.style.background = 'yellow'
    }else{
        ball.style.background = 'wheat'
    }
    if(form == 1){

        ball.classList.remove('triangle', 'square', 'hz')
        ball.classList.add('hz')

    }else if(form == 2){

        ball.classList.remove('triangle', 'square', 'hz')
        ball.classList.add('triangle')

    }else{

        ball.classList.remove('triangle', 'square', 'hz')
        ball.classList.add('square')

    }




    let{width, height} = gameBox.getBoundingClientRect()

    let leftValue = random(0, width - size)
    let topValue = random(0, height - size)

    ball.style.left = leftValue + 'px'
    ball.style.top = topValue + 'px'
 





    gameBox.append(ball)

}


function random(min,max){
    return Math.floor(Math.random() * (max + 1 - min) + min)
}