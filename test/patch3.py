# -*- coding: utf-8 -*-
"""3단계: 중복·조사·문장 다듬기 + 오늘/띠별/궁합 화면 문구."""
import io
import sys

P = "index.html"
s = io.open(P, encoding="utf-8").read()
n = 0


def rep(old, new):
    global s, n
    if old not in s:
        print("MISS:", old.splitlines()[0][:80])
        sys.exit(1)
    s = s.replace(old, new, 1)
    n += 1


# --- 월별 덧붙임을 달마다 다르게 (한자 → 한글 독음 + 달 이름) ---
rep(
    '''    if (clash.length) extra = " 내 사주의 " + clash[0].label + "지 " + clash[0].branch + "와 부딪히는 달이라 일정이 흔들릴 수 있으니 약속 시간을 두 번 확인하세요.";
    else if (hap.length) extra = " 내 사주의 " + hap[0].label + "지 " + hap[0].branch + "와 잘 맞물려 사람을 통해 풀립니다.";
    else if (isMoneyTg(branchTg)) extra = " 돈이 오가는 달이라 들어온 것은 그대로 두지 말고 옮기세요.";''',
    '''    if (clash.length) extra = " " + mm + "월은 내 사주의 " + clash[0].label + "지 " + josa(branchKor(clash[0].branch), "과와") + " 부딪히는 달이라 일정이 흔들릴 수 있으니 약속 시간을 두 번 확인하세요.";
    else if (hap.length) extra = " " + mm + "월은 내 사주의 " + hap[0].label + "지 " + josa(branchKor(hap[0].branch), "과와") + " 잘 맞물려 사람을 통해 일이 풀립니다.";
    else if (isMoneyTg(branchTg)) extra = " " + mm + "월은 돈이 오가는 달이라 들어온 것은 그대로 두지 말고 옮기세요.";''',
)

rep(
    '''    "계약과 서류에 틀이 생기기 쉬운 달입니다. 서명 전에 한 번 더 읽으세요.",''',
    '''    "계약과 서류에 틀이 생기기 쉬운 달입니다. 서명 전에 문장 하나하나를 다시 확인하세요.",''',
)

# --- 인생 전환기: 연도를 문장 안에, 항목마다 한 문장 ---
rep(
    '''    if (nx) pushPt(nx.start_year, "이 해에 10년 흐름이 '" + nx.kor + "'로 바뀝니다. 바뀌는 앞뒤 2년은 환경이 실제로 흔들립니다(이사·이직·가족의 변화). 그 전 해에 현금과 사람을 정리해 두면 새 흐름을 가볍게 맞습니다.");''',
    '''    if (nx) pushPt(nx.start_year, nx.start_year + "년에 10년 흐름이 '" + nx.kor + "'로 바뀌고, 바뀌는 앞뒤 2년은 환경이 실제로 흔들리니(이사·이직·가족의 변화) 그 전 해에 현금과 사람을 정리해 두면 새 흐름을 가볍게 맞습니다.");''',
)
rep(
    '''      pushPt(x.year, x.year + "년에는 그해 기운 " + x.branch + "이 내 사주의 일지 " + dayBranch + "와 정면으로 부딪힙니다. 몸과 가까운 관계에서 변수가 생기기 쉬운 해라, 큰 계약과 이사는 시기를 한 번 더 보고 건강검진을 미루지 마세요.");''',
    '''      pushPt(x.year, x.year + "년에는 그해 기운 " + x.branch + "이 내 사주의 일지 " + dayBranch + "와 정면으로 부딪히고, 몸과 가까운 관계에서 변수가 생기기 쉬우니 큰 계약과 이사는 시기를 한 번 더 보고 건강검진을 미루지 마세요.");''',
)
rep(
    '''  var dom = dominantGroup(groups);
  c.seun.forEach(function (x) {
    if (groupOf(x.stem_tg) === dom || groupOf(x.branch_tg) === dom) {
      pushPt(x.year, x.year + "년 " + x.hanja + "년은 " + GROUP_EASY[groupOf(x.stem_tg)] + "·" + GROUP_EASY[groupOf(x.branch_tg)] + " 기운이 들어와, 내 중심인 " + GROUP_EASY[dom] + " 기운이 다시 힘을 받습니다. 미뤄 둔 결정을 이 해에 하면 힘이 붙습니다.");
    }
  });''',
    '''  var dom = dominantGroup(groups), domHits = 0;
  c.seun.forEach(function (x) {
    if (groupOf(x.stem_tg) === dom || groupOf(x.branch_tg) === dom) {
      domHits++;
      var domBody = (domHits - 1) % 3 === 0
        ? x.year + "년 " + x.hanja + "년은 " + GROUP_EASY[groupOf(x.stem_tg)] + "·" + GROUP_EASY[groupOf(x.branch_tg)] + " 기운이 들어와 내 중심인 " + GROUP_EASY[dom] + " 기운이 다시 힘을 받으니, 미뤄 둔 결정을 그해에 하면 힘이 붙습니다."
        : ((domHits - 1) % 3 === 1
          ? x.year + "년 " + x.hanja + "년에도 " + GROUP_EASY[dom] + " 기운이 한 번 더 힘을 받는 해입니다. 앞 해에 정한 일을 그해에 마무리하면 오래 남습니다."
          : x.year + "년 " + x.hanja + "년에는 " + GROUP_EASY[dom] + " 기운이 다시 살아납니다. 사람을 만나고 부탁하기 좋은 해이니 미뤄 둔 연락을 그때 꺼내세요.");
      pushPt(x.year, domBody);
    }
  });''',
)

