/* ---------- 월별 흐름 (앞으로 12개월) ---------- */
function pickFreshIndex(list, used, key, seed) {
  var u = used[key] || (used[key] = []);
  var start = Math.abs(seed) % list.length;
  for (var k = 0; k < list.length; k++) {
    var i = (start + k) % list.length;
    if (u.indexOf(i) < 0) { u.push(i); return i; }
  }
  return start;
}
function pickFresh(list, used, key) {
  var u = used[key] || (used[key] = []);
  for (var i = 0; i < list.length; i++) {
    if (u.indexOf(list[i]) < 0) { u.push(list[i]); return list[i]; }
  }
  return list[list.length - 1];
}
function paidMonthRows(c) {
  var dm = c.day_master, sig = chartSig(c), out = [];
  var now = new Date();
  var y0 = now.getFullYear(), m0 = now.getMonth() + 1;
  var used = {};
  for (var i = 0; i < 12; i++) {
    var t = m0 - 1 + i;
    var yy = y0 + Math.floor(t / 12), mm = (t % 12) + 1;
    var b = mm % 12;
    var sajuYear = mm >= 2 ? yy : yy - 1;
    var ys = mod(sajuYear - 4, 10);
    var s = mod((ys * 2 + 2) + mod(b - 2, 12), 10);
    var stemTg = tenGod(dm.element, dm.yang, STEM_ELEM[s], STEM_YANG[s]);
    var branchTg = tenGod(dm.element, dm.yang, BRANCH_ELEM[b], branchYang(b));
    var arr = PAID.month[stemTg];
    var line = arr[pickFreshIndex(arr, used, stemTg, pHash(sig, yy * 12 + mm, 3))];
    var extra = "";
    var clash = c.pillars.filter(function (p) { return hasPair(CHUNG, p.branch, BRANCHES[b]); });
    var hap = c.pillars.filter(function (p) { return hasPair(YUKHAP, p.branch, BRANCHES[b]); });
    if (clash.length) extra = " 내 사주의 " + clash[0].label + "지 " + clash[0].branch + "와 부딪히는 달이라 일정이 흔들릴 수 있으니 약속 시간을 두 번 확인하세요.";
    else if (hap.length) extra = " 내 사주의 " + hap[0].label + "지 " + hap[0].branch + "와 잘 맞물려 사람을 통해 풀립니다.";
    else if (isMoneyTg(branchTg)) extra = " 돈이 오가는 달이라 들어온 것은 그대로 두지 말고 옮기세요.";
    out.push({ k: mm + "월", v: line + extra });
  }
  return out;
}

