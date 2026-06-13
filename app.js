// Quotes Database
const familyQuotes = [
  "가장 가까운 사람일수록 존댓말을 하듯 존중하고, 상냥한 어조로 말하는 것이 중요합니다.",
  "행복한 가정은 미리 만들어진 것이 아니라, 우리의 대화와 작은 배려로 매일 지어가는 것입니다.",
  "가장 훌륭한 부모는 아이의 말에 고개를 끄덕이며 진심으로 귀 기울여주는 부모입니다.",
  "가족의 감사 표현은 거창한 선물보다 마음을 따뜻하게 물들이는 최고의 보약입니다.",
  "비난과 짜증은 가족의 문을 닫게 하고, 배려와 미소는 굳게 닫힌 마음의 빗장을 풉니다.",
  "가족이 함께 걷는 10분은 텔레비전을 보는 2시간보다 훨씬 풍성한 대화를 만들어 냅니다."
];

// Detail Tips Database
const tipsDetails = {
  tip1: {
    title: "'나-화법(I-Message)' 사용하기",
    icon: "💬",
    body: `대화할 때 상대방을 비난하거나 탓하는 느낌을 주지 않는 가장 좋은 방법은 **'나(I)'**를 주어로 삼는 것입니다.<br><br>
           <ul>
             <li><strong>잘못된 대화법 (You-Message):</strong> "너는 왜 맨날 집에 오면 폰만 보냐? 진짜 답답하다." (상대는 방어 태세를 취하거나 화를 내기 쉽습니다)</li>
             <li><strong>올바른 대화법 (I-Message):</strong> "네가 집에 와서 폰만 보고 있으니까, 아빠는 너와 대화하고 싶은데 기회가 없는 것 같아 조금 서운하고 속상하네." (상대방은 비난받는 대신 당신의 감정을 들을 수 있습니다)</li>
           </ul>
           <br>말하기 전에 먼저 숨을 고르고, **[상대의 행동] -> [나에게 미친 영향] -> [나의 감정]**의 순서로 솔직하게 말하는 훈련을 해보세요.`
  },
  tip2: {
    title: "하루 10분 '적극적 경청'",
    icon: "✨",
    body: `적극적 경청이란 상대방의 말을 분석하거나 평가하지 않고, 있는 그대로 수용하는 경청 태도입니다.<br><br>
           <strong>실천 팁:</strong>
           <ol>
             <li><strong>눈맞춤과 고개 끄덕임:</strong> 딴짓을 멈추고 온전히 눈을 맞추며 가볍게 끄덕여 줍니다.</li>
             <li><strong>반응어(추임새) 사용:</strong> "아, 그렇구나", "진짜 속상했겠다" 같은 반응을 보입니다.</li>
             <li><strong>재진술:</strong> 상대방 말의 핵심 감정을 요약해 다시 말해줍니다. "그러니까 동료와 오해가 생겨서 네 마음에 상처가 컸다는 거지?"</li>
           </ol>
           <br>해결책이나 정답을 섣불리 내려 하지 마세요. 가족이 바라는 것은 내 마음을 공감해 주는 것 하나뿐인 경우가 많습니다.`
  },
  tip3: {
    title: "가족만의 특별한 이벤트 만들기",
    icon: "🗓️",
    body: `가족 간의 강력한 유대감은 소소하더라도 고정적인 활동의 반복(Ritual)에서 나옵니다. 미리 약속된 일정은 서로의 스케줄 속에서도 가족 시간을 최우선으로 지킬 수 있게 해줍니다.<br><br>
           <strong>추천 이벤트 아이디어:</strong>
           <ul>
             <li><strong>금요 시네마 나이트:</strong> 매주 금요일 밤 맛있는 간식을 먹으며 다 같이 영화 1편 감상하기.</li>
             <li><strong>일요 모닝 산책:</strong> 일요일 아침 가볍게 공원을 걸으며 한 주간의 생활 이야기 나누기.</li>
             <li><strong>월간 아웃도어 데이:</strong> 매월 셋째 주 토요일은 교외로 소풍이나 캠핑을 떠나기.</li>
           </ul>
           <br>중요한 것은 거창함이 아니라 정기적이고 일관되게 함께 시간을 보내는 약속 자체입니다.`
  },
  tip4: {
    title: "역할에 대한 예의와 감사",
    icon: "🤝",
    body: `우리는 가깝다는 이유로 엄마가 차려준 식사, 아빠가 벌어오는 소득, 혹은 아이가 열심히 공부하는 것을 당연한 의무로 치부하기 쉽습니다.<br><br>
           가족 내의 각자 역할에 '당연한 것'은 없습니다.
           <ul>
             <li>식사가 끝난 뒤: "오늘 찌개 정말 시원하고 맛있었어. 고마워요 엄마!"</li>
             <li>가족이 피곤해 보일 때: "오늘도 밖에서 일하느라 정말 고생 많으셨어요. 덕분에 편안히 쉬네요."</li>
             <li>아이가 과제를 마쳤을 때: "끝까지 집중해서 하느라 기특하네. 수고했어!"</li>
           </ul>
           <br>당연함을 감사함으로 바꿀 때, 서로를 향한 존중과 감사의 에너지가 온 집안에 퍼집니다.`
  },
  tip5: {
    title: "감정이 고조될 땐 '타임아웃'",
    icon: "🧘",
    body: `부부나 부모 자식 간 대화가 격해지면 아드레날린 수치가 급상승하며 뇌의 이성적인 판단 기능이 마비됩니다. 이 시점에서 대화를 억지로 이어가면 평생 후회할 상처 주는 말을 남기게 됩니다.<br><br>
           <strong>타임아웃 규칙:</strong>
           <ol>
             <li><strong>신호 보내기:</strong> "더 대화하면 서로 감정이 상할 것 같아. 잠시 쉬었다가 이야기하자." 라고 명시합니다.</li>
             <li><strong>물리적 분리:</strong> 각자 다른 방이나 베란다로 가서 10~15분간 혼자 있는 시간을 갖습니다.</li>
             <li><strong>마음 다스리기:</strong> 심호흡을 하거나 찬물을 한 잔 마시며 상대를 탓하는 생각을 가라앉힙니다.</li>
             <li><strong>재시도:</strong> 차분해진 톤으로 대화를 다시 가볍게 시작합니다.</li>
           </ol>`
  },
  tip6: {
    title: "뒤끝 없는 화해를 위한 법칙",
    icon: "❤️",
    body: `갈등을 봉합하는 화해 단계에서도 지켜야 할 철저한 룰이 있습니다.<br><br>
           <ul>
             <li><strong>현재 이슈에만 집중하기:</strong> "너 옛날에도 그랬잖아"처럼 과거의 이야기를 다시 끌어오지 마세요. 이는 갈등의 불씨를 더욱 키울 뿐입니다.</li>
             <li><strong>상대의 사과 받아들이기:</strong> 상대방이 용기 내어 사과했을 때 퉁명스럽게 받아치거나 잔소리를 덧붙이지 말고, 기꺼이 받아들여 줍니다.</li>
             <li><strong>구체적인 사과:</strong> "내가 아까 목소리를 높여서 미안해. 마음이 급해서 그랬어." 처럼 무엇을 미안해하는지 명확히 짚어 사과해야 마음이 온전히 풀립니다.</li>
           </ul>`
  }
};