# --- paid: 올해 저축·투자 / 세운 head 중복 제거 ---
rep(
    '''  blocks.push({ h: "올해 저축·투자", head: seunCur.year + "년 · " + GROUP_EASY[groupOf(seunCur.stem_tg)] + "·" + GROUP_EASY[groupOf(seunCur.branch_tg)], p: savings });''',
    '''  blocks.push({ h: "올해 저축·투자", head: seunCur.year + "년 · " + groupHead(seunCur.stem_tg, seunCur.branch_tg), p: savings });''',
)
rep(
    '''  blocks.push({ h: seunCur.year + "년 세운", head: seunCur.kor + "년 · " + GROUP_EASY[groupOf(seunCur.stem_tg)] + "·" + GROUP_EASY[groupOf(seunCur.branch_tg)], p: seunP });''',
    '''  blocks.push({ h: seunCur.year + "년 세운", head: seunCur.kor + "년 · " + groupHead(seunCur.stem_tg, seunCur.branch_tg), p: seunP });''',
)

# --- paid: 지금 이 자리 문장 ---
rep(
    '''  pn.push("지금은 '" + curD.kor + "' " + curD.age + "세부터 " + curD.end_year + "년까지의 10년 안에 있습니다. 앞 5년은 " + tgEasy(curD.stem_tg) + " 쪽, 나머지 5년은 " + tgEasy(curD.branch_tg) + " 쪽이 앞섭니다.");''',
    '''  pn.push("지금은 '" + curD.kor + "' 10년, " + curD.age + "세부터 " + curD.end_year + "년까지의 구간 안에 있습니다. 앞 5년은 " + tgEasy(curD.stem_tg) + " 쪽, 나머지 5년은 " + tgEasy(curD.branch_tg) + " 쪽이 앞섭니다.");''',
)
rep(
    '''  pn.push("올해(" + seunNow.year + "년)는 " + seunNow.kor + "년으로 " + GROUP_EASY[groupOf(seunNow.stem_tg)] + "과 " + GROUP_EASY[groupOf(seunNow.branch_tg)] + "이 겹칩니다. 이 해에 정한 하나가 다음 10년의 방향을 정하니, 미룰 일과 지금 할 일을 종이에 나눠 적으세요.");''',
    '''  pn.push("올해(" + seunNow.year + "년)는 " + seunNow.kor + "년으로 " + tgTogether(seunNow.stem_tg, seunNow.branch_tg) + " 이 해에 정한 하나가 다음 10년의 방향을 정하니, 미룰 일과 지금 할 일을 종이에 나눠 적으세요.");''',
)

