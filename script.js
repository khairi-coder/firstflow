const menuToggle = document.querySelector('#menu-toggle')
const siteMenu = document.querySelector('#site-menu')

if (menuToggle && siteMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
    menuToggle.setAttribute('aria-expanded', String(!isExpanded))
    menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu')
    siteMenu.classList.toggle('hidden', isExpanded)
    siteMenu.classList.toggle('flex', !isExpanded)
  })

  siteMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 639px)').matches) {
        menuToggle.setAttribute('aria-expanded', 'false')
        menuToggle.setAttribute('aria-label', 'Open navigation menu')
        siteMenu.classList.add('hidden')
        siteMenu.classList.remove('flex')
      }
    })
  })
}

const quizStage = document.querySelector('#quiz-stage')

if (quizStage) {
  const quizQuestions = [
    {
      prompt: 'A period is a normal body process. Is that true or false?',
      answers: ['True', 'False'],
      correct: 0,
      explanation: 'True. A period is a normal part of the menstrual cycle.',
    },
    {
      prompt: 'When periods first begin, do they always arrive on the same schedule?',
      answers: ['Yes, always', 'No, they can be irregular at first'],
      correct: 1,
      explanation: 'They can be irregular at first. Bodies and cycles vary from person to person.',
    },
    {
      prompt: 'If period pain is severe or stops someone doing everyday activities, what should they do?',
      answers: ['Just hide it and wait', 'Tell a trusted adult and ask a health professional'],
      correct: 1,
      explanation: 'Severe or disruptive pain deserves support. It should not be brushed off.',
    },
    {
      prompt: 'If a period starts at school and someone needs a product, what can they do?',
      answers: ['Ask a trusted adult or school staff member', 'They have to wait until they get home'],
      correct: 0,
      explanation: 'A teacher, school nurse, or another trusted adult may be able to help find supplies or a private place.',
    },
    {
      prompt: 'Who can learn about periods and help make them easier to talk about?',
      answers: ['Only people who have periods', 'Everyone'],
      correct: 1,
      explanation: 'Everyone can learn. Understanding periods helps people support each other respectfully.',
    },
  ]

  const progressLabel = document.querySelector('#quiz-progress-label')
  const scoreLabel = document.querySelector('#quiz-score')
  const progressBar = document.querySelector('#quiz-progress')
  const progressTrack = progressBar?.parentElement
  let questionIndex = 0
  let score = 0
  let hasAnswered = false

  function renderQuestion() {
    const question = quizQuestions[questionIndex]
    hasAnswered = false
    progressLabel.textContent = `Question ${questionIndex + 1} of ${quizQuestions.length}`
    scoreLabel.textContent = `Score: ${score}`
    progressTrack.setAttribute('aria-valuenow', String(questionIndex))
    progressBar.style.width = `${(questionIndex / quizQuestions.length) * 100}%`

    const heading = document.createElement('h2')
    heading.className = 'text-xl font-extrabold leading-8 text-flow-ink sm:text-2xl'
    heading.textContent = question.prompt

    const answerList = document.createElement('div')
    answerList.className = 'mt-5 grid gap-3 sm:grid-cols-2'
    answerList.setAttribute('role', 'group')
    answerList.setAttribute('aria-label', 'Choose one answer')

    question.answers.forEach((answer, index) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'quiz-choice'
      button.textContent = answer
      button.dataset.answerIndex = String(index)
      answerList.append(button)
    })

    const feedback = document.createElement('p')
    feedback.id = 'quiz-feedback'
    feedback.className = 'mt-5 hidden rounded-2xl px-4 py-3 text-sm font-semibold leading-6 sm:text-base'
    feedback.setAttribute('aria-live', 'polite')

    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.className = 'mt-5 hidden min-h-11 items-center justify-center rounded-full bg-flow-ink px-5 py-2.5 font-bold text-white transition hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flow-ink'
    nextButton.textContent = questionIndex === quizQuestions.length - 1 ? 'See my result' : 'Next question'
    nextButton.addEventListener('click', () => {
      if (!hasAnswered) return
      questionIndex += 1
      if (questionIndex < quizQuestions.length) {
        renderQuestion()
      } else {
        renderResults()
      }
    })

    answerList.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return
      const selectedButton = event.target.closest('button[data-answer-index]')
      if (!selectedButton || hasAnswered) return

      hasAnswered = true
      const isCorrect = Number(selectedButton.dataset.answerIndex) === question.correct
      if (isCorrect) score += 1
      scoreLabel.textContent = `Score: ${score}`
      progressTrack.setAttribute('aria-valuenow', String(questionIndex + 1))
      progressBar.style.width = `${((questionIndex + 1) / quizQuestions.length) * 100}%`
      feedback.classList.remove('hidden')
      feedback.classList.add(isCorrect ? 'bg-emerald-50' : 'bg-rose-100')
      feedback.classList.add(isCorrect ? 'text-emerald-900' : 'text-rose-950')
      feedback.textContent = `${isCorrect ? 'That’s right!' : 'Good to learn:'} ${question.explanation}`
      selectedButton.setAttribute('aria-pressed', 'true')
      answerList.querySelectorAll('button').forEach((button) => {
        button.disabled = true
        if (Number(button.dataset.answerIndex) === question.correct) {
          button.classList.add('quiz-choice-correct')
        }
      })
      nextButton.classList.remove('hidden')
      nextButton.classList.add('inline-flex')
      nextButton.focus()
    })

    quizStage.replaceChildren(heading, answerList, feedback, nextButton)
  }

  function renderResults() {
    progressLabel.textContent = 'Quiz complete'
    progressTrack.setAttribute('aria-valuenow', String(quizQuestions.length))
    progressBar.style.width = '100%'
    scoreLabel.textContent = `Score: ${score} / ${quizQuestions.length}`

    const result = document.createElement('div')
    result.className = 'py-3 text-center'
    const heading = document.createElement('h2')
    heading.className = 'text-2xl font-extrabold text-flow-ink sm:text-3xl'
    heading.textContent = score === quizQuestions.length ? 'Amazing work!' : 'Nice work learning!'
    const message = document.createElement('p')
    message.className = 'mx-auto mt-3 max-w-xl leading-7 text-stone-600'
    message.textContent = `You got ${score} out of ${quizQuestions.length}. Every question is a chance to learn, and you can try again whenever you like.`
    const retryButton = document.createElement('button')
    retryButton.type = 'button'
    retryButton.className = 'mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-flow-ink px-5 py-2.5 font-bold text-white transition hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flow-ink'
    retryButton.textContent = 'Try again'
    retryButton.addEventListener('click', () => {
      questionIndex = 0
      score = 0
      renderQuestion()
    })
    result.append(heading, message, retryButton)
    quizStage.replaceChildren(result)
  }

  renderQuestion()
}