// Roulette Activities List
const rouletteActivities = [
  { title: "보드게임 배틀", desc: "집에 있는 보드게임이나 카드게임으로 화목한 승부를 겨뤄보세요." },
  { title: "동네 한바퀴 산책", desc: "가족들과 함께 가볍게 손을 잡고 동네 공원을 20분간 산책해 보세요." },
  { title: "롤링페이퍼 편지", desc: "가족 구성원 모두에게 짤막하게 고마운 감정을 적어 건네보세요." },
  { title: "함께 특별 요리", desc: "오늘 저녁은 다 같이 역할을 나누어 피자나 파스타 같은 맛있는 특별 요리를 해보세요." },
  { title: "가족 인생네컷", desc: "다 같이 재미있는 선글라스나 소품을 착용하고 가족사진을 남겨보세요." },
  { title: "칭찬 릴레이", desc: "저녁 식탁에서 돌아가며 오른쪽 사람의 장점을 1분씩 쉬지 않고 말해봅시다." },
  { title: "가족 간담회", desc: "따뜻한 차를 마시며 우리 집의 행복을 위한 건의사항을 부드럽게 나눠보세요." },
  { title: "추억 앨범 정독", desc: "먼지 쌓인 옛날 앨범이나 휴대폰 사진첩을 열어 아기 때 기억을 나누어 보세요." }
];