# --- paid: 앞으로 10년 '정해'로 ---
rep(
    '''    fb.push("그다음은 '" + nextD2.kor + "'으로 " + nextD2.age + "세(" + nextD2.start_year + "~" + nextD2.end_year + "년)부터이고, 이때는 " + GROUP_EASY[groupOf(nextD2.branch_tg)] + " 쪽 일이 중심이 됩니다.");''',
    '''    fb.push("그다음은 '" + nextD2.kor + "'" + josaSuffix(nextD2.kor, "으로", "로") + " " + nextD2.age + "세(" + nextD2.start_year + "~" + nextD2.end_year + "년)부터이고, 이때는 " + GROUP_EASY[groupOf(nextD2.branch_tg)] + " 쪽 일이 중심이 됩니다.");''',
)

# --- paid: 생활 조언 문장 시작 ---
rep(
    '''    p: PAID.habit[weakest] + " " + ELEM_KOR[weakest] + " 기운은 색으로는 "''',
    '''    p: "가장 좋은 습관은 " + PAID.habit[weakest] + " " + ELEM_KOR[weakest] + " 기운은 색으로는 "''',
)

# --- 띠별 상세: 천간합 설명 ---
rep(
    '''        body += " 출생연도의 천간 " + STEMS[ys] + "과 오늘 일진 " + t.stem
          + "이 천간합(" + hap[2] + ")을 이뤄, 사람과 일이 부드럽게 엮입니다.";''',
    '''        body += " 태어난 해의 기운과 오늘 기운이 잘 맞물려(천간합) 사람과 일이 부드럽게 엮입니다.";''',
)
rep(
    '''        if (isMoneyTg(g)) body += " 다만 띠가 오늘 " + ZREL[rk].label + "을 맞아 돈이 보여도 손대지 않는 편이 안전합니다.";
        else if (isCareerTg(g)) body += " 다만 " + ZREL[rk].label + "이 있는 날이라 서류와 계약은 한 번 더 확인하세요.";
        else if (isOutputTg(g)) body += " 다만 " + ZREL[rk].label + "이 있는 날이라 말과 글이 오해를 사지 않게 다듬으세요.";''',
    '''        if (isMoneyTg(g)) body += " 다만 오늘은 " + ZREL[rk].label + " 날이라 돈이 보여도 손대지 않는 편이 안전합니다.";
        else if (isCareerTg(g)) body += " 다만 오늘은 " + ZREL[rk].label + " 날이라 서류와 계약은 한 번 더 확인하세요.";
        else if (isOutputTg(g)) body += " 다만 오늘은 " + ZREL[rk].label + " 날이라 말과 글이 오해를 사지 않게 다듬으세요.";''',
)