/* ---------- A. 금전·직업 운 ---------- */
function buildPaidMoney(c) {
  var sig = chartSig(c);
  var dm = c.day_master, e = c.elements;
  var groups = groupCounts(c.ten_gods);
  var dom = dominantGroup(groups);
  var pN = countTg(c, "편재"), jN = countTg(c, "정재");
  var moneyCnt = groups.재성;
  var pd = paidDaeunInfo(c);
  var curD = pd.cur;
  var i0 = pd.i0;
  var age = c.birth ? (c.centerYear - c.birth.y + 1) : (curD.age + 5);
  var senior = age >= 65;
  var seunCur = c.seun.filter(function (x) { return x.year === c.centerYear; })[0] || c.seun[0];
  var blocks = [];

  /* 1. 금전운 — 통로 */
  var chKey = moneyCnt === 0 ? "none" : (pN > jN ? "pyeon" : (jN > pN ? "jeong" : "both"));
  blocks.push({
    h: "금전운", head: "돈이 들어오는 통로",
    p: pickBy(PAID.channel[chKey], pHash(sig, 11, 1)) + " " + PAID.moneyStrength[c.strength]
  });

  /* 2. 새는 지점 */
  var leaks = [];
  if (groups.비겁 >= 2) leaks.push(pickBy(PAID.leak.bigeop, pHash(sig, 21, 2)));
  if (groups.비겁 >= 3 && moneyCnt > 0) leaks.push(PAID.leak.lend);
  if (groups.식상 >= 2) leaks.push(pickBy(PAID.leak.sikSang, pHash(sig, 22, 2)));
  if (groups.인성 >= 2) leaks.push(pickBy(PAID.leak.inSung, pHash(sig, 23, 2)));
  if (groups.관성 >= 2) leaks.push(PAID.leak.gwanSung);
  if (pN >= 2 && pN > jN) leaks.push(PAID.leak.bigPyeon);
  if (moneyCnt === 0) leaks.push(PAID.leak.noMoney);
  if (leaks.length < 2) leaks.push(PAID.leak.subsc);
  leaks = leaks.slice(0, 3);
  blocks.push({
    h: "새는 지점", head: "지출 관리",
    p: leaks.join(" ") + " 이 사주는 버는 방법을 바꾸는 것보다 새는 곳을 먼저 막는 쪽이 훨씬 빠릅니다."
  });

  /* 3. 올해 저축·투자 */
  var ratio = c.strength === "신강" ? 25 : (c.strength === "신약" ? 15 : 20);
  var dMoney = isMoneyTg(curD.stem_tg) || isMoneyTg(curD.branch_tg);
  var sMoney = isMoneyTg(seunCur.stem_tg) || isMoneyTg(seunCur.branch_tg);
  var savings = "수입의 " + ratio + "%를 먼저 떼어 두는 규칙부터 만드세요. 남는 돈을 모으는 방식은 이 사주에 맞지 않습니다. 월급 받은 다음 날 자동이체로 별도 계좌에 넣고, 그 계좌의 카드는 만들지 마세요. ";
  savings += dMoney
    ? "지금 10년 흐름(대운)은 '" + curD.kor + "'이고 " + curD.age + "세부터입니다. 이 구간에 돈의 기운이 들어와 10년 중 돈이 실제로 움직입니다. 번 돈을 자산으로 바꿔 두면 이때 만든 계좌 하나가 다음 흐름의 바닥이 됩니다. "
    : "지금 10년 흐름(대운)은 '" + curD.kor + "'이고 " + curD.age + "세부터입니다. 돈의 기운이 아니라 본업과 저축으로 힘을 모으는 구간입니다. 큰 투자보다 현금을 지키고, 이 10년에 만든 저축 습관을 다음 흐름에 쓰게 됩니다. ";
  savings += "올해는 " + seunCur.kor + "년입니다. ";
  savings += sMoney
    ? "그해 기운에 돈이 들어와 실제로 돈이 도는 해입니다. 어디로 옮길지 미리 정해 두면 이 해의 성과가 그대로 남습니다. "
    : "그해 기운에 돈이 크게 들어오지는 않습니다. 수입을 늘리는 것보다 새는 곳을 막고 내년에 쓸 종잣돈을 만드는 데 집중하세요. ";
  savings += "투자는 한 번에 큰 금액을 넣기보다 매달 같은 금액을 자동으로 넣는 적립식이 맞습니다. 전체 자산의 30%를 넘기지 말고, 수익이 나도 생활비로 쓰지 않는 계좌에 두세요.";
  blocks.push({ h: "올해 저축·투자", head: seunCur.year + "년 · " + GROUP_EASY[groupOf(seunCur.stem_tg)] + "·" + GROUP_EASY[groupOf(seunCur.branch_tg)], p: savings });

  /* 4. 직업운 */
  var orgKey = paidOrgKey(groups);
  var orgName = { org: "조직형", ind: "혼자 하는 형", biz: "사업형", pro: "전문형" }[orgKey];
  var orgCaution = {
    org: "조직 안에서도 내 이름으로 된 실적을 하나씩 남기세요. 이 사주는 성실함만으로는 평가가 늦습니다.",
    ind: "돈이 되는 일과 그렇지 않은 일을 나눠 적는 것만으로 수입이 달라집니다.",
    biz: "동업·지분·보증은 반드시 문서로 남기세요. 사람을 믿는 마음과 돈을 맡기는 일은 따로 두어야 합니다.",
    pro: "자격과 경력을 서류로 남기세요. 실력이 있어도 기록이 없으면 대우를 못 받습니다."
  }[orgKey];
  blocks.push({
    h: "직업운", head: senior ? orgName + " · 정리와 이전" : orgName,
    p: senior
      ? "이 나이의 직업운은 새 자리를 얻는 것보다 쌓아 온 것을 어떻게 쓰느냐에 달렸습니다. "
        + (orgKey === "ind" || orgKey === "biz"
          ? "혼자 하던 일을 줄이고, 아는 것을 가르치거나 자문하는 쪽으로 옮기면 수입과 체력이 함께 지켜집니다."
          : "조직 안이라면 후배를 키우고 내 역할을 문서로 남기는 것이 마지막 실적이 됩니다. 물러나는 시기를 스스로 정하면 대우가 달라집니다.")
        + " " + orgCaution
      : PAID.org[orgKey] + " " + orgCaution
  });

  /* 5. 강점 업무 */
  var roles = [];
  if (countTg(c, "식신")) roles.push("기획서·매뉴얼·콘텐츠처럼 손에 잡히는 결과물을 만드는 일");
  if (countTg(c, "상관")) roles.push("발표·영업·협상처럼 말로 사람을 설득하는 일");
  if (countTg(c, "정관")) roles.push("규칙과 평가 기준을 세우고 관리하는 일");
  if (countTg(c, "편관")) roles.push("현장에서 문제를 수습하고 책임을 지는 일");
  if (countTg(c, "정재")) roles.push("원가·정산·자금처럼 숫자를 맞추는 일");
  if (countTg(c, "편재")) roles.push("새 거래처를 열고 판을 넓히는 일");
  if (countTg(c, "정인")) roles.push("교육·검토·자격이 필요한 일");
  if (countTg(c, "편인")) roles.push("남이 보지 않는 틈새를 조사하고 분석하는 일");
  if (countTg(c, "비견")) roles.push("혼자 끝까지 끌고 가는 1인 프로젝트");
  if (countTg(c, "겁재")) roles.push("경쟁이 붙는 영업이나 판을 키우는 일");
  if (!roles.length) roles.push("한 우물을 파서 대체하기 어려운 사람이 되는 일");
  var heavyTop = ELEM_CYCLE.slice().sort(function (a, b) { return e[b] - e[a]; })[0];
  var fields = ELEM_CAREER[dm.element];
  if (heavyTop !== dm.element && e[heavyTop] >= 2) fields += " / " + ELEM_CAREER[heavyTop];
  blocks.push({
    h: "강점이 발휘되는 일", head: fields.split(" / ")[0],
    p: PAID.roleLead + roles.slice(0, 3).join(", ") + "입니다. 분야로 보면 " + fields + " 쪽이 오래 갑니다. "
      + (c.strength === "신강"
        ? "압박이 큰 자리에서 오히려 실력이 늡니다. 편한 자리에 오래 있으면 무기력해지니 책임이 무거운 쪽을 고르세요."
        : (c.strength === "신약"
          ? "여러 일을 동시에 맡으면 금방 지칩니다. 한 우물에서 깊어지는 쪽이 이 사주에 맞습니다."
          : "적응이 빨라 어느 자리든 해냅니다. 다만 방향을 정하지 않으면 십 년이 지나도 전문성이 남지 않으니 하나를 골라 깊게 파세요."))
  });

  /* 6. 이직·사업 타이밍 */
  var nowD = new Date();
  var minYear = nowD.getMonth() >= 10 ? c.centerYear + 1 : c.centerYear;
  var careerYears = c.seun.filter(function (x) { return x.year >= minYear && (isCareerTg(x.stem_tg) || isCareerTg(x.branch_tg)); }).map(function (x) { return x.year; });
  var moneyYears = c.seun.filter(function (x) { return x.year >= minYear && (isMoneyTg(x.stem_tg) || isMoneyTg(x.branch_tg)); }).map(function (x) { return x.year; });
  var nextD = pd.items[i0 + 1];
  var timing = senior
    ? "새 판을 벌이는 시기는 지났습니다. " + (careerYears.length ? careerYears.join("·") + "년처럼 책임의 기운이 들어오는 해에는" : "책임의 기운이 들어오는 해에는")
      + " 새 직장보다 새 역할(자문·강의·가족 일 돕기·봉사)을 맡아 보세요. 이름만 걸치지 말고 실제로 쓰는 시간을 정해 두는 것이 요령입니다."
    : (careerYears.length
      ? "이직·승진처럼 자리가 바뀌는 결정은 " + careerYears.join("·") + "년처럼 책임의 기운이 들어오는 해에 하면 힘이 붙습니다. 그런 해에는 평가·시험·발령처럼 시험대가 생기고, 준비한 사람이 자리를 가져갑니다."
      : "앞으로 몇 해 안에 책임의 기운이 크게 들어오는 해가 없습니다. 지금은 이직보다 한 자리에서 실적과 자격을 쌓는 쪽이 유리하고, 자리를 옮긴다면 10년 흐름이 바뀌는 " + (nextD ? nextD.start_year : c.centerYear + 5) + "년을 기준으로 보세요.");
  if (!senior) {
    timing += " " + (moneyYears.length
      ? "내 일을 시작하는 쪽이라면 " + moneyYears.join("·") + "년의 돈의 기운이 신호입니다. 다만 종잣돈은 그해에 벌어서 대는 것이 아니라 그 전 해에 모아 두어야 합니다."
      : "내 일을 시작하려면 돈의 기운이 들어오는 해를 기다리기보다, 지금 하는 일에서 거래처와 단가를 먼저 확보해 두세요.");
  }
  var sangGwanSeun = c.seun.filter(function (x) { return x.year >= minYear && (x.stem_tg === "상관" || x.branch_tg === "상관"); }).map(function (x) { return x.year; });
  if (sangGwanSeun.length) timing += " " + sangGwanSeun.join("·") + "년은 말과 표현의 기운이 센 해라 말실수와 계약 문구에서 탈이 나기 쉽습니다. 서명 전에 한 번 더 읽으세요.";
  blocks.push({ h: "이직·사업 타이밍", head: senior ? "역할 전환" : (careerYears.length ? careerYears.join("·") + "년" : "준비 구간"), p: timing });

  /* 7. 연애·관계운 */
  var spouseGroup = c.gender === "male" ? "재성" : "관성";
  var sCnt = groups[spouseGroup];
  var kwanN = countTg(c, "정관") + countTg(c, "편관");
  var genderText;
  if (c.gender === "male") {
    if (sCnt === 0) genderText = "인연을 보는 돈의 기운(재성)이 비어 있어 만남이 늦게 오거나 스스로 만드는 편입니다. 소개와 모임처럼 만날 자리를 일부러 잡으면 한두 해 안에 결실이 옵니다.";
    else if (pN > jN) genderText = "크게 들어오는 돈의 기운(편재) 쪽이라 인연이 넓고, 처음 만날 때 끌림이 세게 오는 편입니다. 다만 설렘이 식으면 마음이 빨리 떠나니, 두 번째 만남에서 이야기가 깊어지는 사람을 골라야 오래 갑니다.";
    else genderText = "꾸준한 돈의 기운(정재)이 살아 있어 한 사람에게 차분히 마음이 갑니다. 겉으로 표현이 적어 상대가 마음을 모를 수 있으니 좋다는 말을 아끼지 마세요.";
  } else {
    if (sCnt === 0) genderText = "인연을 보는 책임의 기운(관성)이 비어 있어 만남이 늦게 오는 편입니다. 조건을 재기보다 만날 자리를 늘리는 쪽이 빠릅니다.";
    else if (countTg(c, "편관") >= countTg(c, "정관")) genderText = "무거운 책임의 기운(편관)이 강해 강하게 이끄는 사람에게 끌립니다. 끌림과 압박이 같이 오는 관계가 되기 쉬우니, 존중을 먼저 확인하고 시작하세요.";
    else genderText = "안정된 자리의 기운(정관)이 강해 안정되고 예의 있는 사람에게 마음이 갑니다. 조건을 따지다 보면 인연이 늦어질 수 있으니 첫인상의 편안함을 더 믿으세요.";
    if (kwanN >= 3) genderText += " 책임의 기운이 여럿이라 선택지가 넓은 대신 기준이 흔들리기 쉽습니다. 타협할 것 셋과 안 될 것 하나를 미리 정해 두세요.";
  }
  blocks.push({ h: "연애·관계운", head: "인연의 성질", p: genderText + " " + PAID.loveAct[dom] });

  /* 8. 조심할 패턴 */
  var pats = [];
  var inner = innerRelations(c.pillars);
  var dayP = c.pillars.filter(function (p) { return p.label === "일"; })[0];
  var dayChung = inner.chung.filter(function (x) { return x.indexOf("일 ") >= 0; });
  if (groups.비겁 >= 2) pats.push(PAID.pattern.bigeop);
  if (countTg(c, "상관")) pats.push(PAID.pattern.sangGwan);
  if (countTg(c, "편관") && kwanN >= 2) pats.push(PAID.pattern.pyeonGwan);
  if (dayChung.length) pats.push(PAID.pattern.dayChung);
  if (groups.인성 >= 2) pats.push(PAID.pattern.inSung);
  if (groups.식상 >= 2 && pats.length < 2) pats.push(PAID.pattern.sikSin);
  if (pats.length < 2) pats.push(pickBy([PAID.pattern.inSung, PAID.pattern.sikSin], pHash(sig, 31, 4)));
  blocks.push({
    h: "조심할 패턴", head: "반복되는 실수",
    p: pats.slice(0, 2).join(" ") + " 관계를 오래 가게 하는 규칙은 하나면 됩니다. 불편한 것을 그 자리에서 말하고, 사람의 성격이 아니라 행동을 이야기하세요."
  });

  /* 9. 건강운 */
  var missing = ELEM_CYCLE.filter(function (x) { return e[x] === 0; });
  var heavy = ELEM_CYCLE.filter(function (x) { return e[x] >= 3; });
  var weakest = missing.length ? missing[0] : ELEM_CYCLE.slice().sort(function (a, b) { return e[a] - e[b]; })[0];
  var hP = "이 사주에서 먼저 약해지는 자리는 " + ELEM_KOR[weakest] + " 기운입니다. " + PAID.organ[weakest];
  if (heavy.length && heavy[0] !== weakest) hP += " 반대로 " + ELEM_KOR[heavy[0]] + " 기운이 " + e[heavy[0]] + "개로 넘쳐 " + ELEM_ORGAN[heavy[0]] + "에 부담이 쌓입니다.";
  hP += " " + (c.strength === "신약"
    ? "몸이 보내는 신호를 무시하면 크게 앓는 편입니다. 여섯 시간 수면과 규칙적인 식사가 이 사주의 기본입니다."
    : (c.strength === "신강"
      ? "기운은 강한데 무리하면 한 번에 크게 무너집니다. 일주일에 두 번 땀을 내는 운동으로 기운을 빼 주세요."
      : "몸의 균형이 좋은 편입니다. 대신 생활 리듬이 무너질 때 먼저 신호가 오니 잠과 식사를 기준으로 관리하세요."));
  blocks.push({ h: "건강운", head: ELEM_KOR[weakest] + " 부족 · " + ELEM_ORGAN[weakest], p: hP });

  /* 10. 건강 생활 조언 */
  var seasonTxt = missing.length
    ? PAID.season[missing[0]] + "에 컨디션이 떨어지기 쉬우니 그 계절 전에 잠을 채워 두세요."
    : (heavy.length ? PAID.season[heavy[0]] + "에 과열되기 쉬우니 그 계절에는 일정을 조금 비워 두세요." : "계절의 영향은 크지 않지만 환절기에는 리듬이 흐트러지기 쉽습니다.");
  var dayClash = c.pillars.filter(function (p) { return hasPair(CHUNG, p.branch, dayP.branch); });
  blocks.push({
    h: "생활 조언", head: ELEM_KOR[weakest] + " 기운 보충",
    p: PAID.habit[weakest] + " " + ELEM_KOR[weakest] + " 기운은 색으로는 " + ELEM_COLOR[weakest] + ", 방향은 " + ELEM_DIR[weakest] + "입니다. " + seasonTxt
      + (dayClash.length ? " 내 사주 안에서 가까운 사이의 자리와 부딪히는 곳이 있어 몸의 신호가 먼저 오는 편이니, 잠이 흐트러지는 주에는 일정을 줄이세요." : "")
  });

  /* 11. 올해 세운 */
  var chungSeun = c.pillars.filter(function (p) { return hasPair(CHUNG, p.branch, seunCur.branch); });
  var hapSeun = c.pillars.filter(function (p) { return hasPair(YUKHAP, p.branch, seunCur.branch); });
  var seunP = "올해는 " + seunCur.kor + "년으로, " + tgEasy(seunCur.stem_tg) + "과 " + tgEasy(seunCur.branch_tg) + "이 들어옵니다. ";
  if (groupOf(seunCur.stem_tg) === groupOf(seunCur.branch_tg)) {
    seunP += "위아래가 같은 " + GROUP_EASY[groupOf(seunCur.stem_tg)] + " 기운으로 겹쳐, 그 성질이 한 해 내내 짙게 깔립니다. " + PAID.yearFlow[groupOf(seunCur.stem_tg)];
  } else {
    seunP += "상반기는 " + GROUP_EASY[groupOf(seunCur.stem_tg)] + " 쪽이, 하반기는 " + GROUP_EASY[groupOf(seunCur.branch_tg)] + " 쪽이 앞섭니다. " + PAID.yearFlow[groupOf(seunCur.stem_tg)] + " " + PAID.yearFlow[groupOf(seunCur.branch_tg)];
  }
  if (chungSeun.length) seunP += " 그해 기운 " + seunCur.branch + "가 내 사주의 " + chungSeun.map(function (p) { return p.label + "지 " + p.branch; }).join(", ") + "와 부딪혀 이사·이직처럼 자리를 옮기는 일이 생기기 쉽습니다. 이 해에는 큰 결정을 서두르지 말고, 옮길 곳이 정해진 뒤에 움직이세요.";
  else if (hapSeun.length) seunP += " 그해 기운 " + seunCur.branch + "가 내 사주의 " + hapSeun.map(function (p) { return p.label + "지 " + p.branch; }).join(", ") + "와 잘 맞물려 사람을 통해 막힌 일이 풀립니다. 미뤄 둔 부탁과 소개를 이 해에 꺼내세요.";
  seunP += " 올해 결정할 것과 내년으로 미룰 것을 지금 나눠 적어 두면, 이 해가 지나갈 때 남는 것이 달라집니다.";
  blocks.push({ h: seunCur.year + "년 세운", head: seunCur.kor + "년 · " + GROUP_EASY[groupOf(seunCur.stem_tg)] + "·" + GROUP_EASY[groupOf(seunCur.branch_tg)], p: seunP });

  /* 12. 앞으로 12개월 */
  var rows = paidMonthRows(c);
  var now2 = new Date();
  var endM = ((now2.getMonth() + 11) % 12) + 1;
  var endY = now2.getFullYear() + (now2.getMonth() === 0 ? 0 : 1);
  blocks.push({
    h: "앞으로 12개월",
    head: now2.getFullYear() + "년 " + (now2.getMonth() + 1) + "월 ~ " + endY + "년 " + endM + "월",
    list: rows
  });

  return { teaser: teaserOf(blocks[0].p), blocks: blocks };
}