// Local Storage Keys
const MISSIONS_KEY = "harmony_missions";
const GRATITUDE_KEY = "harmony_gratitudes";

// Initialize application state
document.addEventListener("DOMContentLoaded", () => {
  setupHeaderScroll();
  setupQuote();
  setupQuiz();
  setupMissions();
  setupGratitudeBoard();
  setupTipsExplorer();
  setupActivityWheel();
  setupModal();
  updateHeroStats();
});

// 1. Header scroll effect
function setupHeaderScroll() {
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
  
  // Mobile Nav Toggle (Simplified for single-page)
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  
  mobileToggle.addEventListener("click", () => {
    if (navLinks.style.display === "flex") {
      navLinks.style.display = "";
    } else {
      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "70px";
      navLinks.style.left = "0";
      navLinks.style.width = "100%";
      navLinks.style.backgroundColor = "rgba(250, 248, 245, 0.95)";
      navLinks.style.padding = "20px";
      navLinks.style.borderBottom = "1px solid var(--color-border)";
    }
  });

  // Close nav on link click in mobile view
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        navLinks.style.display = "";
      }
    });
  });
}

// 2. Set daily quote
function setupQuote() {
  const quoteEl = document.getElementById("daily-quote");
  if (!quoteEl) return;
  // Choose quote based on current date to keep it consistent throughout the day
  const day = new Date().getDate();
  const index = day % familyQuotes.length;
  quoteEl.textContent = `"${familyQuotes[index]}"`;
}

