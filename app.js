const startScreen  = document.querySelector('#start-screen')
const quizScreen   = document.querySelector('#quiz-screen')
const resultScreen = document.querySelector('#result-screen')

const startBtn     = document.querySelector('#start-btn')
const nextBtn      = document.querySelector('#next-btn')
const restartBtn   = document.querySelector('#restart-btn')

const questionCount = document.querySelector('#question-count')
const questionText  = document.querySelector('#question-text')
const optionDiv     = document.querySelector('#option')
const feedback      = document.querySelector('#feedback')
const finalScore    = document.querySelector('#final-score')
const timerEl       =document.querySelector('#timer')
const liveScore     =document.querySelector('#live-score')

let timeLeft  =10
let timerId   =null
let questions = []
let current   = 0
let score     = 0

//it calls function-showQuestion when question is fetch
async function fetchQuestions() {
  questionText.textContent = 'Loading questions...'
  try {
    const response = await fetch('https://opentdb.com/api.php?amount=10&type=multiple')
    const data     = await response.json()
    questions      = data.results
    showQuestion()
  } catch(error) {
    questionText.textContent = 'Failed to load. Please try again.'
    console.log(error)
  }
}


function saveHighScore(){
  const current = parseInt(localStorage.getItem('highScore'))||0
  if(score>current){
    localStorage.setItem('highScore',score)
  }

function getHighScore(){
  return localStorage.getItem('highscore')||0
}
}

//defining function
function startTimer(){
  timeLeft = 10
  timerEl.textContent=''+timeLeft
  timerEl.classList.remove('danger')

  clearInterval(timerId)
  timerId = setInterval(()=>{
    timeLeft--
    timerEl.textContent=''+timeLeft

    if(timeLeft<=3){
      timerEl.classList.add('danger') 
    }

    if(timeLeft === 0){
      clearInterval(timerId)
      timeUp()
    }
  },1000)
}

//called when timer hits 0
function timeUp(){
  feedback.textContent='time up!'
  
  //disable all buttons
  const  allBtns= optionDiv.querySelectorAll('button')
  allBtns.forEach(btn=>btn.disabled = true)
  nextBtn.style.display = 'inline-block'
}
 
//stops the timer - call this when user pick answer
function stopTimer(){
clearInterval(timerId)
  timerEl.style.color = ''//reset color
}


function showQuestion() {
  const q = questions[current]
document.querySelector('#progress-bar').style.width =
  `${((current) / questions.length) * 100}%`

  questionCount.textContent = `Question ${current + 1} of ${questions.length}`
  questionText.innerHTML    = q.question    // fix 5: innerHTML not textContent
  liveScore.textContent = `score: ${score}`//live score

  const allOptions = [...q.incorrect_answers, q.correct_answer]  // fix 1: incorrect_answers
  const shuffled   = allOptions.sort(() => Math.random() - 0.5)

  optionDiv.innerHTML    = ''
  feedback.textContent   = ''
  nextBtn.style.display  = 'none'
  timerEl.style.color    = ''  //reset time color

  shuffled.forEach(option => {
    const btn = document.createElement('button')
    btn.innerHTML = option
    btn.addEventListener('click', () => selectAnswer(btn, option, q.correct_answer))
    optionDiv.appendChild(btn)
  })

  startTimer()
}


function selectAnswer(selectedBtn, selected, correct)
{
  stopTimer()
  const isCorrect = selected === correct

  if (isCorrect) 
  {
     score++
  feedback.textContent = '✅ Correct!'
  feedback.className   = 'feedback correct'
  selectedBtn.classList.add('correct')
} else {
  feedback.textContent = `❌ Wrong! Answer was: ${correct}`
  feedback.className   = 'feedback wrong'
  selectedBtn.classList.add('wrong')

  const allBtns = optionDiv.querySelectorAll('button')
  allBtns.forEach(btn => {
    if (btn.innerHTML === correct) btn.classList.add('correct')
  })
}


  const allBtns = optionDiv.querySelectorAll('button')
  allBtns.forEach(btn => btn.disabled = true)

  nextBtn.style.display = 'inline-block'
}

// fix 4: all functions at top level
function showNextQuestion() 
{
  current++
  if (current < questions.length) {showQuestion()
  }else{
  showResult()}
}

function showResult()
{
  clearInterval(timerId)
  saveHighScore()
  quizScreen.style.display   = 'none'
  resultScreen.style.display = 'block'
  finalScore.textContent     = `You scored ${score} out of ${questions.length}`  // fix 2
}


function restartQuiz() 
{
  clearInterval(timerId)
  current   = 0
  score     = 0
  questions = []
  resultScreen.style.display = 'none'
  startScreen.style.display  = 'block'
}


// fix 3 + fix 4: correct syntax, runs once at bottom
startBtn.addEventListener('click', () => {
  startScreen.style.display = 'none'    // fix 3: capital S
  quizScreen.style.display  = 'block'
  fetchQuestions()
})

nextBtn.addEventListener('click', showNextQuestion)
restartBtn.addEventListener('click', restartQuiz)