/* ---------- B. 정밀 풀이 (A 전체 + 대운·전환기·실행) ---------- */
var DEEP_STEM = {
  "비겁": ["나와 비슷한 사람들과 부딪히며 힘을 기르던 때였습니다.", "내 주장을 세우다가 사람과 마찰을 빚은 시기였습니다."],
  "식상": ["만들고 표현하는 일이 늘어난 시기였습니다.", "내 재주를 처음으로 사람들에게 보여 준 때였습니다."],
  "재성": ["돈과 생활이 처음으로 크게 움직인 때였습니다.", "벌이와 지출이 함께 늘어난 시기였습니다."],
  "관성": ["책임이 늘고 평가받는 자리에 선 시기였습니다.", "규칙과 역할이 내게 맡겨진 때였습니다."],
  "인성": ["배우고 정리하며 힘을 모은 때였습니다.", "공부와 준비로 안을 채운 시기였습니다."]
};
var DEEP_BRANCH = {
  "비겁": ["사람과 역할이 바뀌며 내 자리가 새로 정해졌습니다.", "함께 일하던 사람이 바뀌었습니다."],
  "식상": ["하던 일이 결과물로 남기 시작했습니다.", "만들고 가르치는 일이 늘었습니다."],
  "재성": ["살림의 크기가 한 단계 올라갔습니다.", "수입과 지출의 규모가 커졌습니다."],
  "관성": ["직장과 가족 안에서 맡는 몫이 굳어진 시기였습니다.", "책임의 범위가 넓어졌습니다."],
  "인성": ["공부와 건강처럼 나를 채우는 일이 중심에 섰습니다.", "안으로 정리하는 시간이 늘었습니다."]
};
var DEEP_LESSON = {
  "비겁": ["그때 사람을 고르는 눈이 생겼습니다. 그 눈은 지금도 그대로 쓸 수 있습니다.", "그때 배운 것은 내 편을 가려내는 법이었습니다."],
  "식상": ["그때 만든 것이 아직 내 이름으로 남아 있습니다.", "그때의 결과물이 지금 대화의 재료가 됩니다."],
  "재성": ["그때 만든 살림의 틀이 지금도 쓰이고 있습니다.", "그때 만든 계좌와 습관이 지금의 바탕입니다."],
  "관성": ["그때 쌓은 경력이 지금 내 자리를 받치고 있습니다.", "그때 받은 책임이 지금의 경력이 되었습니다."],
  "인성": ["그때 채운 것이 지금 판단의 바탕입니다.", "그때의 공부가 지금 말의 깊이가 되었습니다."]
};
var DEEP_NOW = {
  "비겁": "내 이름으로 하는 일을 늘릴지, 사람과 함께하는 일을 늘릴지 갈림길에 서 있습니다. 눈에 띄는 성과보다 오래 갈 사람을 고르는 데 시간을 쓰세요.",
  "식상": "만들어 둔 것을 밖으로 내놓는 일이 중심입니다. 미루면 다음 10년에 다시 준비해야 하니, 올해 안에 하나를 끝내세요.",
  "재성": "돈이 들어오는 통로가 몇 개인지, 어디로 새는지 점검할 때입니다. 통로를 늘리는 것보다 새는 곳을 막는 편이 빨리 결과가 납니다.",
  "관성": "맡은 일이 늘어나는데 체력은 그대로인 시기입니다. 무엇을 맡고 무엇을 넘길지 지금 정하지 않으면 10년 내내 끌려갑니다.",
  "인성": "배운 것을 결과로 바꾸지 않으면 준비만 하다 끝납니다. 자격 하나, 결과물 하나를 이 10년 안에 마무리하세요."
};
var DEEP_FUT = {
  "비겁": "다음 10년은 내가 판을 짜는 쪽으로 힘이 실립니다. 그때 필요한 사람은 그때 만나면 늦으니 지금부터 함께할 사람을 추려 두세요.",
  "식상": "다음 10년은 만들어 온 것이 값을 받는 쪽으로 흐릅니다. 지금 쌓아 둔 결과물이 그때의 수입이 됩니다.",
  "재성": "다음 10년은 살림의 크기가 한 단계 올라가는 구간입니다. 수입이 늘어난 만큼 자산으로 옮기는 장치를 미리 만들어 두세요.",
  "관성": "다음 10년은 맡는 자리가 무거워지는 구간입니다. 버티려면 지금부터 건강과 사람을 정리해 두어야 합니다.",
  "인성": "다음 10년은 안을 채우는 구간입니다. 자격과 건강을 지금 잡아 두면 그때 훨씬 편합니다."
};
var LATE_FUT = {
  "비겁": "곁에 남은 사람과의 시간이 가장 값진 구간입니다. 모임은 줄이고 만나고 싶은 사람을 먼저 부르세요.",
  "식상": "하던 일을 가르치고 나누는 구간입니다. 배우겠다는 사람 한둘에게 시간을 쓰세요.",
  "재성": "재산과 연금 서류를 정리해 두는 구간입니다. 서류가 정리되면 마음도 가벼워집니다.",
  "관성": "하던 역할을 매듭짓는 구간입니다. 후배에게 일을 넘기고 인수인계를 남기세요.",
  "인성": "건강과 배움으로 안을 채우는 구간입니다. 검진과 가벼운 공부를 함께 챙기세요."
};
var PREP_DEEP = {
  "비겁": "함께할 사람을 미리 추려 두는 것입니다.",
  "식상": "만들어 둔 결과물을 한곳에 모아 두는 것입니다.",
  "재성": "번 돈이 새지 않게 자동이체를 걸어 두는 것입니다.",
  "관성": "경력과 자격을 서류로 갖춰 두는 것입니다.",
  "인성": "배움과 건강을 지금 당겨 두는 것입니다."
};