// 3. Quiz / Harmony Test Logic
function setupQuiz() {
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");
  const restartBtn = document.getElementById("quiz-restart-btn");
  const progressFill = document.getElementById("quiz-progress");
  const progressText = document.getElementById("quiz-progress-text");
  const wrapper = document.getElementById("quiz-questions-wrapper");
  const resultScreen = document.getElementById("quiz-result");
  const cards = Array.from(document.querySelectorAll(".question-card"));
  
  let currentIdx = 0;
  const userAnswers = new Array(cards.length).fill(null);
  
  // Click option
  cards.forEach((card, cardIdx) => {
    const options = card.querySelectorAll(".quiz-option");
    options.forEach(option => {
      option.addEventListener("click", () => {
        // Remove active selection from other options in this card
        options.forEach(opt => opt.classList.remove("selected"));
        option.classList.add("selected");
        
        // Save score
        userAnswers[cardIdx] = parseInt(option.getAttribute("data-score"), 10);
        
        // Enable next button
        nextBtn.removeAttribute("disabled");
      });
    });
  });
  
  // Update Quiz UI
  function updateQuizUI() {
    cards.forEach((card, idx) => {
      card.classList.toggle("active", idx === currentIdx);
    });
    
    // Progress
    const percent = ((currentIdx + 1) / cards.length) * 100;
    progressFill.style.width = `${percent}%`;
    progressText.textContent = `${currentIdx + 1} / ${cards.length}`;
    
    // Prev button state
    if (currentIdx === 0) {
      prevBtn.setAttribute("disabled", "true");
    } else {
      prevBtn.removeAttribute("disabled");
    }
    
    // Next/Submit button text & state
    if (userAnswers[currentIdx] === null) {
      nextBtn.setAttribute("disabled", "true");
    } else {
      nextBtn.removeAttribute("disabled");
    }
    
    if (currentIdx === cards.length - 1) {
      nextBtn.textContent = "결과 확인하기";
    } else {
      nextBtn.textContent = "다음 단계";
    }
  }
  
  // Prev handler
  prevBtn.addEventListener("click", () => {
    if (currentIdx > 0) {
      currentIdx--;
      updateQuizUI();
    }
  });
  
  // Next handler
  nextBtn.addEventListener("click", () => {
    if (currentIdx < cards.length - 1) {
      currentIdx++;
      updateQuizUI();
    } else {
      // Show result
      showQuizResult();
    }
  });
  
  // Show result calculations
  function showQuizResult() {
    wrapper.style.display = "none";
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
    document.querySelector(".progress-container").style.display = "none";
    
    // Calculate total score out of 100
    // Max raw score = 5 questions * 4 points = 20 points
    // Score % = (raw_score / 20) * 100
    const totalRaw = userAnswers.reduce((sum, val) => sum + (val || 0), 0);
    const finalScore = Math.round((totalRaw / 20) * 100);
    
    const scoreValEl = document.getElementById("result-score-val");
    const titleTxtEl = document.getElementById("result-title-txt");
    const descTxtEl = document.getElementById("result-desc-txt");
    
    scoreValEl.textContent = `${finalScore}점`;
    
    if (finalScore >= 85) {
      titleTxtEl.textContent = "💖 화목함의 교과서, 행복 백점 가정!";
      descTxtEl.textContent = "우리 가족은 훌륭한 대화 습관과 튼튼한 정서적 지지망을 가지고 있습니다. 서로에 대한 존중이 가득 차 있는 상태입니다. 지금처럼 일일 미션과 감사 보드를 통해 서로 소통하며 이 따뜻한 행복을 계속 지켜 나가세요!";
    } else if (finalScore >= 60) {
      titleTxtEl.textContent = "🌱 서로를 생각하는 따뜻하고 든든한 가정";
      descTxtEl.textContent = "충분히 건강하고 다정한 관계를 이루고 있습니다. 다만 바쁜 일상 때문에 가끔 깊이 있는 대화나 적극적인 애정 표현이 어색하거나 미루어질 수 있습니다. 감사 표현과 정기적인 가족 타임을 늘려 화목도를 100점까지 끌어올려 보세요!";
    } else {
      titleTxtEl.textContent = "❄️ 소통의 단비가 필요한 소중한 가정";
      descTxtEl.textContent = "현재 가족 구성원 간의 소통 단절이나 보이지 않는 감정의 거리가 있을 수 있습니다. 사소한 일로 다툼이 일어나거나 마음에 있는 고마움을 전달하지 못하고 있네요. '나-화법'을 사용하고 아주 작은 미션부터 하나씩 실천하며 온기를 더해보세요.";
    }
    
    resultScreen.classList.add("active");
    
    // Trigger celebratory confetti if score is high!
    if (finalScore >= 85) {
      triggerConfetti(resultScreen);
    }
  }
  
  // Restart Quiz
  restartBtn.addEventListener("click", () => {
    currentIdx = 0;
    userAnswers.fill(null);
    
    // Clear styles
    cards.forEach(card => {
      card.querySelectorAll(".quiz-option").forEach(opt => opt.classList.remove("selected"));
    });
    
    wrapper.style.display = "";
    prevBtn.style.display = "";
    nextBtn.style.display = "";
    document.querySelector(".progress-container").style.display = "";
    resultScreen.classList.remove("active");
    
    updateQuizUI();
  });
}

