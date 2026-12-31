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

const questionForm = document.querySelector('#question-form')

if (questionForm) {
  const questionInput = document.querySelector('#question-input')
  const questionSubmit = document.querySelector('#question-submit')
  const questionStatus = document.querySelector('#question-status')
  const questionAnswer = document.querySelector('#question-answer')
  const questionAnswerText = document.querySelector('#question-answer-text')
  const knowledge = [
    {
      question: 'What should I do if my period starts at school?',
      answer: 'Go somewhere private and ask a trusted adult, teacher, school nurse, or staff member for a pad or another period product and a place to change. It is okay to ask for help.',
    },
    {
      question: 'Are periods normal?',
      answer: 'Yes. A period is a normal body process. People can have different experiences, and early cycles may be irregular.',
    },
    {
      question: 'What products can I use during a period?',
      answer: 'Common options include pads, tampons, menstrual cups, and period underwear. A pad is often an easy first choice because it is worn outside the body. Follow the package directions and choose what feels comfortable.',
    },
    {
      question: 'How do I use a pad?',
      answer: 'Wash and dry your hands, remove the backing, and stick the pad securely inside clean underwear. Change it regularly and wrap used pads before placing them in a bin, not the toilet.',
    },
    {
      question: 'How do I use a tampon safely?',
      answer: 'Wash and dry your hands, follow the package directions, and use the lowest absorbency that works for your flow. Change it at least every 4–8 hours and never leave it in longer than the package says.',
    },
    {
      question: 'How does a menstrual cup work?',
      answer: 'A menstrual cup is inserted into the vagina to collect blood. Wash your hands and follow the manufacturer’s cleaning and use instructions. Stop and ask for help if insertion is painful or you cannot remove it.',
    },
    {
      question: 'Is period blood dirty?',
      answer: 'No. Period blood is part of a normal body process. Having a period does not mean someone is dirty or should feel ashamed.',
    },
    {
      question: 'Does everyone have the same period schedule?',
      answer: 'No. Periods can differ between people, and early cycles may not arrive on a regular schedule right away.',
    },
    {
      question: 'Is period pain normal?',
      answer: 'Mild cramps are common, but severe pain or pain that stops usual activities should not be brushed off. Tell a trusted adult and ask a health professional for advice.',
    },
    {
      question: 'What can help with period cramps?',
      answer: 'Warmth, a warm bath or shower, gentle movement, rest, and comfort measures may help some people. Ask a trusted adult before taking medicine and follow package directions or professional advice.',
    },
    {
      question: 'Can I shower or do normal activities during my period?',
      answer: 'Yes. A period does not usually require stopping normal activities. Choose what feels comfortable and ask a trusted adult or health professional if you are unsure.',
    },
    {
      question: 'What should I carry in a period pouch?',
      answer: 'Consider carrying one or two preferred products, spare underwear, a small disposable bag or pouch, and hand wipes or a way to wash hands.',
    },
  ]
  let extractor
  let knowledgeEmbeddings

  const showStatus = (message) => {
    questionStatus.textContent = message
    questionStatus.classList.remove('hidden')
  }

  const hideStatus = () => {
    questionStatus.classList.add('hidden')
  }

  const embed = async (texts) => {
    const output = await extractor(texts, { pooling: 'mean', normalize: true })
    return output.tolist()
  }

  const cosineSimilarity = (left, right) => {
    let total = 0
    for (let index = 0; index < left.length; index += 1) {
      total += left[index] * right[index]
    }
    return total
  }

  questionForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    const question = questionInput.value.trim()
    if (!question) return

    questionSubmit.disabled = true
    questionAnswer.classList.add('hidden')
    showStatus('Loading the private on-device model for the first time. This may take a moment.')

    try {
      if (!extractor) {
        const { pipeline } = await import('@huggingface/transformers')
        extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'q8' })
        knowledgeEmbeddings = await embed(knowledge.map((entry) => entry.question))
      }

      showStatus('Finding the closest trusted guide locally...')
      const [questionEmbedding] = await embed([question])
      let bestIndex = 0
      let bestSimilarity = -1

      knowledgeEmbeddings.forEach((embedding, index) => {
        const similarity = cosineSimilarity(questionEmbedding, embedding)
        if (similarity > bestSimilarity) {
          bestSimilarity = similarity
          bestIndex = index
        }
      })

      if (bestSimilarity < 0.35) {
        questionAnswerText.textContent = 'I could not find a close match in FirstFlow’s local guides. Try asking about products, periods starting at school, cramps, or how a period works. For personal concerns, talk with a trusted adult or health professional.'
      } else {
        questionAnswerText.textContent = knowledge[bestIndex].answer
      }

      hideStatus()
      questionAnswer.classList.remove('hidden')
    } catch (error) {
      console.error('Unable to load the local question helper:', error)
      showStatus('The private helper could not load. Please check your connection for the one-time model download, then try again.')
    } finally {
      questionSubmit.disabled = false
    }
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