function buildPaidFull(c) {
  var A = buildPaidMoney(c);
  var sig = chartSig(c);
  var groups = groupCounts(c.ten_gods);
  var e = c.elements;
  var pd = paidDaeunInfo(c);
  var i0 = pd.i0;
  var items = pd.items;
  var extra = [];
  var nowD2 = new Date();
  var minYear2 = nowD2.getMonth() >= 10 ? c.centerYear + 1 : c.centerYear;
  var cnt = Math.min(3, Math.max(1, items.length - i0));
  var age2 = c.birth ? (c.centerYear - c.birth.y + 1) : (pd.cur.age + 5);
  var senior2 = age2 >= 65;
  var curD = pd.cur;
  var nextD = items[i0 + 1];
  var nextD2 = items[i0 + 2];
  var seunNow = c.seun.filter(function (x) { return x.year === c.centerYear; })[0] || c.seun[0];

  /* ---------- 과거 대운 되짚기 ---------- */
  var pastList = [];
  var back = senior2 ? 3 : 2;
  for (var pk = 1; pk <= back; pk++) {
    var pit = items[i0 - pk];
    if (!pit) break;
    var vg = (pk - 1) % 2;
    pastList.push({
      k: pit.start_year + "~" + pit.end_year + " · " + pit.age + "~" + (pit.age + 9) + "세",
      v: "앞 5년은 " + DEEP_STEM[groupOf(pit.stem_tg)][vg] + " 뒤 5년은 " + DEEP_BRANCH[groupOf(pit.branch_tg)][vg] + " " + DEEP_LESSON[groupOf(pit.branch_tg)][vg]
    });
  }
  extra.push({
    h: "과거 되짚기",
    head: pastList.length ? "지나온 10년의 결" : "이제 시작한 이력",
    p: pastList.length
      ? "지난 10년을 되짚으면 지금의 힘이 어디서 왔는지 보입니다. 같은 시기를 다시 살 필요는 없지만, 그때 배운 것은 다음 10년에 그대로 씁니다."
      : "이 나이에는 되짚을 10년이 길지 않습니다. 지금까지의 환경과 앞으로 올 흐름을 중심으로 봅니다. " + (age2 < 20 ? "어린 시절의 습관이 성격의 바탕이 되니 잘하는 것 하나를 꾸준히 해 두세요." : ""),
    list: pastList
  });

  /* ---------- 지금 이 자리 ---------- */
  var pn = [];
  pn.push("지금은 '" + curD.kor + "' " + curD.age + "세부터 " + curD.end_year + "년까지의 10년 안에 있습니다. 앞 5년은 " + tgEasy(curD.stem_tg) + " 쪽, 나머지 5년은 " + tgEasy(curD.branch_tg) + " 쪽이 앞섭니다.");
  pn.push(DEEP_NOW[groupOf(curD.branch_tg)]);
  pn.push("올해(" + seunNow.year + "년)는 " + seunNow.kor + "년으로 " + GROUP_EASY[groupOf(seunNow.stem_tg)] + "과 " + GROUP_EASY[groupOf(seunNow.branch_tg)] + "이 겹칩니다. 이 해에 정한 하나가 다음 10년의 방향을 정하니, 미룰 일과 지금 할 일을 종이에 나눠 적으세요.");
  pn.push(senior2
    ? "이 나이에는 새 일을 벌이기보다 하던 일을 매듭짓는 쪽이 복을 부릅니다. 남은 시간을 누구와 쓰고 싶은지 먼저 정해 보세요."
    : "지금 가장 아까운 것은 시간입니다. 돈은 다시 벌 수 있어도 10년은 돌아오지 않으니, 하지 않을 일을 먼저 정하세요.");
  extra.push({ h: "지금 이 자리", head: curD.hanja + " · " + curD.age + "세 (" + curD.start_year + "~" + curD.end_year + ")", p: pn.join(" ") });

  /* ---------- 앞으로 10년 ---------- */
  var fb = [];
  if (nextD) {
    fb.push("다음 10년은 '" + nextD.kor + "'으로 " + nextD.age + "세(" + nextD.start_year + "~" + nextD.end_year + "년)부터 시작됩니다.");
    fb.push(senior2 ? LATE_FUT[groupOf(nextD.branch_tg)] : DEEP_FUT[groupOf(nextD.branch_tg)]);
  } else {
    fb.push("지금 흐름이 이어지고, 새로 크게 바뀌는 구간은 아직 계산되지 않습니다.");
  }
  if (nextD2) {
    fb.push("그다음은 '" + nextD2.kor + "'으로 " + nextD2.age + "세(" + nextD2.start_year + "~" + nextD2.end_year + "년)부터이고, 이때는 " + GROUP_EASY[groupOf(nextD2.branch_tg)] + " 쪽 일이 중심이 됩니다.");
  }
  var futYears = c.seun.filter(function (x) { return x.year > c.centerYear; });
  if (futYears.length) {
    fb.push("앞으로 몇 해는 " + futYears.slice(0, 4).map(function (x) { return x.year + "년(" + GROUP_EASY[groupOf(x.stem_tg)] + "·" + GROUP_EASY[groupOf(x.branch_tg)] + ")"; }).join(", ") + " 순서로 지나갑니다.");
  }
  fb.push("다음 구간을 가볍게 맞으려면 " + PREP_DEEP[groupOf(nextD ? nextD.branch_tg : curD.branch_tg)]);
  extra.push({ h: "앞으로 10년", head: nextD ? nextD.age + "세~ · " + nextD.kor : "이어지는 흐름", p: fb.join(" ") });

  /* ---------- 대운 로드맵 ---------- */
  extra.push({
    h: "대운 로드맵", head: cnt >= 3 ? "지금 · 다음 · 그다음" : (cnt === 2 ? "지금 · 다음" : "지금"),
    p: (cnt >= 3
      ? "지금 지나는 10년과 앞으로 두 10년은 한 세트로 봐야 합니다. 어느 구간에 무엇을 준비해 두느냐가 10년 뒤의 자리를 정합니다. "
      : (cnt === 2
        ? "지금 지나는 10년과 다음 10년은 한 세트로 봐야 합니다. 어느 구간에 무엇을 준비해 두느냐가 10년 뒤의 자리를 정합니다. "
        : "지금 지나는 10년 하나가 남은 구간의 중심입니다. "
      ))
      + "앞 5년과 뒤 5년의 기운이 다르니, 같은 10년 안에서도 시기를 나눠 보세요."
  });

  var usedStem = {}, usedBranch = {}, usedPrep = {};
  for (var k = 0; k < 3; k++) {
    var it = items[i0 + k];
    if (!it) break;
    var g1 = groupOf(it.stem_tg), g2 = groupOf(it.branch_tg);
    extra.push({
      h: k === 0 ? "지금 대운" : (k === 1 ? "다음 대운" : "그다음 대운"),
      head: it.hanja + " · " + it.age + "세 (" + it.start_year + "~" + it.end_year + ")",
      p: it.age + "세부터 " + it.end_year + "년까지 이어지는 " + it.kor + "(" + it.hanja + ") 대운입니다. 앞 5년은 " + tgEasy(it.stem_tg) + " 쪽입니다. "
        + pickFresh(PAID.daeunStem[g1], usedStem, g1) + " 뒤 5년은 " + tgEasy(it.branch_tg) + " 쪽입니다. "
        + pickFresh(PAID.daeunBranch[g2], usedBranch, g2) + " " + pickFresh(PAID.daeunPrep[g2], usedPrep, g2)
    });
  }

  /* 인생 전환기 */
  var pts = [];
  var seen = {};
  function pushPt(year, text) {
    if (!year || seen[year]) return;
    seen[year] = 1;
    pts.push({ k: year + "년", v: text });
  }
  for (var k2 = 1; k2 <= 2; k2++) {
    var nx = items[i0 + k2];
    if (nx) pushPt(nx.start_year, "이 해에 10년 흐름이 '" + nx.kor + "'로 바뀝니다. 바뀌는 앞뒤 2년은 환경이 실제로 흔들립니다(이사·이직·가족의 변화). 그 전 해에 현금과 사람을 정리해 두면 새 흐름을 가볍게 맞습니다.");
  }
  var dayBranch = c.pillars.filter(function (p) { return p.label === "일"; })[0].branch;
  c.seun.forEach(function (x) {
    if (hasPair(CHUNG, dayBranch, x.branch)) {
      pushPt(x.year, x.year + "년에는 그해 기운 " + x.branch + "이 내 사주의 일지 " + dayBranch + "와 정면으로 부딪힙니다. 몸과 가까운 관계에서 변수가 생기기 쉬운 해라, 큰 계약과 이사는 시기를 한 번 더 보고 건강검진을 미루지 마세요.");
    }
  });
  var dom = dominantGroup(groups);
  c.seun.forEach(function (x) {
    if (groupOf(x.stem_tg) === dom || groupOf(x.branch_tg) === dom) {
      pushPt(x.year, x.year + "년 " + x.hanja + "년은 " + GROUP_EASY[groupOf(x.stem_tg)] + "·" + GROUP_EASY[groupOf(x.branch_tg)] + " 기운이 들어와, 내 중심인 " + GROUP_EASY[dom] + " 기운이 다시 힘을 받습니다. 미뤄 둔 결정을 이 해에 하면 힘이 붙습니다.");
    }
  });
  pts.sort(function (a, b) { return parseInt(a.k, 10) - parseInt(b.k, 10); });
  pts = pts.filter(function (p) { return parseInt(p.k, 10) >= minYear2; });
  if (!pts.length) {
    pts.push({ k: c.centerYear + "년", v: "내 사주와 흐름이 크게 부딪히는 해는 앞으로 5년 안에 없습니다. 이런 시기는 무리하게 판을 바꾸기보다 지금 하는 일을 10년 단위로 키우는 데 쓰면 좋습니다." });
  }
  extra.push({ h: "인생 전환기", head: "짚어야 할 시기", list: pts.slice(0, 4) });

  /* 시기별 실행 조언 */
  var ratio = c.strength === "신강" ? 25 : (c.strength === "신약" ? 15 : 20);
  var pN = countTg(c, "편재"), jN = countTg(c, "정재");
  var careerYears = c.seun.filter(function (x) { return x.year >= minYear2 && (isCareerTg(x.stem_tg) || isCareerTg(x.branch_tg)); }).map(function (x) { return x.year; });
  var orgKey = paidOrgKey(groups);
  var spouseGroup = c.gender === "male" ? "재성" : "관성";

  extra.push({
    h: "시기별 실행 — 재물", head: "지금 할 수 있는 세 가지",
    list: [
      { k: "첫째", v: "월급 받은 다음 날, 수입의 " + ratio + "%를 자동이체로 별도 계좌에 넣으세요. 이 사주는 남는 돈을 모으는 방식보다 떼어 두는 방식이 맞습니다." },
      { k: "둘째", v: groups.재성 === 0
        ? "내 재주로 만든 결과물 하나를 유료로 내놓을 날짜를 정하세요. 이 사주는 그 한 번이 수입의 성질을 바꿉니다."
        : "지금 받는 단가를 10% 올려 제안해 보세요. 거절당해도 잃는 것은 없고, 한 번 오르면 그 단가가 새 기준이 됩니다." },
      { k: "셋째", v: "고정 지출을 한 달에 한 번 점검하세요. 쓰지 않는 구독과 중복 보험을 정리하는 것만으로 1년에 목돈이 남습니다." }
    ]
  });
  extra.push({
    h: "시기별 실행 — 일", head: senior2 ? "지금 할 수 있는 세 가지" : "올해 안에",
    list: senior2 ? [
      { k: "첫째", v: "하던 일의 인수인계와 서류를 정리해 두세요. 정리해 둔 사람이 마지막까지 존중받고, 몸도 가벼워집니다." },
      { k: "둘째", v: "아는 것을 가르치는 자리(강의·자문·후배 조언)를 한 달에 한 번 잡으세요. 이 사주는 나눌수록 믿음이 남습니다." },
      { k: "셋째", v: careerYears.length
        ? "새 일은 " + careerYears.join("·") + "년처럼 책임의 기운이 들어오는 해에만, 몸이 허락하는 범위에서 맡으세요."
        : "새 일은 몸이 허락하는 범위에서만 맡고, 하던 일을 매듭짓는 데 시간을 쓰세요." }
    ] : [
      { k: "첫째", v: orgKey === "org"
        ? "성과를 숫자로 정리해 한 달에 한 번 위에 보고하세요. 이 사주는 실력보다 보고에서 자리가 갈립니다."
        : "내 이름으로 된 결과물 세 개를 한곳에 모아 보여 줄 수 있게 정리하세요. 말로 설명하는 것보다 모아 놓은 것이 강합니다." },
      { k: "둘째", v: careerYears.length
        ? "이직과 자리 이동은 " + careerYears.join("·") + "년으로 잡으세요. 그 전까지는 지금 자리에서 실적과 자격을 쌓으면 됩니다."
        : "지금은 자리를 옮기는 해가 아닙니다. 한 자리에서 실적과 자격을 쌓고, 10년 흐름이 바뀌는 해를 기준으로 움직이세요." },
      { k: "셋째", v: "하는 일을 돈이 되는 일과 아닌 일로 나눠 적고, 아닌 일은 줄이거나 맡기세요. 지금 구간에는 " + GROUP_EASY[groupOf(curD.branch_tg)] + " 쪽 일이 값을 받습니다." }
    ]
  });
  extra.push({
    h: "시기별 실행 — 관계", head: "오래 가게 하는 세 가지",
    list: [
      { k: "첫째", v: "다툰 날 안에 먼저 말을 거세요. 이 사주는 미루면 서운함이 쌓여 관계가 오래 갑니다." },
      { k: "둘째", v: "좋다는 말을 한 달에 세 번은 소리 내어 하세요. 마음에 두는 것으로는 전달되지 않습니다." },
      { k: "셋째", v: groups[spouseGroup] === 0
        ? "한 달에 한 번은 소개와 모임 자리를 잡으세요. 이 사주는 기다리는 쪽보다 만드는 쪽이 인연이 빠릅니다."
        : "둘만의 정해진 시간을 요일에 박아 두세요. 바쁠수록 그 시간이 관계를 지킵니다." }
    ]
  });

  var all = A.blocks.concat(extra);
  return {
    teaser: "정밀 풀이는 금전·직업 운 전체에 과거 되짚기와 지금 이 자리, 앞으로 10년의 대운 로드맵과 실행 조언을 더한 풀이입니다.",
    teaserAlways: true,
    blocks: all
  };
}