// 4. Daily Missions Tracker
function setupMissions() {
  const container = document.getElementById("missions-container");
  const ratioEl = document.getElementById("mission-ratio");
  if (!container || !ratioEl) return;
  
  // Load saved states
  let completedMissions = JSON.parse(localStorage.getItem(MISSIONS_KEY)) || [];
  
  const cards = container.querySelectorAll(".mission-card");
  
  cards.forEach(card => {
    const id = card.getAttribute("data-id");
    const statusBtn = card.querySelector(".mission-status");
    
    // Set initial state
    if (completedMissions.includes(id)) {
      card.classList.add("completed");
      statusBtn.textContent = "✅";
    }
    
    // Add click handler
    const toggleMission = () => {
      const isCompleted = card.classList.toggle("completed");
      
      if (isCompleted) {
        statusBtn.textContent = "✅";
        if (!completedMissions.includes(id)) {
          completedMissions.push(id);
        }
        // Small puff effect
        triggerConfetti(card, 10);
      } else {
        statusBtn.textContent = "⬜";
        completedMissions = completedMissions.filter(item => item !== id);
      }
      
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(completedMissions));
      updateProgress();
      updateHeroStats();
    };
    
    statusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMission();
    });
    
    card.addEventListener("click", toggleMission);
  });
  
  function updateProgress() {
    const total = cards.length;
    const completed = completedMissions.length;
    ratioEl.textContent = `${completed} / ${total} 완료`;
    
    const bannerTitle = document.getElementById("mission-progress-title");
    const bannerSubtitle = document.getElementById("mission-progress-subtitle");
    
    if (completed === total) {
      bannerTitle.textContent = "🎉 모든 미션을 달성했습니다!";
      bannerSubtitle.textContent = "화목한 우리 가족, 실천력이 대단합니다!";
    } else if (completed >= total / 2) {
      bannerTitle.textContent = "👍 절반 이상 완료! 정말 훌륭해요";
      bannerSubtitle.textContent = "가족의 웃음소리가 더 가까워지고 있습니다.";
    } else if (completed > 0) {
      bannerTitle.textContent = "🌱 작은 실천이 시작되었습니다";
      bannerSubtitle.textContent = "나머지 미션도 도장 깨기 하듯 도전해보세요.";
    } else {
      bannerTitle.textContent = "우리 가족의 실천력";
      bannerSubtitle.textContent = "미션을 달성하여 화목도를 높여보세요!";
    }
  }
  
  updateProgress();
}

