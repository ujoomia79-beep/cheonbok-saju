/* ==================== 과거 · 현재 · 미래 3단 해석 (무료 요약) ==================== */
var CHILD_ENV = {
  "子": "조용하고 차분한 집안 분위기에서 자랐습니다.",
  "丑": "빠르게 변하기보다 한결같은 환경에서 자랐습니다.",
  "寅": "무엇이든 먼저 해 보라는 분위기에서 자랐습니다.",
  "卯": "사람이 자주 오가고 정이 많은 환경에서 자랐습니다.",
  "辰": "기다릴 줄 아는 어른들 아래에서 자랐습니다.",
  "巳": "겉으로 조용해도 속으로 뜨거운 집안에서 자랐습니다.",
  "午": "감정이 숨김없이 드러나는 밝은 집안에서 자랐습니다.",
  "未": "정은 많은데 말로는 잘 안 하는 집안에서 자랐습니다.",
  "申": "재주를 인정해 주는 환경에서 자랐습니다.",
  "酉": "깔끔하고 규칙이 분명한 환경에서 자랐습니다.",
  "戌": "약속과 책임을 가르치는 집안에서 자랐습니다.",
  "亥": "생각이 많고 품이 넓은 환경에서 자랐습니다."
};
var LIFE_PAST = {
  "비겁": [
    "친구와 동료 사이에서 부딪히며 내 힘을 키운 때였습니다.",
    "내 주장이 세져 마찰이 많았지만, 그만큼 내 편이 늘었습니다.",
    "혼자서 무언가를 끝까지 해 본 경험이 이때 쌓였습니다."
  ],
  "식상": [
    "내 것을 꺼내 보이며 실력을 인정받기 시작한 때였습니다.",
    "만들고 표현하는 일로 이름이 알려진 시기입니다.",
    "하는 일이 눈에 보이는 결과로 남기 시작한 때였습니다."
  ],
  "재성": [
    "돈과 살림의 크기가 한 단계 커진 때였습니다.",
    "벌이가 늘었지만 쓸 곳도 같이 늘어난 시기입니다.",
    "지금 쓰는 생활의 바탕이 이때 만들어졌습니다."
  ],
  "관성": [
    "책임이 늘고 남에게 평가받는 자리에 선 때였습니다.",
    "규칙과 역할이 정해지며 어른이 되어 간 시기입니다.",
    "시험이나 발령처럼 시험대에 오른 일이 있었습니다."
  ],
  "인성": [
    "배우고 정리하며 안으로 힘을 모은 때였습니다.",
    "공부나 자격, 또는 몸과 마음을 돌본 시기입니다.",
    "큰 결정보다 준비에 힘을 쓴 때였습니다."
  ]
};
var LIFE_STEM = {
  "비겁": "그 10년의 앞부분은 내 힘으로 서려는 마음이 앞섰습니다.",
  "식상": "그 10년의 앞부분은 표현하고 만들어 내는 일이 앞섰습니다.",
  "재성": "그 10년의 앞부분은 돈과 생활이 실제로 움직였습니다.",
  "관성": "그 10년의 앞부분은 책임과 평가가 몰린 시기였습니다.",
  "인성": "그 10년의 앞부분은 배우고 채우는 쪽이 앞섰습니다."
};
var LIFE_BRANCH = {
  "비겁": "사람과 역할이 바뀌며 내 자리를 다시 정했습니다.",
  "식상": "하던 일이 눈에 보이는 결과물로 남기 시작했습니다.",
  "재성": "수입과 지출의 규모가 한 단계 올라갔습니다.",
  "관성": "직장과 가족 안에서 내 역할이 굳어졌습니다.",
  "인성": "공부와 건강처럼 나를 채우는 일이 중심에 왔습니다."
};
var LIFE_NOW = {
  "비겁": "지금은 내 이름으로 무언가를 시작할지 정하는 때입니다. 사람을 넓히되 혼자 할 일과 같이 할 일을 나눠 두세요.",
  "식상": "지금은 만들어 둔 것을 세상에 꺼내 보이는 때입니다. 완벽해질 때까지 미루지 말고 하나씩 내놓으세요.",
  "재성": "지금은 들어온 돈이 어디로 나가는지 확인하는 때입니다. 버는 힘보다 남기는 장치가 결과를 바꿉니다.",
  "관성": "지금은 맡은 역할을 정리하는 때입니다. 다 떠안지 말고 나눠 맡기고 문서로 남기세요.",
  "인성": "지금은 배운 것을 실제로 써 보는 때입니다. 준비만 하지 말고 작게라도 시작하세요."
};
var LIFE_FUT = {
  "비겁": "앞으로는 내 판을 직접 여는 쪽으로 흐름이 옵니다. 같이 갈 사람을 지금부터 골라 두면 힘이 됩니다.",
  "식상": "앞으로는 만들어 온 것이 돈이 되는 쪽으로 흐름이 옵니다. 결과물을 쌓아 둔 만큼 커집니다.",
  "재성": "앞으로는 돈과 살림의 크기가 커지는 쪽으로 흐름이 옵니다. 늘어난 만큼 자산으로 바꾸는 습관이 관건입니다.",
  "관성": "앞으로는 책임과 자리가 무거워지는 쪽으로 흐름이 옵니다. 버티면 대우가 달라집니다.",
  "인성": "앞으로는 배움과 정리로 안을 채우는 쪽으로 흐름이 옵니다. 자격과 건강을 미리 챙기면 다음이 가볍습니다."
};
var LIFE_PREP = {
  "비겁": "할 일과 나눌 일을 미리 적어 두는 것입니다.",
  "식상": "지금 만드는 결과물을 한곳에 모아 두는 것입니다.",
  "재성": "수입이 늘면 생활비는 그대로 두고 늘어난 만큼만 자산으로 옮기는 습관입니다.",
  "관성": "자격과 경력을 서류로 남겨 두는 것입니다.",
  "인성": "공부와 건강 두 가지를 지금 챙기는 것입니다."
};
var LIFE_LATE = {
  "비겁": "사람을 넓히기보다 곁에 남은 사람과의 시간이 중요해집니다.",
  "식상": "하던 일을 가르치고 나누는 쪽이 마음에도 몸에도 좋습니다.",
  "재성": "재산과 연금 서류를 정리해 두면 마음이 놓입니다.",
  "관성": "새 자리보다 하던 역할을 매듭짓는 것이 중요합니다.",
  "인성": "건강과 배움을 챙기며 안으로 채우는 때입니다."
};

