

var audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(frequency, duration, type, volume) {
  try {
    var ctx = getAudioCtx();
    var oscillator = ctx.createOscillator();
    var gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type || 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume || 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    
  }
}

function soundCorrect() {
  playTone(523, 0.12, 'sine', 0.3);
  setTimeout(function() { playTone(659, 0.12, 'sine', 0.3); }, 100);
  setTimeout(function() { playTone(784, 0.2, 'sine', 0.3); }, 200);
}

function soundWrong() {
  playTone(200, 0.15, 'sawtooth', 0.2);
  setTimeout(function() { playTone(180, 0.2, 'sawtooth', 0.2); }, 130);
}

function soundWin() {
  var notes = [523, 659, 784, 1047];
  for (var i = 0; i < notes.length; i++) {
    (function(note, delay) {
      setTimeout(function() { playTone(note, 0.3, 'sine', 0.35); }, delay);
    })(notes[i], i * 120);
  }
}

function soundClick() {
  playTone(400, 0.06, 'sine', 0.15);
}


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


function randItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}


var questionGenerators = {

  'k': function() {
    var a = randInt(1, 5);
    var b = randInt(1, 5);
    return { question: a + ' + ' + b + ' = ?', answer: a + b };
  },

  '1': function() {
    var type = randItem(['+', '-']);
    if (type === '+') {
      var a = randInt(1, 10);
      var b = randInt(1, 10);
      return { question: a + ' + ' + b + ' = ?', answer: a + b };
    } else {
      var big = randInt(5, 15);
      var small = randInt(1, big);
      return { question: big + ' − ' + small + ' = ?', answer: big - small };
    }
  },

  '2': function() {
    var type = randItem(['+', '-']);
    if (type === '+') {
      var a = randInt(10, 50);
      var b = randInt(5, 30);
      return { question: a + ' + ' + b + ' = ?', answer: a + b };
    } else {
      var big = randInt(20, 60);
      var small = randInt(5, 20);
      return { question: big + ' − ' + small + ' = ?', answer: big - small };
    }
  },

  '3': function() {
    var type = randItem(['×', '+', '-']);
    if (type === '×') {
      var a = randInt(2, 9);
      var b = randInt(2, 9);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else if (type === '+') {
      var a = randInt(20, 80);
      var b = randInt(10, 50);
      return { question: a + ' + ' + b + ' = ?', answer: a + b };
    } else {
      var big = randInt(40, 99);
      var small = randInt(10, 40);
      return { question: big + ' − ' + small + ' = ?', answer: big - small };
    }
  },

  '4': function() {
    var type = randItem(['×', '÷', '+', '-']);
    if (type === '×') {
      var a = randInt(3, 12);
      var b = randInt(3, 12);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else if (type === '÷') {
      var b = randInt(2, 9);
      var a = b * randInt(2, 12);
      return { question: a + ' ÷ ' + b + ' = ?', answer: a / b };
    } else if (type === '+') {
      var a = randInt(50, 200);
      var b = randInt(20, 100);
      return { question: a + ' + ' + b + ' = ?', answer: a + b };
    } else {
      var big = randInt(100, 300);
      var small = randInt(20, 80);
      return { question: big + ' − ' + small + ' = ?', answer: big - small };
    }
  },

  '5': function() {
    var type = randItem(['×', '÷', 'sq']);
    if (type === '×') {
      var a = randInt(10, 25);
      var b = randInt(2, 9);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else if (type === '÷') {
      var b = randInt(3, 12);
      var a = b * randInt(5, 15);
      return { question: a + ' ÷ ' + b + ' = ?', answer: a / b };
    } else {
      var a = randInt(2, 9);
      return { question: a + '² = ?', answer: a * a };
    }
  },

  '6': function() {
    var type = randItem(['sq', '×', 'pct']);
    if (type === 'sq') {
      var a = randInt(3, 12);
      return { question: a + '² = ?', answer: a * a };
    } else if (type === '×') {
      var a = randInt(11, 30);
      var b = randInt(11, 30);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else {
      var pcts = [10, 20, 25, 50];
      var pct = randItem(pcts);
      var nums = [40, 60, 80, 100, 120, 200, 400];
      var base = randItem(nums);
      return { question: pct + '% of ' + base + ' = ?', answer: (pct / 100) * base };
    }
  },

  '7': function() {
    var type = randItem(['sq', '×', 'neg', 'pct']);
    if (type === 'sq') {
      var a = randInt(5, 15);
      return { question: a + '² = ?', answer: a * a };
    } else if (type === '×') {
      var a = randInt(15, 50);
      var b = randInt(15, 30);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else if (type === 'neg') {
      var a = randInt(1, 20);
      var b = randInt(1, 30);
      var big = Math.max(a, b);
      var small = Math.min(a, b);
      return { question: small + ' − ' + big + ' = ?', answer: small - big };
    } else {
      var pcts = [10, 20, 25, 30, 40, 50, 75];
      var pct = randItem(pcts);
      var nums = [100, 200, 300, 400, 500, 1000];
      var base = randItem(nums);
      return { question: pct + '% of ' + base + ' = ?', answer: (pct / 100) * base };
    }
  },

  '8': function() {
    var type = randItem(['cube', '×', 'sq', 'neg', 'pct']);
    if (type === 'cube') {
      var a = randInt(2, 6);
      return { question: a + '³ = ?', answer: a * a * a };
    } else if (type === '×') {
      var a = randInt(20, 60);
      var b = randInt(20, 50);
      return { question: a + ' × ' + b + ' = ?', answer: a * b };
    } else if (type === 'sq') {
      var a = randInt(8, 20);
      return { question: a + '² = ?', answer: a * a };
    } else if (type === 'neg') {
      var a = randInt(1, 30);
      var b = randInt(a + 1, a + 30);
      return { question: a + ' − ' + b + ' = ?', answer: a - b };
    } else {
      var pcts = [15, 20, 25, 30, 40, 60, 75];
      var pct = randItem(pcts);
      var nums = [200, 400, 500, 800, 1000, 2000];
      var base = randItem(nums);
      return { question: pct + '% of ' + base + ' = ?', answer: (pct / 100) * base };
    }
  }
};

function generateChoices(correct) {
  var choices = [correct];
  var attempts = 0;

  while (choices.length < 4 && attempts < 50) {
    attempts++;
    
    var variance = Math.max(2, Math.floor(Math.abs(correct) * 0.25));
    var offset = randInt(1, variance);
    if (Math.random() < 0.5) offset = -offset;

    var wrong = correct + offset;
    
    if (choices.indexOf(wrong) === -1 && wrong !== correct) {
      if (wrong > 0 || correct < 0) {
        choices.push(wrong);
      }
    }
  }
  
  var fallbackOffset = 1;
  while (choices.length < 4) {
    if (choices.indexOf(correct + fallbackOffset) === -1) {
      choices.push(correct + fallbackOffset);
    }
    fallbackOffset++;
  }
  
  for (var i = choices.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = choices[i];
    choices[i] = choices[j];
    choices[j] = temp;
  }

  return choices;
}



var state = {
  level: null,            
  currentTurn: 0,          
  scores: [0, 0],          
  streaks: [0, 0],         
  ropePosition: 50,        
  round: 1,
  totalRounds: 10,
  answered: false,
  correctAnswer: null,
  currentQuestion: null,
  choices: [],
  gameOver: false
};



var screenIntro = document.getElementById('screen-intro');
var screenGame  = document.getElementById('screen-game');
var screenWin   = document.getElementById('screen-win');

var gradeGrid    = document.getElementById('gradeGrid');
var btnStart     = document.getElementById('btnStart');
var btnHome      = document.getElementById('btnHome');
var btnNext      = document.getElementById('btnNext');
var btnPlayAgain = document.getElementById('btnPlayAgain');
var btnChangeGrade = document.getElementById('btnChangeGrade');

var scoreRed     = document.getElementById('scoreRed');
var scoreBlue    = document.getElementById('scoreBlue');
var roundNum     = document.getElementById('roundNum');
var gradeDisplay = document.getElementById('gradeDisplay');
var turnBanner   = document.getElementById('turnBanner');
var turnText     = document.getElementById('turnText');
var questionDisplay = document.getElementById('questionDisplay');
var choicesGrid  = document.getElementById('choicesGrid');
var feedbackContent = document.getElementById('feedbackContent');
var centerFlag   = document.getElementById('centerFlag');

var streakCountRed  = document.getElementById('streakCountRed');
var streakCountBlue = document.getElementById('streakCountBlue');
var flamesRed       = document.getElementById('flamesRed');
var flamesBlue      = document.getElementById('flamesBlue');

var finalRed  = document.getElementById('finalRed');
var finalBlue = document.getElementById('finalBlue');
var winTitle  = document.getElementById('winTitle');
var winSubtitle = document.getElementById('winSubtitle');

var confettiContainer = document.getElementById('confettiContainer');


var choiceButtons = choicesGrid.querySelectorAll('.choice-btn');



var selectedLevel = null;

gradeGrid.addEventListener('click', function(e) {
  var tile = e.target.closest('.grade-tile');
  if (!tile) return;

  soundClick();

  
  var allTiles = gradeGrid.querySelectorAll('.grade-tile');
  for (var i = 0; i < allTiles.length; i++) {
    allTiles[i].classList.remove('selected');
  }

  tile.classList.add('selected');
  selectedLevel = tile.getAttribute('data-level');
  btnStart.disabled = false;
});



var gradeNames = {
  'k': 'Kindergarten',
  '1': 'Grade 1',
  '2': 'Grade 2',
  '3': 'Grade 3',
  '4': 'Grade 4',
  '5': 'Grade 5',
  '6': 'Grade 6',
  '7': 'Grade 7',
  '8': 'Grade 8'
};



function showScreen(name) {
  screenIntro.classList.remove('active');
  screenGame.classList.remove('active');
  screenWin.classList.remove('active');

  if (name === 'intro') screenIntro.classList.add('active');
  if (name === 'game')  screenGame.classList.add('active');
  if (name === 'win')   screenWin.classList.add('active');
}



btnStart.addEventListener('click', function() {
  if (!selectedLevel) return;
  soundClick();
  startGame(selectedLevel);
});

function startGame(level) {
  
  state.level         = level;
  state.currentTurn   = 0;
  state.scores        = [0, 0];
  state.streaks       = [0, 0];
  state.ropePosition  = 50;
  state.round         = 1;
  state.answered      = false;
  state.gameOver      = false;

  
  gradeDisplay.textContent = gradeNames[level] || ('Grade ' + level);
  roundNum.textContent = '1';
  scoreRed.textContent  = '0';
  scoreBlue.textContent = '0';
  streakCountRed.textContent  = '0';
  streakCountBlue.textContent = '0';
  flamesRed.textContent  = '';
  flamesBlue.textContent = '';

  
  updateRopeVisual(50, false);

  showScreen('game');
  showQuestion();
}



function showQuestion() {
  if (state.round > state.totalRounds) {
    endGame();
    return;
  }

  state.answered = false;
  roundNum.textContent = state.round;

  
  var gen = questionGenerators[state.level] || questionGenerators['k'];
  var qData = gen();
  state.currentQuestion = qData.question;
  state.correctAnswer   = qData.answer;
  state.choices = generateChoices(qData.answer);

  
  questionDisplay.textContent = qData.question;

  
  for (var i = 0; i < choiceButtons.length; i++) {
    choiceButtons[i].textContent = state.choices[i];
    choiceButtons[i].className = 'choice-btn';
    choiceButtons[i].disabled = false;
  }

  
  updateTurnBanner();

  
  feedbackContent.textContent = '';
  feedbackContent.className = 'feedback-content';

  
  btnNext.style.display = 'none';

  
  var questionBox = document.getElementById('questionBox');
  questionBox.style.animation = 'none';
  questionBox.offsetHeight; 
  questionBox.style.animation = '';
}

function updateTurnBanner() {
  var inner = turnBanner.querySelector('.turn-banner-inner');
  if (state.currentTurn === 0) {
    inner.className = 'turn-banner-inner red-banner';
    turnText.textContent = "Team Red's Turn!";
  } else {
    inner.className = 'turn-banner-inner blue-banner';
    turnText.textContent = "Team Blue's Turn!";
  }

  
  inner.style.animation = 'none';
  inner.offsetHeight;
  inner.style.animation = '';
}


choicesGrid.addEventListener('click', function(e) {
  var btn = e.target.closest('.choice-btn');
  if (!btn || state.answered || btn.disabled) return;

  var chosen = parseFloat(btn.textContent);
  handleAnswer(chosen, btn);
});

function handleAnswer(chosen, clickedBtn) {
  state.answered = true;
  
  for (var i = 0; i < choiceButtons.length; i++) {
    choiceButtons[i].disabled = true;
  }

  var isCorrect = (chosen === state.correctAnswer);

  if (isCorrect) {
    
    soundCorrect();
    clickedBtn.classList.add('correct');

    feedbackContent.textContent = randItem([
      '🎉 Correct! Great job!',
      '✅ Awesome! You got it!',
      '🌟 Brilliant!',
      '🔥 Perfect!'
    ]);
    feedbackContent.className = 'feedback-content fb-correct';

    // Update score and streak
    state.scores[state.currentTurn]++;
    state.streaks[state.currentTurn]++;
    state.streaks[1 - state.currentTurn] = 0; // Reset other team streak

    if (state.currentTurn === 0) {
      scoreRed.textContent = state.scores[0];
      state.ropePosition -= 8; // Pull rope left (toward red)
    } else {
      scoreBlue.textContent = state.scores[1];
      state.ropePosition += 8; // Pull rope right (toward blue)
    }

    // Clamp rope position
    state.ropePosition = Math.max(15, Math.min(85, state.ropePosition));

    // Animate rope
    updateRopeVisual(state.ropePosition, true);

    // Animate pullers
    animatePull(state.currentTurn);

  } else {
    // Wrong
    soundWrong();
    clickedBtn.classList.add('wrong');

    // Reveal correct answer
    for (var i = 0; i < choiceButtons.length; i++) {
      if (parseFloat(choiceButtons[i].textContent) === state.correctAnswer) {
        choiceButtons[i].classList.add('reveal');
      }
    }

    feedbackContent.textContent = randItem([
      '❌ Not quite! Try next time!',
      '😅 Oops! The answer was ' + state.correctAnswer,
      '🤔 Almost! The correct answer is ' + state.correctAnswer,
      '💪 Keep going! It was ' + state.correctAnswer
    ]);
    feedbackContent.className = 'feedback-content fb-wrong';

    
    state.streaks[state.currentTurn] = 0;

    
    if (state.currentTurn === 0) {
      state.ropePosition += 4;
    } else {
      state.ropePosition -= 4;
    }

    state.ropePosition = Math.max(15, Math.min(85, state.ropePosition));
    updateRopeVisual(state.ropePosition, true);
  }

  
  updateStreakDisplay();

  
  if (state.ropePosition <= 15 || state.ropePosition >= 85) {
    setTimeout(function() { endGame(); }, 1200);
    return;
  }

  
  setTimeout(function() {
    btnNext.style.display = 'block';
  }, 600);

  
  state.currentTurn = 1 - state.currentTurn;
}

btnNext.addEventListener('click', function() {
  soundClick();
  state.round++;
  showQuestion();
  btnNext.style.display = 'none';
});



function updateRopeVisual(position, animate) {
  
  var containerWidth = document.querySelector('.rope-container').offsetWidth || 200;
  var flagPercent = position + '%';

  centerFlag.style.left = flagPercent;
  centerFlag.style.transform = 'translateX(-50%)';

  
  if (position < 40) {
    centerFlag.querySelector('.flag-cloth').style.filter = 'hue-rotate(0deg)';
  } else if (position > 60) {
    centerFlag.querySelector('.flag-cloth').style.filter = 'hue-rotate(200deg)';
  } else {
    centerFlag.querySelector('.flag-cloth').style.filter = 'none';
  }
}



function animatePull(team) {
  var arena = document.querySelector('.arena');
  arena.classList.remove('pull-red', 'pull-blue');
  void arena.offsetWidth; // reflow
  if (team === 0) {
    arena.classList.add('pull-red');
  } else {
    arena.classList.add('pull-blue');
  }
  setTimeout(function() {
    arena.classList.remove('pull-red', 'pull-blue');
  }, 500);
}


function updateStreakDisplay() {
  streakCountRed.textContent  = state.streaks[0];
  streakCountBlue.textContent = state.streaks[1];

  var redFlames  = '';
  var blueFlames = '';

  for (var i = 0; i < Math.min(state.streaks[0], 5); i++) { redFlames  += '🔥'; }
  for (var i = 0; i < Math.min(state.streaks[1], 5); i++) { blueFlames += '🔥'; }

  flamesRed.textContent  = redFlames;
  flamesBlue.textContent = blueFlames;
}



function endGame() {
  state.gameOver = true;
  soundWin();

  var redScore  = state.scores[0];
  var blueScore = state.scores[1];

  finalRed.textContent  = redScore;
  finalBlue.textContent = blueScore;
  
  var winner;
  if (state.ropePosition < 50) {
    winner = 'red';
  } else if (state.ropePosition > 50) {
    winner = 'blue';
  } else {
    
    if (redScore > blueScore)       winner = 'red';
    else if (blueScore > redScore)  winner = 'blue';
    else                            winner = 'tie';
  }

  if (winner === 'red') {
    winTitle.textContent = '🔴 Team Red Wins!';
    winSubtitle.textContent = randItem([
      'What an incredible performance!',
      'Red team pulled it off!',
      'Champions of the rope!',
      'Math masters win again!'
    ]);
  } else if (winner === 'blue') {
    winTitle.textContent = '🔵 Team Blue Wins!';
    winSubtitle.textContent = randItem([
      'Outstanding brain power!',
      'Blue team dominates!',
      'The math is strong with this one!',
      'Incredible teamwork!'
    ]);
  } else {
    winTitle.textContent = "🤝 It's a Tie!";
    winSubtitle.textContent = 'Both teams are equally amazing!';
  }

  showScreen('win');
  launchConfetti();
}


var confettiColors = ['#FF4B4B', '#3B82F6', '#FBBF24', '#22C55E', '#A855F7', '#F97316', '#EC4899'];

function launchConfetti() {
  confettiContainer.innerHTML = '';

  for (var i = 0; i < 80; i++) {
    (function(i) {
      setTimeout(function() {
        var piece = document.createElement('div');
        piece.className = 'confetti-piece';

        var size = randInt(6, 14);
        piece.style.cssText = [
          'left: ' + randInt(0, 100) + '%',
          'top: -20px',
          'width: ' + size + 'px',
          'height: ' + size + 'px',
          'background: ' + randItem(confettiColors),
          'border-radius: ' + (Math.random() > 0.5 ? '50%' : '2px'),
          'animation-duration: ' + (randInt(18, 35) / 10) + 's',
          'animation-delay: ' + (randInt(0, 10) / 10) + 's'
        ].join(';');

        confettiContainer.appendChild(piece);
      }, i * 25);
    })(i);
  }
}


btnPlayAgain.addEventListener('click', function() {
  soundClick();
  startGame(state.level);
});

btnChangeGrade.addEventListener('click', function() {
  soundClick();
  showScreen('intro');
});

btnHome.addEventListener('click', function() {
  soundClick();
  showScreen('intro');
});


function randItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}


showScreen('intro');
