/* ---------- 2026 병오년 ---------- */
function buildNewYear(c) {
  var dm = c.day_master;
  var ys = mod(2026 - 4, 10), yb = mod(2026 - 4, 12);
  var stemTg = tenGod(dm.element, dm.yang, STEM_ELEM[ys], STEM_YANG[ys]);
  var branchTg = tenGod(dm.element, dm.yang, BRANCH_ELEM[yb], branchYang(yb));
  var chungB = c.pillars.filter(function (p) { return hasPair(CHUNG, p.branch, "午"); });
  var hapB = c.pillars.filter(function (p) { return hasPair(YUKHAP, p.branch, "午"); });
  var samNatal = c.pillars.filter(function (p) {
    return p.branch !== "午" && ["寅","戌"].indexOf(p.branch) >= 0;
  });

  var a = [];
  a.push("2026년은 <b>병오년</b>입니다. 하늘 쪽 병(丙)도 불, 땅 쪽 오(午)도 불이라 <b>불 기운이 가장 센 해</b>입니다. 세상 전체로는 속도와 표현, 열기가 앞서는 한 해입니다. 미뤄 둔 일을 밀어붙이기 좋고, 반대로 감정 소모도 큰 해입니다.");
  a.push("내 사주에는 " + tgEasy(stemTg) + "과 " + tgEasy(branchTg) + "이 들어옵니다. " + YEAR_TG[stemTg]);
  if (chungB.length) {
    a.push("특히 그해 기운 오(午)가 " + chungB.map(function (p) { return p.label + "지 " + p.branch; }).join(", ")
      + "와 정면으로 부딪힙니다. 이사나 이직처럼 사는 자리가 바뀌는 일, 몸의 리듬이 흔들리는 일이 생기기 쉽습니다. 이 부딪힘은 나쁜 일만은 아니어서, 묵은 것을 정리하고 새 자리로 옮기는 신호이기도 합니다.");
  }
  if (hapB.length) {
    a.push("동시에 " + hapB.map(function (p) { return p.label + "지 " + p.branch; }).join(", ") + "와 오(午)가 잘 맞물려(육합) 사람을 통해 풀리는 일도 생깁니다.");
  }
  if (samNatal.length) {
    a.push("내 사주의 " + samNatal.map(function (p) { return p.branch; }).join("·") + "까지 더해지면 불 기운이 크게 살아납니다. 열정이 앞서는 만큼 잠과 휴식을 일정처럼 잡아 두세요.");
  }

  var moneyHit = isMoneyTg(stemTg) || isMoneyTg(branchTg);
  var careerHit = isCareerTg(stemTg) || isCareerTg(branchTg);
  var loveHit = c.gender === "male" ? moneyHit : careerHit;
  var b = [];
  b.push("<b>돈</b> — " + (moneyHit
    ? "돈의 기운이 함께 들어와 실제로 돈이 도는 해입니다. 들어온 돈을 자산으로 바꾸는 데 집중하면 앞으로 10년 자산의 바탕이 됩니다."
    : "돈의 기운이 크게 들어오는 해는 아닙니다. 큰 투자보다 현금을 지키고 본업 수입을 늘리는 쪽이 이깁니다."));
  b.push("<b>일</b> — " + (careerHit
    ? "책임의 기운이 들어와 승진·시험·이직처럼 시험대에 서는 일이 생깁니다. 버티면 자리가 올라갑니다."
    : "책임의 기운이 아니라 스스로 판을 만들어야 성과가 나는 해입니다. 새 프로젝트를 직접 시작하기 좋습니다."));
  b.push("<b>사람</b> — " + (loveHit
    ? "인연의 기운이 들어와 만남·결혼·소개 이야기가 구체적으로 오갑니다."
    : "인연의 기운은 아니지만 사람을 넓게 만나면 다음 해 인연으로 이어집니다."));

  var clashMonths = [], goodMonths = [];
  c.wolun.forEach(function (w) {
    var cl = c.pillars.some(function (p) { return hasPair(CHUNG, p.branch, w.branch); });
    var hp = c.pillars.some(function (p) { return hasPair(YUKHAP, p.branch, w.branch); });
    if (cl) clashMonths.push(w.month);
    else if (hp) goodMonths.push(w.month);
  });
  if (clashMonths.length) {
    b.push("<b>조심할 달</b> — " + clashMonths.join("·") + "월은 한 달 기운이 내 사주와 부딪혀 일정이 꼬이거나 말이 오가기 쉽습니다. 중요한 계약과 여행은 이 달을 피하세요.");
  }
  if (goodMonths.length) {
    b.push("<b>힘이 되는 달</b> — " + goodMonths.join("·") + "월은 한 달 기운이 내 사주와 잘 맞물려 사람과 일이 풀립니다. 미뤄 둔 부탁은 이 달에 하세요.");
  }
  b.push("<b>한 줄 정리</b> — " + (c.strength === "신강"
    ? "불 기운이 세질수록 내 에너지도 커집니다. 그 힘을 콘텐츠·영업·발표처럼 밖으로 내보내는 일에 쓰세요."
    : "불 기운이 부담으로 느껴질 수 있는 해입니다. 물·수면·휴식으로 나를 채우고, 무리한 확장은 다음 해로 미루세요."));

  return [
    { title: "2026년 병오년 신년운세", head: "병오년 · 불의 해", body: a.join(" ") },
    { title: "2026년 실전 포인트", head: "돈 · 일 · 사람", body: b.join(" ") }
  ];
}

