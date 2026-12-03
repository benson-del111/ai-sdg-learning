(function () {
  "use strict";

  const STORAGE_KEY = "ai_unit1_quiz53_v1";
  // Google Apps Script 웹 앱 배포 후 발급된 URL(.../exec)을 아래에 입력하세요.
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyLmshxP-Sq88Y8b2LB9Psms49NxHyC8nzTjG-AJJmZNKdJe2tvm-aPmYtnkwL0E3E/exec";

  const QUESTIONS = [
    // 1. O, X 표기
    {
      id: "q1",
      section: "ox",
      type: "ox",
      prompt: "1. 인공지능은 인간의 지적 능력을 컴퓨터로 구현하는 과학 기술이다.",
      answer: "O",
      explain: "인공지능(AI)은 인간의 지각·학습·추론 등 지적 능력을 컴퓨터로 구현하는 과학 기술입니다."
    },
    {
      id: "q2",
      section: "ox",
      type: "ox",
      prompt: "2. 컴퓨터가 문제를 자율적으로 해결하기 위해 정답을 찾기 위한 경로를 찾아가는 과정을 탐험이라고 한다.",
      answer: "X",
      explain: "탐험이 아니라 '탐색(Search)'이라고 합니다."
    },
    // 2. 단어 고르기
    {
      id: "q3",
      section: "word",
      type: "word",
      prompt: "3. 인공지능의 원리 중 (학습, 추론)은 자율주행 자동차가 효율적인 운행을 위해서 많은 데이터를 가지고 가장 좋은 경우의 수를 구현하는 알고리즘을 말한다.",
      options: ["학습", "추론"],
      answer: "학습",
      explain: "많은 데이터를 바탕으로 최적의 규칙이나 모델을 찾아내는 원리는 '학습'입니다."
    },
    {
      id: "q4",
      section: "word",
      type: "word",
      prompt: "4. (맹목적, 정보 이용) 탐색은 탐색 공간에 관한 정보를 활용하여 트리의 일부만 효과적으로 탐색함으로써 가까운 근삿값을 빨리 찾을 수 있다.",
      options: ["맹목적", "정보 이용"],
      answer: "정보 이용",
      explain: "휴리스틱 등 탐색 공간의 정보를 활용해 효율적으로 해를 찾는 방법은 '정보 이용 탐색'입니다."
    },
    // 3. 빈칸 채우기
    {
      id: "q5",
      section: "blank",
      type: "blank",
      prompt: "5. 인공지능에서의 (          )은 자율주행 자동차에 탑재된 카메라, 라이다, 레이더를 이용하여 주변의 사물에 대한 다양한 정보를 축적하는 것을 의미한다.",
      answers: ["인식"],
      placeholder: "한 단어로 입력 (예: ○○)",
      explain: "센서(카메라·라이다·레이더 등)로 주변 환경 정보를 받아들이고 파악하는 과정은 '인식'입니다."
    },
    {
      id: "q6",
      section: "blank",
      type: "blank",
      prompt: "6. 인공지능에서 탐색 중 여러 가지 해답이 모여 있는 모든 공간을 (                    )이라고 한다.",
      answers: ["탐색 공간", "탐색공간"],
      placeholder: "용어 입력 (예: ○○ ○○)",
      explain: "가능한 모든 상태와 해답이 모여 있는 전체 영역을 '탐색 공간'이라고 합니다."
    },
    {
      id: "q7",
      section: "blank",
      type: "blank",
      prompt: "7. 탐색 트리를 넓고 얕게 탐색하는 방법은 (                    )이다.",
      answers: ["너비 우선 탐색", "너비우선탐색", "BFS"],
      placeholder: "탐색 방법 이름 입력",
      explain: "루트에서 가까운 노드부터 넓고 얕게 탐색하는 방법은 '너비 우선 탐색(BFS)'입니다."
    },
    {
      id: "q8",
      section: "blank",
      type: "blank",
      prompt: "8. 그래프는 데이터 간의 관계를 점과 선으로 나타내고, (          )는 그래프의 일종으로 계층 구조를 표현할 때 사용한다.",
      answers: ["트리"],
      placeholder: "자료구조 이름 입력",
      explain: "부모-자식 관계의 계층 구조를 표현하는 비순환 그래프는 '트리(Tree)'입니다."
    },
    // 4. 선 긋기
    {
      id: "q9",
      section: "match",
      type: "match",
      prompt: "9. 이미 알고 있는 사실로부터 새로운 사실을 유도하는 방법이다.",
      options: ["㉠ 목표 상태", "㉡ 최상 우선 탐색", "㉢ 교육 인공지능", "㉣ 연역적 추론"],
      answer: "㉣ 연역적 추론",
      explain: "기존의 사실과 규칙으로부터 논리적으로 새로운 결론을 이끌어 내는 방법은 '연역적 추론'입니다."
    },
    {
      id: "q10",
      section: "match",
      type: "match",
      prompt: "10. 평가 함숫값이 가장 큰 노드만을 선택하는 방식을 보완한 방법이다.",
      options: ["㉠ 목표 상태", "㉡ 최상 우선 탐색", "㉢ 교육 인공지능", "㉣ 연역적 추론"],
      answer: "㉡ 최상 우선 탐색",
      explain: "지역 최적해에 빠질 수 있는 언덕 오르기 탐색의 한계를 보완해 유망한 노드를 우선 탐색하는 방법은 '최상 우선 탐색'입니다."
    },
    {
      id: "q11",
      section: "match",
      type: "match",
      prompt: "11. 최종적으로 도달하고자 하는 상태, 즉 문제를 해결하고 난 후의 상태를 말한다.",
      options: ["㉠ 목표 상태", "㉡ 최상 우선 탐색", "㉢ 교육 인공지능", "㉣ 연역적 추론"],
      answer: "㉠ 목표 상태",
      explain: "문제 해결 과정에서 탐색을 통해 최종적으로 도달하려는 상태는 '목표 상태'입니다."
    },
    {
      id: "q12",
      section: "match",
      type: "match",
      prompt: "12. 개인 교수 역할을 하고, 학생의 수준에 맞게 개별화 학습을 진행할 수 있는 인공지능이다.",
      options: ["㉠ 목표 상태", "㉡ 최상 우선 탐색", "㉢ 교육 인공지능", "㉣ 연역적 추론"],
      answer: "㉢ 교육 인공지능",
      explain: "학습자 맞춤형 피드백과 개별화 학습을 지원하는 분야는 '교육 인공지능'입니다."
    },
    // 보너스: 이 사이트(지속 가능 발전 프로젝트) 연계
    {
      id: "q13",
      section: "link",
      type: "choice",
      prompt: "13. [사이트 연계] 「남극 펭귄 종 분류 프로젝트」(SDG 14)처럼 수집된 신체 측정 데이터를 바탕으로 새로운 펭귄의 종을 예측하는 것은 인공지능의 핵심 원리 중 무엇에 해당할까요?",
      options: [
        "인식 (센서로 주변 사물 정보 축적)",
        "학습 (데이터 패턴을 학습해 분류 모델 구현)",
        "맹목적 탐색 (너비 우선 탐색)"
      ],
      answer: 1,
      explain: "k-NN이나 로지스틱 회귀처럼 데이터로부터 분류 규칙을 학습해 예측하는 것은 '학습' 원리에 해당합니다."
    },
    {
      id: "q14",
      section: "link",
      type: "choice",
      prompt: "14. [사이트 연계] 지속 가능 발전 문제 해결 프로젝트에서 '표준화(StandardScaler)를 적용해 펭귄 종 분류 문제를 해결한 최종 상태'는 탐색 개념의 무엇에 비유할 수 있을까요?",
      options: ["목표 상태", "탐색 공간", "계층적 트리"],
      answer: 0,
      explain: "문제를 해결하고 난 후 최종적으로 도달하고자 하는 상태는 '목표 상태'입니다."
    }
  ];

  const COMPETENCIES = [
    {
      group: "컴퓨팅 사고력",
      items: ["추상화 능력", "자동화 능력", "창의·융합 능력"]
    },
    {
      group: "디지털 문화 소양",
      items: ["디지털 의사소통·협업 능력", "디지털 윤리 의식", "디지털 기술 활용 능력"]
    },
    {
      group: "인공지능 소양",
      items: ["인공지능 문제 해결력", "데이터 문해력", "인공지능 윤리 의식"]
    }
  ];

  let state = loadState();

  function defaultState() {
    return {
      studentId: "",
      studentName: "",
      answers: {},
      graded: false,
      competencies: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
  }

  function normalizeText(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, "")
      .toUpperCase();
  }

  function isCorrectQuestion(q) {
    const val = state.answers[q.id];
    if (val === undefined || val === null || val === "") return false;
    if (q.type === "blank") {
      const normUser = normalizeText(val);
      return q.answers.some((ans) => normalizeText(ans) === normUser);
    }
    return val === q.answer;
  }

  function formatCorrectAnswer(q) {
    if (q.type === "blank") return q.answers[0];
    if (q.type === "choice") return q.options[q.answer];
    return q.answer;
  }

  function renderQuestions() {
    const containers = {
      ox: document.getElementById("sec-ox"),
      word: document.getElementById("sec-word"),
      blank: document.getElementById("sec-blank"),
      match: document.getElementById("sec-match"),
      link: document.getElementById("sec-link")
    };

    Object.values(containers).forEach((el) => (el.innerHTML = ""));

    QUESTIONS.forEach((q) => {
      const item = document.createElement("div");
      const graded = state.graded;
      const correct = graded ? isCorrectQuestion(q) : null;

      item.className = "quiz-item";
      if (graded) {
        item.classList.add(correct ? "is-correct" : "is-wrong");
      }

      const head = document.createElement("div");
      head.className = "q-head";
      head.innerHTML = `<p>${q.prompt}</p>`;
      if (graded) {
        const badge = document.createElement("span");
        badge.className = "q-status-badge " + (correct ? "ok" : "no");
        badge.textContent = correct ? "정답 (O)" : "오답 (X)";
        head.appendChild(badge);
      }
      item.appendChild(head);

      // 입력 UI 렌더링
      if (q.type === "ox") {
        const grp = document.createElement("div");
        grp.className = "ox-group";
        ["O", "X"].forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "ox-btn" + (state.answers[q.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            state.answers[q.id] = opt;
            saveState();
            renderQuestions();
          });
          grp.appendChild(btn);
        });
        item.appendChild(grp);
      } else if (q.type === "word") {
        const grp = document.createElement("div");
        grp.className = "word-chip-group";
        q.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "word-chip" + (state.answers[q.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            state.answers[q.id] = opt;
            saveState();
            renderQuestions();
          });
          grp.appendChild(btn);
        });
        item.appendChild(grp);
      } else if (q.type === "blank") {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "blank-input";
        input.placeholder = q.placeholder || "정답 입력";
        input.value = state.answers[q.id] || "";
        input.addEventListener("input", (e) => {
          state.answers[q.id] = e.target.value;
          saveState();
        });
        item.appendChild(input);
      } else if (q.type === "match") {
        const sel = document.createElement("select");
        sel.className = "match-select";
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = "-- 알맞은 항목을 선택하세요 --";
        sel.appendChild(defOpt);
        q.options.forEach((opt) => {
          const o = document.createElement("option");
          o.value = opt;
          o.textContent = opt;
          sel.appendChild(o);
        });
        sel.value = state.answers[q.id] || "";
        sel.addEventListener("change", (e) => {
          state.answers[q.id] = e.target.value;
          saveState();
        });
        item.appendChild(sel);
      } else if (q.type === "choice") {
        const opts = document.createElement("div");
        opts.className = "quiz-options";
        q.options.forEach((optText, idx) => {
          const lbl = document.createElement("label");
          const radio = document.createElement("input");
          radio.type = "radio";
          radio.name = q.id;
          radio.checked = state.answers[q.id] === idx;
          radio.addEventListener("change", () => {
            state.answers[q.id] = idx;
            saveState();
          });
          lbl.appendChild(radio);
          lbl.appendChild(document.createTextNode(optText));
          opts.appendChild(lbl);
        });
        item.appendChild(opts);
      }

      if (graded) {
        const fb = document.createElement("div");
        fb.className = "quiz-feedback " + (correct ? "ok" : "no");
        fb.textContent = (correct ? "정답입니다! " : `정답: ${formatCorrectAnswer(q)} — `) + q.explain;
        item.appendChild(fb);
      }

      containers[q.section].appendChild(item);
    });

    updateScoreBanner();
  }

  function updateScoreBanner() {
    const scoreVal = document.getElementById("score-value");
    const scoreDet = document.getElementById("score-detail");
    const headline = document.getElementById("score-headline");
    const sub = document.getElementById("score-sub");
    const retryWrongBtn = document.getElementById("btn-retry-wrong");

    if (!state.graded) {
      scoreVal.textContent = "-";
      scoreDet.textContent = "채점 전";
      headline.textContent = "학번·이름을 입력하고 문제를 푼 뒤 [제출하기]를 눌러 주세요.";
      sub.textContent = "교과서 53쪽 단원 정리 12문항 + 지속 가능 발전 프로젝트 연계 2문항이 포함되어 있습니다.";
      retryWrongBtn.hidden = true;
      return;
    }

    const total = QUESTIONS.length;
    const correctCount = QUESTIONS.filter(isCorrectQuestion).length;
    const pct = Math.round((correctCount / total) * 100);

    scoreVal.textContent = `${pct}점`;
    scoreDet.textContent = `${correctCount} / ${total} 정답`;
    retryWrongBtn.hidden = correctCount === total;

    if (pct === 100) {
      headline.textContent = "완벽합니다! 모든 문항을 맞혔습니다.";
      sub.textContent = "인공지능의 이해 단원 핵심 개념을 완벽하게 익혔어요.";
    } else if (pct >= 70) {
      headline.textContent = `잘했습니다! ${total}문항 중 ${correctCount}문항을 맞혔습니다.`;
      sub.textContent = "틀린 문항의 해설을 확인하고 [오답만 다시 풀기]로 복습해 보세요.";
    } else {
      headline.textContent = `${total}문항 중 ${correctCount}문항을 맞혔습니다.`;
      sub.textContent = "아래 해설을 읽어본 뒤 다시 도전해 보세요!";
    }
  }

  function renderCompetencies() {
    const grid = document.getElementById("competency-grid");
    grid.innerHTML = "";
    COMPETENCIES.forEach((col) => {
      const box = document.createElement("div");
      box.className = "comp-col";
      box.innerHTML = `<h4>${col.group}</h4>`;
      col.items.forEach((name) => {
        const lbl = document.createElement("label");
        lbl.className = "comp-item";
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!state.competencies[name];
        cb.addEventListener("change", () => {
          state.competencies[name] = cb.checked;
          saveState();
        });
        lbl.appendChild(cb);
        lbl.appendChild(document.createTextNode(name));
        box.appendChild(lbl);
      });
      grid.appendChild(box);
    });
  }

  function formatUserAnswer(q) {
    const val = state.answers[q.id];
    if (val === undefined || val === null || val === "") return "";
    if (q.type === "choice") return q.options[val] || "";
    return String(val);
  }

  function setSubmitStatus(type, msg) {
    const el = document.getElementById("submit-status");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      el.className = "submit-status";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
    el.className = "submit-status " + type;
  }

  async function submitToGoogleDrive() {
    const total = QUESTIONS.length;
    const correctCount = QUESTIONS.filter(isCorrectQuestion).length;
    const score = Math.round((correctCount / total) * 100);
    const checkedCompetencies = Object.keys(state.competencies).filter(
      (k) => state.competencies[k]
    );

    const payload = {
      studentId: state.studentId.trim(),
      studentName: state.studentName.trim(),
      score: score,
      correctCount: correctCount,
      totalCount: total,
      competencies: checkedCompetencies,
      details: QUESTIONS.map((q, idx) => ({
        number: idx + 1,
        prompt: q.prompt,
        userAnswer: formatUserAnswer(q),
        correctAnswer: formatCorrectAnswer(q),
        isCorrect: isCorrectQuestion(q)
      }))
    };

    if (!APPS_SCRIPT_URL) {
      setSubmitStatus(
        "warn",
        "자동 채점이 완료되었습니다. 구글 드라이브 저장을 위해 quiz53.js의 APPS_SCRIPT_URL에 배포한 웹 앱 주소를 입력해 주세요."
      );
      return;
    }

    setSubmitStatus("pending", "구글 드라이브 Antigravity 폴더에 결과 시트를 생성하는 중...");
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (json && json.ok) {
        setSubmitStatus(
          "ok",
          `제출 완료! 구글 드라이브 Antigravity 폴더에 '${json.fileName}' 시트가 생성되었습니다.`
        );
      } else {
        setSubmitStatus(
          "err",
          "구글 드라이브 저장 실패: " + ((json && json.error) || "알 수 없는 오류")
        );
      }
    } catch (err) {
      setSubmitStatus(
        "err",
        "구글 드라이브 전송 중 오류가 발생했습니다. 웹 앱 배포 권한(모든 사용자)을 확인해 주세요."
      );
    }
  }

  function init() {
    const idInput = document.getElementById("student-id");
    const nameInput = document.getElementById("student-name");
    idInput.value = state.studentId || "";
    nameInput.value = state.studentName || "";

    idInput.addEventListener("input", (e) => {
      state.studentId = e.target.value;
      saveState();
    });
    nameInput.addEventListener("input", (e) => {
      state.studentName = e.target.value;
      saveState();
    });

    renderQuestions();
    renderCompetencies();

    document.getElementById("btn-grade").addEventListener("click", () => {
      if (!state.studentId.trim()) {
        alert("학번을 입력해 주세요.");
        idInput.focus();
        return;
      }
      if (!state.studentName.trim()) {
        alert("이름을 입력해 주세요.");
        nameInput.focus();
        return;
      }
      state.graded = true;
      saveState();
      renderQuestions();
      window.scrollTo({ top: 0, behavior: "smooth" });
      submitToGoogleDrive();
    });

    document.getElementById("btn-retry-wrong").addEventListener("click", () => {
      QUESTIONS.forEach((q) => {
        if (!isCorrectQuestion(q)) {
          delete state.answers[q.id];
        }
      });
      state.graded = false;
      saveState();
      renderQuestions();
    });

    document.getElementById("btn-quiz-reset").addEventListener("click", () => {
      if (confirm("퀴즈 답안과 역량 체크를 모두 초기화할까요?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        idInput.value = "";
        nameInput.value = "";
        setSubmitStatus("", "");
        renderQuestions();
        renderCompetencies();
      }
    });

    document.getElementById("btn-quiz-print").addEventListener("click", () => window.print());
  }

  document.addEventListener("DOMContentLoaded", init);
})();
