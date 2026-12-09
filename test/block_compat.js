/* ---------- 궁합 ---------- */
function analyzeCompat(a, b) {
  var A = a.day_master, B = b.day_master;
  var goods = [], cares = [];
  var score = 52;
  var dayTxt = "";
  var EK = ELEM_KOR;
  var hapP = CHUNGAN_HAP.filter(function (p) {
    return (p[0] === A.stem && p[1] === B.stem) || (p[0] === B.stem && p[1] === A.stem);
  })[0];
  var ix = ELEM_CYCLE.indexOf(A.element), iy = ELEM_CYCLE.indexOf(B.element);
  var same = ix === iy;
  var aGenB = (ix + 1) % 5 === iy, aCtrlB = (ix + 2) % 5 === iy;
  var bGenA = (iy + 1) % 5 === ix, bCtrlA = (iy + 2) % 5 === ix;

  if (hapP) {
    score += 16;
    dayTxt = "두 사람의 중심 기운 " + A.stem + "(" + EK[A.element] + ")과 " + B.stem + "(" + EK[B.element] + ")이 서로 끌리는 짝(천간합)입니다. 처음 만나면 설명하기 어려운 익숙함을 느끼는 인연입니다.";
    goods.push("중심 기운이 서로 끌리는 짝(천간합)이라 부족한 부분을 자연스럽게 채워 줍니다.");
  } else if (same) {
    score += 5;
    dayTxt = "두 사람의 중심 기운이 같은 " + EK[A.element] + "입니다. 친구처럼 편하고 취향이 비슷해 말이 잘 통합니다. 다만 서로 물러서지 않으면 주도권 다툼이 생깁니다.";
    goods.push("중심 기운이 같아 취향과 리듬이 비슷해 함께 있으면 편안합니다.");
    cares.push("같은 기운끼리라 고집이 부딪히면 둘 다 못 물러섭니다. 한 번은 먼저 양보하는 규칙을 정해 두세요.");
  } else if (aGenB) {
    score += 11;
    dayTxt = "내 중심 기운인 " + EK[A.element] + "가 상대의 " + EK[B.element] + "를 밀어 줍니다(상생). 내가 먼저 챙기고 밀어주는 관계라 상대는 내게 기댑니다.";
    goods.push("내가 밀어주는 관계라 주는 만큼 관계가 안정되고 상대가 나를 믿습니다.");
    cares.push("내가 계속 주기만 하면 어느 순간 지칩니다. 받는 연습도 필요합니다.");
  } else if (bGenA) {
    score += 11;
    dayTxt = "상대의 " + EK[B.element] + "가 내 " + EK[A.element] + "를 밀어 줍니다(상생). 상대가 나를 채워 주는 관계라 힘들 때 기댈 곳이 됩니다.";
    goods.push("상대가 나를 밀어 주는 관계라 편안하게 기댈 수 있습니다.");
    cares.push("받는 것에 익숙해져 고마움을 잊으면 관계가 상해집니다.");
  } else if (aCtrlB) {
    score -= 6;
    dayTxt = "내 " + EK[A.element] + "가 상대의 " + EK[B.element] + "를 누릅니다(상극). 내가 관계의 속도를 정하기 쉽고, 상대는 눌린다고 느낄 수 있습니다.";
    cares.push("내가 이끄는 쪽이라 무심코 상대를 재촉하거나 평가하게 됩니다. 결정을 넘기는 연습이 필요합니다.");
  } else {
    score -= 9;
    dayTxt = "상대의 " + EK[B.element] + "가 내 " + EK[A.element] + "를 누릅니다(상극). 상대의 속도와 기준에 내가 맞추느라 지칠 수 있는 조합입니다.";
    cares.push("상대의 기준에 맞추다 내가 지치기 쉬운 구조입니다. 불편한 것을 일찍 말해야 오래 갑니다.");
  }

  // 오행 보완도
  var ea = a.elements, eb = b.elements;
  var totA = Object.keys(ea).reduce(function (s, k) { return s + ea[k]; }, 0) || 1;
  var totB = Object.keys(eb).reduce(function (s, k) { return s + eb[k]; }, 0) || 1;
  var diff = ELEM_CYCLE.reduce(function (s, el) {
    return s + Math.abs(ea[el] / totA - eb[el] / totB);
  }, 0);
  var complement = clamp(100 - diff * 50, 10, 100);
  var fill = [];
  ELEM_CYCLE.forEach(function (el) {
    if (ea[el] === 0 && eb[el] >= 2) {
      score += 8;
      fill.push("내 사주에 없는 " + EK[el] + " 기운을 상대가 " + eb[el] + "개 갖고 있어 부족한 부분을 채워 줍니다.");
    } else if (ea[el] === 0 && eb[el] === 1) {
      score += 4;
      fill.push("내 사주에 없는 " + EK[el] + " 기운을 상대가 1개 갖고 있어 조금 보태 줍니다.");
    }
  });
  ELEM_CYCLE.forEach(function (el) {
    if (eb[el] === 0 && ea[el] >= 2) {
      fill.push("반대로 상대에게 없는 " + EK[el] + " 기운을 내가 " + ea[el] + "개 갖고 있어 내가 채워 주는 쪽입니다.");
    }
  });
  var heavyA = ELEM_CYCLE.filter(function (el) { return ea[el] >= 3; });
  var heavyB = ELEM_CYCLE.filter(function (el) { return eb[el] >= 3; });
  heavyA.forEach(function (el) {
    if (heavyB.indexOf(el) >= 0) {
      score -= 4;
      cares.push("두 사람 모두 " + EK[el] + " 기운이 3개 이상으로 넘칩니다. 같은 기질이 부딪히면 물러설 사람이 없어 크게 다툴 수 있습니다.");
    }
  });

  // 지지 관계
  var rel = crossRelations(a.pillars, b.pillars);
  var hapN = Math.min(rel.hap.length, 3);
  var chungN = Math.min(rel.chung.length, 3);
  var hyeongN = Math.min(rel.hyeong.length, 2);
  var samN = rel.sam.length;
  score += hapN * 6 - chungN * 6 - hyeongN * 3 + samN * 9;
  rel.hap.slice(0, 3).forEach(function (x) {
    goods.push("생활 리듬이 잘 맞물립니다(" + x + " 육합).");
  });
  rel.sam.forEach(function (x) {
    goods.push("두 사람이 만나면 기운이 크게 살아나는 조합입니다(" + x + ").");
  });
  rel.chung.slice(0, 3).forEach(function (x) {
    cares.push("생활 습관과 생각의 방향이 반대라 자주 부딪힐 수 있습니다(" + x + " 충).");
  });
  rel.hyeong.slice(0, 2).forEach(function (x) {
    cares.push("말투나 잔소리로 서로를 피곤하게 만드는 구간이 있습니다(" + x + " 형).");
  });

  score = clamp(score, 15, 97);
  var grade, summary;
  if (score >= 85) { grade = "아주 잘 맞는 인연"; summary = "타고난 결이 비슷하고 생활 리듬도 맞물려, 함께 있으면 일이 술술 풀리는 조합입니다."; }
  else if (score >= 70) { grade = "잘 맞는 인연"; summary = "서로 채워 주는 부분이 많습니다. 다름을 인정하면 오래 가는 사이입니다."; }
  else if (score >= 55) { grade = "노력하면 좋은 인연"; summary = "기본은 맞지만 생활 리듬에서 부딪히는 지점이 있습니다. 규칙을 정하면 편안해집니다."; }
  else if (score >= 40) { grade = "다름이 큰 인연"; summary = "끌림은 있으나 생각의 방향이 달라, 서로의 방식을 배우는 데 시간이 필요합니다."; }
  else { grade = "부딪힘이 큰 인연"; summary = "기운이 정면으로 부딪히는 조합입니다. 감정보다 경계와 약속을 분명히 해야 오래 갑니다."; }

  if (!goods.length) goods.push("특별히 잘 맞는 점은 없지만 담백하게 오래 가는 조합입니다. 함께 하는 시간의 양이 곧 정이 됩니다.");
  if (!cares.length) cares.push("큰 충돌은 없습니다. 다만 익숙함에 기대어 표현을 아끼면 서운함이 쌓입니다.");

  var flavorTg = tenGod(A.element, A.yang, B.element, B.yang);

  return {
    score: score,
    grade: grade,
    summary: summary,
    dayTxt: dayTxt,
    complement: complement,
    fill: fill,
    rel: rel,
    goods: goods,
    cares: cares,
    flavor: TG_FLAVOR[flavorTg],
    flavorTg: flavorTg,
    a: a, b: b
  };
}