# --- 오늘의 운세: 관계 설명 ---
rep(
    '''  rel.hap.slice(0, 2).forEach(function (x) { relParts.push("오늘 일진이 " + x + " 육합을 이뤄 일이 부드럽게 풀립니다."); });
  rel.sam.forEach(function (x) { relParts.push("오늘 일진이 " + x + "을 이뤄 기운이 크게 살아납니다."); });
  rel.chung.slice(0, 2).forEach(function (x) { relParts.push("오늘 일진이 " + x + " 충이라 예상 밖의 변수와 감정 기복이 생기기 쉽습니다."); });
  rel.hyeong.slice(0, 2).forEach(function (x) { relParts.push("오늘 일진이 " + x + " 형이라 말이 꼬이거나 잔소리가 오가기 쉽습니다."); });
  if (!relParts.length) relParts.push("오늘은 원국과 특별히 부딪히거나 엮이는 지지가 없어 담백하게 흘러갑니다.");''',
    '''  rel.hap.slice(0, 2).forEach(function (x) { relParts.push("오늘 기운이 내 사주의 " + x + "와 잘 맞물려 일이 부드럽게 풀립니다."); });
  rel.sam.forEach(function (x) { relParts.push("오늘 기운이 내 사주의 " + x + "와 크게 뭉쳐 힘이 살아납니다."); });
  rel.chung.slice(0, 2).forEach(function (x) { relParts.push("오늘 기운이 내 사주의 " + x + "와 부딪혀 예상 밖의 변수와 감정 기복이 생기기 쉽습니다."); });
  rel.hyeong.slice(0, 2).forEach(function (x) { relParts.push("오늘 기운이 내 사주의 " + x + "와 걸려 말이 꼬이거나 잔소리가 오가기 쉽습니다."); });
  if (!relParts.length) relParts.push("오늘은 내 사주와 특별히 부딪히거나 엮이는 자리가 없어 담백하게 흘러갑니다.");''',
)
rep(
    '''  var healthText = tgS.health + " " + (ctrl ? "오늘 지지 기운이 내 일간을 극해 컨디션이 처지기 쉬우니 무리하지 마세요." : (gen ? "오늘 기운이 나를 생해 주어 회복이 빠릅니다." : ""));''',
    '''  var healthText = tgS.health + " " + (ctrl ? "오늘 기운이 나를 누르는 날이라 컨디션이 처지기 쉬우니 무리하지 마세요." : (gen ? "오늘 기운이 나를 밀어 줘서 회복이 빠릅니다." : ""));''',
)
rep(
    '''      note: "내 사주에서 " + (chart.strength === "신강" ? "기운을 흘려보내는" : "부족한 기운을 채우는") + " " + luckyElem + " 기운이 오늘의 행운처입니다."''',
    '''      note: "내 사주에서 " + (chart.strength === "신강" ? "기운을 흘려보내는" : "부족한 기운을 채우는") + " " + ELEM_KOR[luckyElem] + "(" + luckyElem + ") 기운이 오늘의 행운처입니다."''',
)
rep(
    '''    $("today-jin").innerHTML = t.dateLabel + " · 오늘 일진은 <b>" + t.dayPillar.hanja + "(" + t.dayPillar.kor + ")</b>입니다. "
      + "내 일간 " + c.day_master.stem + " 기준으로 천간은 <b>" + t.stemTg + "</b>, 지지는 <b>" + t.branchTg + "</b> 기운이 들어옵니다.";''',
    '''    $("today-jin").innerHTML = t.dateLabel + " · 오늘의 기운(일진)은 <b>" + t.dayPillar.hanja + "(" + t.dayPillar.kor + ")</b>입니다. "
      + "내 중심 기운 " + c.day_master.stem + "을 기준으로 하늘 쪽은 <b>" + tgEasy(t.stemTg) + "</b>, 땅 쪽은 <b>" + tgEasy(t.branchTg) + "</b> 기운이 들어옵니다.";''',
)

# --- 궁합 화면 문구 ---
rep(
    '''    r.rel.hap.forEach(function (x) { relLines.push("✓ " + x + " 육합"); });
    r.rel.sam.forEach(function (x) { relLines.push("✓ " + x); });
    r.rel.chung.forEach(function (x) { relLines.push("! " + x + " 충"); });
    r.rel.hyeong.forEach(function (x) { relLines.push("! " + x + " 형"); });''',
    '''    r.rel.hap.forEach(function (x) { relLines.push("✓ " + x + " 잘 맞물림"); });
    r.rel.sam.forEach(function (x) { relLines.push("✓ " + x + " 힘이 뭉침"); });
    r.rel.chung.forEach(function (x) { relLines.push("! " + x + " 부딪힘"); });
    r.rel.hyeong.forEach(function (x) { relLines.push("! " + x + " 걸림"); });''',
)
rep(
    '''      : '<p class="small">두 사주 사이에 특별한 합이나 충이 없습니다. 담백하고 편안한 조합입니다.</p>';''',
    '''      : '<p class="small">두 사주 사이에 특별히 맞물리거나 부딪히는 자리가 없습니다. 담백하고 편안한 조합입니다.</p>';''',
)
rep(
    '''    var compTxt = "내 오행 " + ELEM_CYCLE.map(function (e) { return e + a.elements[e]; }).join(" ")''',
    '''    var compTxt = "내 기운 " + ELEM_CYCLE.map(function (e) { return ELEM_KOR[e] + a.elements[e]; }).join(" ")''',
)
rep(
    '''      + " · 상대 오행 " + ELEM_CYCLE.map(function (e) { return e + b.elements[e]; }).join(" ") + ". ";''',
    '''      + " · 상대 기운 " + ELEM_CYCLE.map(function (e) { return ELEM_KOR[e] + b.elements[e]; }).join(" ") + ". ";''',
)

io.open(P, "w", encoding="utf-8").write(s)
print("patch3 ok:", n)