// 5. Gratitude Board Logic
function setupGratitudeBoard() {
  const form = document.getElementById("gratitude-form-el");
  const board = document.getElementById("board-wrapper");
  const colorPicker = document.getElementById("color-picker");
  
  if (!form || !board || !colorPicker) return;
  
  let selectedColor = "#FFF3CD"; // Default yellow
  
  // Color Picker Logic
  colorPicker.addEventListener("click", (e) => {
    if (e.target.classList.contains("color-option")) {
      colorPicker.querySelectorAll(".color-option").forEach(opt => opt.classList.remove("selected"));
      e.target.classList.add("selected");
      selectedColor = e.target.getAttribute("data-color");
    }
  });
  
  // Load saved notes
  let notes = JSON.parse(localStorage.getItem(GRATITUDE_KEY)) || [
    { id: "n_init1", author: "엄마", text: "늘 든든하게 우리 집 기둥이 되어 주는 남편 고마워요.", color: "#FFF3CD" },
    { id: "n_init2", author: "둘째", text: "시험 기간이라고 도서관까지 데려다준 형아 사랑해~", color: "#F8D7DA" },
    { id: "n_init3", author: "아빠", text: "우리 이쁜 딸들, 건강하고 올바르게 자라주어 고맙다.", color: "#D1E7DD" }
  ];
  
  function renderNotes() {
    board.innerHTML = "";
    if (notes.length === 0) {
      board.innerHTML = `<div style="grid-column: 1/-1; display:flex; flex-direction:column; align-items:center; justify-content:center; color: var(--color-text-muted); height: 100%; text-align: center; padding: 40px 20px;">
        <span style="font-size: 2.5rem; margin-bottom:12px;">📝</span>
        <p>아직 작성된 감사 한마디가 없습니다.<br>첫 카드를 보드에 붙여보세요!</p>
      </div>`;
      return;
    }
    
    notes.forEach((note, idx) => {
      const noteEl = document.createElement("div");
      noteEl.className = "sticky-note";
      noteEl.style.backgroundColor = note.color;
      
      // Slight random rotation for post-it feel
      const rot = (idx % 3 === 0) ? -2.5 : (idx % 3 === 1) ? 2 : -1.5;
      noteEl.style.setProperty("--rotation", `${rot}deg`);
      
      noteEl.innerHTML = `
        <div class="sticky-text">${escapeHTML(note.text)}</div>
        <div class="sticky-footer">
          <span class="sticky-author">From. ${escapeHTML(note.author)}</span>
          <button class="sticky-delete" data-id="${note.id}" aria-label="카드 삭제">&times;</button>
        </div>
      `;
      
      // Delete event
      noteEl.querySelector(".sticky-delete").addEventListener("click", (e) => {
        e.stopPropagation();
        deleteNote(note.id);
      });
      
      board.appendChild(noteEl);
    });
  }
  
  function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem(GRATITUDE_KEY, JSON.stringify(notes));
    renderNotes();
    updateHeroStats();
  }
  
  // Submit Form
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const authorVal = document.getElementById("board-author").value.trim();
    const contentVal = document.getElementById("board-content").value.trim();
    
    if (!authorVal || !contentVal) return;
    
    const newNote = {
      id: "note_" + Date.now() + Math.random().toString(36).substr(2, 4),
      author: authorVal,
      text: contentVal,
      color: selectedColor
    };
    
    notes.unshift(newNote); // Put it at the beginning
    localStorage.setItem(GRATITUDE_KEY, JSON.stringify(notes));
    
    // Clear inputs
    document.getElementById("board-author").value = "";
    document.getElementById("board-content").value = "";
    
    renderNotes();
    updateHeroStats();
    
    // Confetti effect at the board
    triggerConfetti(board, 20);
  });
  
  renderNotes();
}

// 6. Tips Explorer Logic
function setupTipsExplorer() {
  const tabs = document.querySelectorAll(".category-tab");
  const cards = document.querySelectorAll(".tip-card");
  
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Set active tab
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const cat = tab.getAttribute("data-category");
      
      // Filter cards
      cards.forEach(card => {
        const cardCat = card.getAttribute("data-cat");
        if (cat === "all" || cardCat === cat) {
          card.classList.add("active");
        } else {
          card.classList.remove("active");
        }
      });
    });
  });
}