const readyPlan = document.querySelector('#ready-progress-track')

if (readyPlan) {
  const checks = [...document.querySelectorAll('.ready-check')]
  const progressLabel = document.querySelector('#ready-progress-label')
  const progressBar = document.querySelector('#ready-progress-bar')
  const progressMessage = document.querySelector('#ready-progress-message')

  function updateReadyProgress() {
    const completed = checks.filter((check) => check.checked).length
    const total = checks.length
    progressLabel.textContent = `${completed} of ${total} steps checked`
    readyPlan.setAttribute('aria-valuemax', String(total))
    readyPlan.setAttribute('aria-valuenow', String(completed))
    progressBar.style.width = `${(completed / total) * 100}%`

    if (completed === total) {
      progressMessage.textContent = 'You have reviewed every step. Being prepared does not mean you need to have everything figured out.'
    } else if (completed === 0) {
      progressMessage.textContent = 'Check the steps that feel useful. You can come back to anything later.'
    } else {
      progressMessage.textContent = 'Good progress. There is no deadline and you can change your checks whenever you like.'
    }
  }

  checks.forEach((check) => check.addEventListener('change', updateReadyProgress))
  document.querySelector('#print-ready-plan')?.addEventListener('click', () => window.print())
  document.querySelector('#reset-ready-plan')?.addEventListener('click', () => {
    checks.forEach((check) => { check.checked = false })
    updateReadyProgress()
  })

  updateReadyProgress()
}