function buildChapter(c) {
  var age = c.birth ? (c.centerYear - c.birth.y + 1) : null;
  var pd = paidDaeunInfo(c);
  var items = pd.items, i0 = pd.i0, cur = pd.cur;
  var sig = chartSig(c);
  var yNow = c.centerYear;
  var teen = age !== null && age < 20;
  var senior = age !== null && age >= 60;
  var curG = groupOf(cur.branch_tg);
  var seunCur = c.seun.filter(function (x) { return x.year === yNow; })[0] || c.seun[0];
  var nextYears = c.seun.filter(function (x) { return x.year > yNow && x.year <= yNow + 5; });
  var nth = function (n) { return items[i0 + n]; };
  var out = [];

  /* ---- 과거 ---- */
  var pastBody = [];
  var pastHead = "지나온 길";
  if (teen) {
    var first = items[0];
    pastBody.push("어릴 때는 " + CHILD_ENV[c.pillars[0].branch]);
    if (first && first.age <= age) {
      pastBody.push("처음 10년 흐름(대운)은 '" + first.kor + "'으로 " + first.age + "세부터 " + (first.age + 9) + "세까지였습니다. " + pickBy(LIFE_PAST[groupOf(first.branch_tg)], pHash(sig, 31, first.age)));
      pastHead = first.age + "~" + (first.age + 9) + "세 · " + first.kor;
    } else {
      pastHead = "어린 시절 · " + CHILD_ENV[c.pillars[0].branch].replace(/\.$/, "");
    }
    pastBody.push("그때 굳은 습관이 지금도 남아 있습니다. 잘하는 것을 하나 골라 꾸준히 해 두면 그것이 가장 큰 무기가 됩니다.");
  } else if (senior) {
    var p2s = nth(-2), p1s = nth(-1);
    if (p2s) {
      pastBody.push(p2s.start_year + "년부터 " + p2s.end_year + "년까지는 '" + p2s.kor + "' 10년이었고, " + p2s.age + "세부터 " + (p2s.age + 9) + "세까지였습니다. " + LIFE_BRANCH[groupOf(p2s.branch_tg)]);
      pastHead = p2s.age + "~" + (p1s ? p1s.age + 9 : p2s.age + 9) + "세";
    }
    if (p1s) {
      pastBody.push("이어서 " + p1s.start_year + "년부터 " + p1s.end_year + "년까지는 '" + p1s.kor + "' 10년으로, " + pickBy(LIFE_PAST[groupOf(p1s.branch_tg)], pHash(sig, 33, p1s.age)) + " " + LIFE_STEM[groupOf(p1s.stem_tg)]);
    }
    pastBody.push("두 시절을 지나온 사람만 가진 것이 있습니다. 그것을 아랫사람에게 나눠 주면 마음이 한결 가벼워집니다.");
  } else {
    var p1 = nth(-1), p2 = nth(-2);
    if (p1) {
      pastBody.push(p1.age + "세부터 " + (p1.age + 9) + "세까지(" + p1.start_year + "~" + p1.end_year + "년)는 '" + p1.kor + "' 10년이었습니다.");
      pastBody.push(pickBy(LIFE_PAST[groupOf(p1.branch_tg)], pHash(sig, 3, p1.age)) + " " + LIFE_STEM[groupOf(p1.stem_tg)]);
      pastHead = p1.age + "~" + (p1.age + 9) + "세 · " + p1.kor;
    } else {
      pastBody.push("지난 10년은 지금 이어지는 흐름과 거의 같았습니다.");
      pastHead = age !== null ? (age - 9) + "~" + age + "세" : "지나온 길";
    }
    if (p2) pastBody.push(p2.start_year + "년부터 " + p2.end_year + "년까지는 '" + p2.kor + "' 10년으로, " + LIFE_BRANCH[groupOf(p2.branch_tg)]);
    pastBody.push("그때 쌓인 것이 지금 내 자리의 바탕입니다.");
  }
  out.push({ title: "과거", head: pastHead, body: pastBody.join(" ") });

  /* ---- 현재 ---- */
  var curBody = [];
  var half = (yNow - cur.start_year) < 5 ? "앞 5년" : "뒤 5년";
  curBody.push("지금 " + (age !== null ? age + "세" : "이 나이") + "는 '" + cur.kor + "' 10년의 " + half + "입니다. " + cur.start_year + "년부터 " + cur.end_year + "년까지 이어집니다.");
  curBody.push("이 시기의 주제는 " + GROUP_EASY[curG] + "입니다. " + LIFE_NOW[curG]);
  curBody.push("올해(" + seunCur.year + "년)는 " + seunCur.kor + "년으로, " + tgEasy(seunCur.stem_tg) + "과 " + tgEasy(seunCur.branch_tg) + "이 함께 오는 해입니다.");
  if (senior) {
    curBody.push("지금은 새로 벌이기보다 몸과 가족을 챙기는 쪽이 복을 부릅니다. 약과 병원 일정을 먼저 달력에 적어 두세요.");
  } else if (teen) {
    curBody.push("공부든 운동이든 좋아하는 것 하나를 매일 조금씩 해 보세요. 지금 쌓은 습관이 20대의 실력이 됩니다.");
  } else {
    curBody.push("올해 안에 하나만 정해 끝내면, 내년이 훨씬 가벼워집니다.");
  }
  out.push({ title: "현재", head: (age !== null ? age + "세 · " : "") + cur.kor, body: curBody.join(" ") });

  /* ---- 미래 ---- */
  var futBody = [];
  var nx = nth(1), nx2 = nth(2);
  var futHead = "앞으로";
  if (nx) {
    futHead = nx.age + "세~ · " + nx.kor;
    futBody.push("다음 흐름(대운)은 '" + nx.kor + "'이며, " + nx.age + "세가 되는 " + nx.start_year + "년부터 " + nx.end_year + "년까지 이어집니다.");
    futBody.push(teen
      ? (nx.age < 30 ? "20대에 이 흐름이 시작됩니다. " : "20~30대에 이 흐름이 이어집니다. ") + LIFE_FUT[groupOf(nx.branch_tg)]
      : LIFE_FUT[groupOf(nx.branch_tg)]);
  } else {
    futBody.push("지금 흐름이 이어지며, 새로 크게 바뀌는 구간은 아직 잡히지 않았습니다.");
  }
  var moneyYears = nextYears.filter(function (x) { return isMoneyTg(x.stem_tg) || isMoneyTg(x.branch_tg); }).map(function (x) { return x.year; });
  var careerYears = nextYears.filter(function (x) { return isCareerTg(x.stem_tg) || isCareerTg(x.branch_tg); }).map(function (x) { return x.year; });
  if (senior) {
    futBody.push("앞으로는 " + LIFE_LATE[groupOf(nx ? nx.branch_tg : cur.branch_tg)] + " 잠과 식사를 규칙적으로 두는 것만으로 기운이 오래갑니다.");
  } else {
    if (moneyYears.length) futBody.push(moneyYears.join("·") + "년에는 돈의 기운이 들어옵니다. 그 전에 종잣돈을 모아 두면 그해가 달라집니다.");
    else if (careerYears.length) futBody.push(careerYears.join("·") + "년에는 책임의 기운이 들어와 자리가 바뀌는 일이 생깁니다. 미리 준비한 사람이 그 자리를 가져갑니다.");
    futBody.push("지금 준비하면 좋은 것은 " + LIFE_PREP[groupOf(nx ? nx.branch_tg : cur.branch_tg)]);
  }
  out.push({ title: "미래", head: futHead, body: futBody.join(" ") });

  return out;
}