// 7. Activity Generator / Wheel Spinner
function setupActivityWheel() {
  const wheel = document.getElementById("wheel");
  const btn = document.getElementById("btn-spin");
  const title = document.getElementById("generator-title");
  const desc = document.getElementById("generator-desc");
  
  if (!wheel || !btn) return;
  
  const segmentsCount = rouletteActivities.length;
  const degreesPerSeg = 360 / segmentsCount;
  
  // Create beautiful wheel segment backgrounds and text
  rouletteActivities.forEach((act, idx) => {
    const seg = document.createElement("div");
    seg.className = "wheel-segment";
    
    // Calculate rotation degree
    const rotateDeg = idx * degreesPerSeg;
    seg.style.transform = `rotate(${rotateDeg}deg)`;
    
    // Assign alternative warm colors
    const colors = ["#F3C5C5", "#FFF3CD", "#D1E7DD", "#CFE2FF", "#E2D9F3", "#FFE5CA", "#C9EEFF", "#E3F2C1"];
    const col = colors[idx % colors.length];
    
    // Create wedge color using conic-gradient borders or clip-path.
    // To make it look extremely clean and easy, we use text styling and let the segment handle it.
    // For premium aesthetics, we rotate a border layout.
    seg.innerHTML = `
      <span class="wheel-segment-span" style="background: ${col}; padding: 6px 12px; border-radius: var(--radius-full); box-shadow: var(--shadow-sm); border: 1px solid rgba(0,0,0,0.05); font-size: 0.8rem;">
        ${act.title}
      </span>
    `;
    
    wheel.appendChild(seg);
  });
  
  let currAngle = 0;
  let isSpinning = false;
  
  btn.addEventListener("click", () => {
    if (isSpinning) return;
    
    isSpinning = true;
    btn.setAttribute("disabled", "true");
    btn.textContent = "추천하는 중...";
    
    title.classList.remove("show");
    desc.classList.remove("show");
    
    // Perform spinning logic
    // We want to spin at least 5 times (1800deg) and then land randomly
    const randomSegIndex = Math.floor(Math.random() * segmentsCount);
    // Align index with the top of the wheel (needs calculations: the pointer is at 90deg or 270deg)
    // 0 index is at top (offset by 0 or 360). Let's adjust so it lands perfectly aligned.
    const targetDeg = (segmentsCount - randomSegIndex) * degreesPerSeg;
    const addedSpin = 360 * 5; // 5 full spins
    
    currAngle = currAngle + addedSpin + targetDeg - (currAngle % 360);
    wheel.style.transform = `rotate(${currAngle}deg)`;
    
    setTimeout(() => {
      // Spinning finished
      isSpinning = false;
      btn.removeAttribute("disabled");
      btn.textContent = "다시 돌리기";
      
      const result = rouletteActivities[randomSegIndex];
      title.textContent = `🎉 [${result.title}] 추천!`;
      desc.textContent = result.desc;
      
      title.classList.add("show");
      desc.classList.add("show");
      
      // Happy confetti particles
      triggerConfetti(wheel.parentNode, 35);
    }, 4100); // Wait until transform transition finishes (4s + buffer)
  });
}

// 8. Details Modal Logic
function setupModal() {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const iconEl = document.getElementById("modal-icon-el");
  const titleEl = document.getElementById("modal-title-el");
  const bodyEl = document.getElementById("modal-body-el");
  
  if (!modal || !closeBtn) return;
  
  // Attach click to "자세히 보기" buttons
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("tip-detail-btn")) {
      const tipId = e.target.getAttribute("data-tip-id");
      const tipData = tipsDetails[tipId];
      
      if (tipData) {
        iconEl.textContent = tipData.icon;
        titleEl.textContent = tipData.title;
        bodyEl.innerHTML = tipData.body;
        
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll
      }
    }
  });
  
  // Close triggers
  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };
  
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Helper: Update Hero Statistics Count
function updateHeroStats() {
  const statMissions = document.getElementById("stat-missions-count");
  const statCards = document.getElementById("stat-cards-count");
  
  if (statMissions) {
    const completedMissions = JSON.parse(localStorage.getItem(MISSIONS_KEY)) || [];
    statMissions.textContent = completedMissions.length;
  }
  
  if (statCards) {
    const notes = JSON.parse(localStorage.getItem(GRATITUDE_KEY)) || [];
    statCards.textContent = notes.length;
  }
}

// Helper: escape HTML tags
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// Helper: Confetti Particle system
function triggerConfetti(parentElement, count = 40) {
  const colors = ["#E8A0A0", "#FFF3CD", "#D1E7DD", "#CFE2FF", "#E2D9F3"];
  const rect = parentElement.getBoundingClientRect();
  
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "confetti";
    
    // Choose random color
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Position at the center of parent
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${Math.random() * 50}%`;
    
    // Randomized animation details
    p.style.transform = `scale(${Math.random() * 0.8 + 0.4})`;
    p.style.animationDuration = `${Math.random() * 1.5 + 1}s`;
    p.style.animationDelay = `${Math.random() * 0.2}s`;
    
    parentElement.appendChild(p);
    
    // Cleanup after animation completes
    setTimeout(() => {
      p.remove();
    }, 2500);
  }
}
