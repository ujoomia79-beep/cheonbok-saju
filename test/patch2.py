# -*- coding: utf-8 -*-
"""2단계: 무료 카드(buildReading/buildDetail), 신년운세, 3단 해석, 렌더·HTML·CSS."""
import io
import sys

P = "index.html"
s = io.open(P, encoding="utf-8").read()
n = 0


def rep(old, new):
    global s, n
    if old not in s:
        print("MISS:", old.splitlines()[0][:70])
        sys.exit(1)
    s = s.replace(old, new, 1)
    n += 1


# ---------- buildReading ----------
rep(
    '''  var lines = [];
  lines.push({ title: "일간", head: dm.stem + "(" + (dm.yang ? "양" : "음") + ") · " + name, body: text });
  lines.push({ title: "기운의 세기", head: chart.strength, body: STRENGTH_TEXT[chart.strength] });

  var elemBody = [];
  if (missing.length) elemBody.push(ELEM_MISSING[missing[0]]);
  if (heavy.length) elemBody.push(ELEM_MAX[heavy[0]]);
  if (!elemBody.length) elemBody.push("오행이 고르게 퍼져 있어 어느 하나 크게 흔들리는 자리가 적습니다.");
  lines.push({
    title: "오행",
    head: Object.entries(elems).map(function (x) { return x[0] + x[1]; }).join(" "),
    body: elemBody.join(" ")
  });

  var groups = groupCounts(tg);
  var tgTexts = top.slice(0, 3).map(function (x) {
    return x[0] + "(" + TEN_GOD_INFO[x[0]][0] + ") " + x[1] + "개 — " + TEN_GOD_INFO[x[0]][1];
  });
  if (groups.관성 >= 2 && chart.strength !== "신강") {
    tgTexts.push("관성이 강한데 일간이 무거운 편은 아니라서, 압박과 책임을 혼자 다 받아내면 금방 지칩니다. 일을 나눠 맡길 사람과 규칙을 먼저 만들어 두는 쪽이 오래 갑니다.");
  }
  if (groups.식상 >= 2) {
    tgTexts.push("식상이 두 개라 표현력이 좋습니다. 말·글·콘텐츠로 꺼내 보이는 일이 결국 재물이 됩니다.");
  }
  lines.push({
    title: "십신",
    head: Object.entries(groups).filter(function (x) { return x[1] > 0; })
      .map(function (x) { return x[0] + x[1]; }).join(" · "),
    body: tgTexts.join(" ")
  });

  var curD = currentDaeun(chart);
  lines.push({
    title: "현재 대운",
    head: curD.hanja + "(" + curD.kor + ") · " + curD.age + "세~ (" + curD.start_year + "~" + curD.end_year + ")",
    body: "지금은 10년 주기로 " + curD.kor + "(" + curD.stem_tg + "·" + curD.branch_tg + ") 대운을 지나는 중입니다. 전반 5년은 "
      + curD.stem_tg + "(" + TEN_GOD_INFO[curD.stem_tg][0] + "), 후반 5년은 "
      + curD.branch_tg + "(" + TEN_GOD_INFO[curD.branch_tg][0] + ") 기운이 앞섭니다. "
      + TEN_GOD_INFO[curD.branch_tg][1]
  });

  var seunCur = chart.seun.find(function (x) { return x.year === chart.centerYear; }) || chart.seun[1];
  var clashes = chart.pillars.filter(function (p) {
    return p.branch === "子" && seunCur.branch === "午";
  }).map(function (p) { return p.label; });
  var sTexts = [seunCur.year + "년은 " + seunCur.kor + "(" + seunCur.hanja + ")년으로 " + seunCur.stem_tg + "·" + seunCur.branch_tg + "의 해입니다."];
  if (clashes.length) {
    sTexts.push("세운의 오(午)가 " + clashes.join(", ") + "주의 자(子)와 정면으로 부딪혀(子午沖), 이사·이직·거처 변경처럼 자리를 옮기는 일이 생기기 쉽습니다.");
  }
  lines.push({ title: seunCur.year + "년 세운", head: seunCur.kor + "년 · " + seunCur.stem_tg + "·" + seunCur.branch_tg, body: sTexts.join(" ") });

  var curMonth = new Date().getMonth() + 1;
  var wolCur = chart.wolun.find(function (w) { return w.month === curMonth; }) || chart.wolun[0];
  lines.push({
    title: curMonth + "월 월운",
    head: wolCur.hanja + "(" + wolCur.kor + ")월 · " + wolCur.stem_tg + "·" + wolCur.branch_tg,
    body: "이번 달은 " + wolCur.kor + "월로, " + wolCur.stem_tg + "(" + TEN_GOD_INFO[wolCur.stem_tg][0] + ")과 "
      + wolCur.branch_tg + "(" + TEN_GOD_INFO[wolCur.branch_tg][0] + ") 기운이 함께 들어옵니다."
  });
  return lines;
}''',
    '''  var lines = [];
  lines.push({ title: "일간", head: dm.stem + "(" + (dm.yang ? "양" : "음") + ") · " + name, body: text });
  lines.push({
    title: "기운의 세기",
    head: STRENGTH_HEAD[chart.strength],
    body: STRENGTH_TEXT[chart.strength]
  });

  var elemBody = ["나무(목)·불(화)·흙(토)·쇠(금)·물(수) 다섯 기운이 내 사주에 몇 개씩 있는지 봅니다."];
  if (missing.length) elemBody.push(ELEM_MISSING[missing[0]]);
  if (heavy.length) elemBody.push(ELEM_MAX[heavy[0]]);
  if (!missing.length && !heavy.length) elemBody.push("다섯 기운이 고르게 퍼져 있어 크게 흔들리는 자리가 적습니다.");
  lines.push({
    title: "오행",
    head: Object.entries(elems).map(function (x) { return x[0] + x[1]; }).join(" "),
    body: elemBody.join(" ")
  });

  var groups = groupCounts(tg);
  var tgTexts = ["사주에는 열 가지 성질(십신)이 있습니다. 어떤 성질이 많은지가 성격과 돈·일의 방식을 정합니다."];
  top.slice(0, 3).forEach(function (x) {
    tgTexts.push(TEN_GOD_INFO[x[0]][0] + "(" + x[0] + ") " + x[1] + "개 — " + TEN_GOD_INFO[x[0]][1]);
  });
  if (groups.관성 >= 2 && chart.strength !== "신강") {
    tgTexts.push("책임지는 기운(관성)이 두 개 넘는데 내 기운은 센 편이 아닙니다. 압박을 혼자 다 받으면 금방 지칩니다. 일을 나눠 맡길 사람과 규칙을 먼저 만들어 두세요.");
  }
  if (groups.식상 >= 2) {
    tgTexts.push("내 것을 꺼내 보이는 기운(식상)이 두 개 넘습니다. 표현이 좋아 말·글·영상으로 꺼내 보이는 일이 결국 돈이 됩니다.");
  }
  lines.push({
    title: "십신",
    head: Object.entries(groups).filter(function (x) { return x[1] > 0; })
      .map(function (x) { return GROUP_EASY[x[0]] + x[1]; }).join(" · "),
    body: tgTexts.join(" ")
  });

  var curD = currentDaeun(chart);
  lines.push({
    title: "현재 대운",
    head: curD.hanja + "(" + curD.kor + ") · " + curD.age + "세~ (" + curD.start_year + "~" + curD.end_year + ")",
    body: "10년마다 바뀌는 큰 흐름(대운)이 지금 '" + curD.kor + "'인 때입니다. " + curD.age + "세부터 " + (curD.age + 9) + "세까지, "
      + curD.start_year + "년부터 " + curD.end_year + "년까지입니다. 앞 5년은 " + tgEasy(curD.stem_tg) + " 쪽이, 뒤 5년은 "
      + tgEasy(curD.branch_tg) + " 쪽이 앞섭니다. 뒤 5년에 하는 일의 방향을 잡을 때는 이 뒷부분 기운을 기준으로 보세요."
  });

  var seunCur = chart.seun.find(function (x) { return x.year === chart.centerYear; }) || chart.seun[1];
  var clashes = chart.pillars.filter(function (p) {
    return hasPair(CHUNG, p.branch, seunCur.branch);
  }).map(function (p) { return p.label; });
  var sTexts = [seunCur.year + "년은 " + seunCur.kor + "(" + seunCur.hanja + ")년입니다. 1년 흐름(세운)으로 보면 " + tgTogether(seunCur.stem_tg, seunCur.branch_tg)];
  if (clashes.length) {
    sTexts.push("세운의 " + seunCur.branch + " 기운이 " + clashes.join(", ") + "지와 정면으로 부딪힙니다. 이사·이직처럼 자리를 옮기는 일이 생기기 쉽습니다.");
  }
  lines.push({ title: seunCur.year + "년 세운", head: seunCur.kor + "년 · " + groupHead(seunCur.stem_tg, seunCur.branch_tg), body: sTexts.join(" ") });

  var curMonth = new Date().getMonth() + 1;
  var wolCur = chart.wolun.find(function (w) { return w.month === curMonth; }) || chart.wolun[0];
  lines.push({
    title: curMonth + "월 월운",
    head: wolCur.kor + "월 · " + GROUP_EASY[groupOf(wolCur.stem_tg)] + "·" + GROUP_EASY[groupOf(wolCur.branch_tg)],
    body: "이번 달은 " + wolCur.kor + "월입니다. 한 달 흐름(월운)은 " + tgTogether(wolCur.stem_tg, wolCur.branch_tg, "달")
  });
  return lines;
}''',
)

# ---------- buildDetail: 성격·재물운·직업·연애 ----------
rep(
    '''/* ---------- 풀이: 상세 5종 ---------- */
function buildDetail(c) {
  var dm = c.day_master, e = c.elements;
  var groups = groupCounts(c.ten_gods);
  var dom = dominantGroup(groups);
  var dayP = c.pillars.filter(function (p) { return p.label === "일"; })[0];
  var missing = ELEM_CYCLE.filter(function (x) { return e[x] === 0; });
  var heavy = ELEM_CYCLE.filter(function (x) { return e[x] >= 3; });
  var heavyTop = ELEM_CYCLE.slice().sort(function (a, b) { return e[b] - e[a]; })[0];
  var cur = currentDaeun(c);
  var out = [];

  // 성격
  var p1 = [STEM_INFO[dm.stem][1], DOMINANT_TEXT[dom], STRENGTH_TEXT[c.strength]];
  p1.push("속마음의 자리인 일지(배우자궁)는 " + dayP.branch + "(" + BRANCH_KOR[dayP.b] + ") — " + BRANCH_INFO[dayP.branch]);
  if (e[heavyTop] >= 3) p1.push(ELEM_MAX[heavyTop]);
  if (missing.length) p1.push(ELEM_MISSING[missing[0]]);
  out.push({ title: "성격", head: dom + " 중심 · " + c.strength, body: p1.join(" ") });

  // 재물운
  var moneyCnt = groups.재성, outCnt = groups.식상;
  var pN = c.ten_gods.filter(function (g) { return g === "편재"; }).length;
  var jN = c.ten_gods.filter(function (g) { return g === "정재"; }).length;
  var moneyElem = ELEM_CYCLE[(ELEM_CYCLE.indexOf(dm.element) + 2) % 5];
  var dMoney = isMoneyTg(cur.stem_tg) || isMoneyTg(cur.branch_tg);
  var m = [];
  if (moneyCnt === 0) {
    m.push("원국에 재성이 거의 없습니다. 돈이 저절로 쌓이는 구조가 아니라, 내 재주(식상)를 결과물로 바꾸는 과정을 거쳐야 재물이 붙는 사주입니다.");
  } else if (moneyCnt >= 3) {
    m.push("재성이 " + moneyCnt + "개로 재물 그릇은 큰 편입니다. 돈이 오가는 자리에 인연이 많고 기회가 여러 번 찾아옵니다.");
  } else {
    m.push("재성이 " + moneyCnt + "개로 벌고 지키는 균형이 잡혀 있습니다. 크게 벌어 크게 쓰기보다 한 번에 하나씩 쌓는 방식이 맞습니다.");
  }
  if (pN > jN && pN > 0) m.push("편재가 더 강해 여러 곳에서 들어오는 구조(부업·영업·사업)에 강합니다. 다만 들어온 만큼 나가기 쉬워 통장을 나눠 두세요.");
  else if (jN > 0) m.push("정재가 강해 한 곳에서 꾸준히 쌓는 힘이 좋습니다. 급여·고정 수입 관리에 유리합니다.");
  if (outCnt >= 2) m.push("식상이 " + outCnt + "개로 내 재주가 돈이 되는 통로가 열려 있습니다. 콘텐츠·기술·서비스로 결과물을 만드는 일이 재물의 핵심입니다.");
  if (c.strength === "신약" && moneyCnt >= 2) m.push("다만 신약한데 재성이 많아 돈은 보이는데 감당이 벅찬 구조입니다. 버는 것보다 지키는 장치(자동이체·통장 분리)를 먼저 만드세요.");
  m.push(moneyCnt > 0
    ? "재물의 바탕인 " + moneyElem + " 기운을 살리는 것이 열쇠입니다. 수입의 20%는 손대지 않는 계좌로 옮기는 규칙 하나면 이 사주의 재물은 훨씬 단단해집니다."
    : "이 사주의 재물은 " + moneyElem + " 기운을 쓰는 일(" + ELEM_CAREER[moneyElem] + ")과 연결될 때 잘 붙습니다. 월급일 다음 날 자동이체로 20%를 떼어 두는 습관부터 시작하세요.");
  m.push(dMoney
    ? "지금 대운(" + cur.hanja + ")에 재성이 들어와 있어 10년 중 재물이 움직이는 구간입니다. 벌어 둔 돈을 자산으로 바꾸기 좋습니다."
    : "지금 대운(" + cur.hanja + ")은 재성 운이 아니라 본업과 저축으로 힘을 모으는 구간입니다. 큰 투자보다 현금을 지키세요.");
  out.push({ title: "재물운", head: moneyCnt === 0 ? "재성 없음" : ("재성 " + moneyCnt + " · " + (pN > jN ? "편재형" : "정재형")), body: m.join(" ") });

  // 직업·적성
  var fits = [];
  if (groups.관성 >= 2) fits.push("조직·공직·관리·대기업처럼 규칙과 직급이 있는 자리");
  if (groups.식상 >= 2) fits.push("콘텐츠·기술·강의·요리처럼 내 재주를 결과물로 내는 일");
  if (groups.인성 >= 2) fits.push("연구·교육·자격직·기획처럼 파고들어 전문성이 쌓이는 일");
  if (groups.재성 >= 2) fits.push("영업·사업·유통·금융처럼 사람과 돈이 도는 일");
  if (groups.비겁 >= 2) fits.push("자영업·프리랜서·팀 리더처럼 내 판을 여는 일");
  if (!fits.length) fits.push("한 우물을 파는 전문직이나 안정된 조직 생활");
  var fields = [ELEM_CAREER[dm.element]];
  if (heavyTop !== dm.element) fields.push(ELEM_CAREER[heavyTop]);
  var j = [];
  j.push("적성의 중심은 " + fits.slice(0, 2).join(", ") + " 쪽입니다.");
  j.push(heavyTop === dm.element
    ? "일간의 " + dm.element + " 기운을 살리면 " + fields[0] + " 분야가 잘 맞습니다."
    : "일간의 " + dm.element + " 기운과 가장 강한 " + heavyTop + " 기운을 살리면 " + fields.join(" / ") + " 분야가 잘 맞습니다.");
  j.push(c.strength === "신강"
    ? "압박을 이겨내는 힘이 있어 책임이 큰 자리에서 오히려 성장합니다."
    : (c.strength === "신약"
      ? "여러 일을 동시에 맡기보다 한 우물에 집중할 때 성과가 납니다."
      : "어느 쪽으로도 적응이 빠르니 경험을 넓힌 뒤 하나를 고르면 됩니다."));
  j.push("지금 대운의 " + cur.stem_tg + "·" + cur.branch_tg + " 기운은 " + TEN_GOD_INFO[cur.branch_tg][0] + " 쪽 일을 밀어주고 있습니다.");
  var jobHead = groups.관성 >= 2 ? "조직형" : (groups.식상 >= 2 ? "창작·기술형" : (groups.재성 >= 2 ? "영업·사업형" : (groups.인성 >= 2 ? "전문·연구형" : "독립형")));
  out.push({ title: "직업·적성", head: jobHead, body: j.join(" ") });

  // 연애·대인운
  var spouseGroup = c.gender === "male" ? "재성" : "관성";
  var spouseCnt = groups[spouseGroup];
  var inner = innerRelations(c.pillars);
  var l = [];
  if (spouseCnt === 0) l.push("배우자성인 " + spouseGroup + "이 원국에 없어 인연이 늦게 오거나 스스로 만들어 가는 편입니다. 소개·모임처럼 만날 자리를 일부러 만드는 것이 답입니다.");
  else if (spouseCnt >= 3) l.push("배우자성인 " + spouseGroup + "이 " + spouseCnt + "개로 인연의 문이 넓습니다. 다만 선택지가 많아 결정이 늦어질 수 있으니 기준을 미리 정해 두세요.");
  else l.push("배우자성인 " + spouseGroup + "이 " + spouseCnt + "개로 한 사람에게 집중하는 편입니다. 인연이 오면 오래 갑니다.");
  l.push("배우자궁인 일지 " + dayP.branch + " — " + BRANCH_INFO[dayP.branch]);
  var dayChung = inner.chung.filter(function (x) { return x.indexOf("일 ") >= 0; });
  if (dayChung.length) l.push("원국 안에서 일지가 " + dayChung[0] + " 충을 이뤄, 가까운 사이에서 밀당과 잦은 의견 차이가 생기기 쉽습니다. 다투면 그날 안에 말로 풀어야 합니다.");
  if (inner.hap.length) l.push("한편 " + inner.hap[0] + " 육합이 있어 사람을 끌어당기는 복이 있습니다.");
  l.push(DOMINANT_SOCIAL[dom]);
  out.push({ title: "연애·대인운", head: "배우자성 " + spouseGroup + " " + spouseCnt, body: l.join(" ") });''',
    '''/* ---------- 풀이: 상세 5종 ---------- */
var ELEM_KOR = { "목": "나무", "화": "불", "토": "흙", "금": "쇠", "수": "물" };
function buildDetail(c) {
  var dm = c.day_master, e = c.elements;
  var groups = groupCounts(c.ten_gods);
  var dom = dominantGroup(groups);
  var dayP = c.pillars.filter(function (p) { return p.label === "일"; })[0];
  var missing = ELEM_CYCLE.filter(function (x) { return e[x] === 0; });
  var heavy = ELEM_CYCLE.filter(function (x) { return e[x] >= 3; });
  var heavyTop = ELEM_CYCLE.slice().sort(function (a, b) { return e[b] - e[a]; })[0];
  var cur = currentDaeun(c);
  var out = [];

  // 성격
  var p1 = [DOMINANT_TEXT[dom], STRENGTH_SHORT[c.strength], STEM_TRAIT[dm.stem]];
  p1.push("속마음이 있는 자리(일지)는 " + dayP.branch + "(" + BRANCH_KOR[dayP.b] + ")입니다. " + BRANCH_INFO[dayP.branch]);
  if (e[heavyTop] >= 3) p1.push(ELEM_KOR[heavyTop] + " 기운이 " + e[heavyTop] + "개로 강합니다. 그 힘이 앞서면 다른 기운이 밀리기 쉽습니다.");
  if (missing.length) p1.push(ELEM_KOR[missing[0]] + " 기운이 비어 있어 그 자리를 다른 방식으로 채우게 됩니다.");
  out.push({ title: "성격", head: GROUP_EASY[dom] + " 중심 · " + { "신강": "기운 센 편", "중화": "균형 잡힌 편", "신약": "여린 편" }[c.strength], body: p1.join(" ") });

  // 재물운
  var moneyCnt = groups.재성, outCnt = groups.식상;
  var pN = c.ten_gods.filter(function (g) { return g === "편재"; }).length;
  var jN = c.ten_gods.filter(function (g) { return g === "정재"; }).length;
  var moneyElem = ELEM_CYCLE[(ELEM_CYCLE.indexOf(dm.element) + 2) % 5];
  var dMoney = isMoneyTg(cur.stem_tg) || isMoneyTg(cur.branch_tg);
  var m = [];
  if (moneyCnt === 0) {
    m.push("내 사주에는 돈을 뜻하는 기운(재성)이 거의 없습니다. 저절로 쌓이는 구조가 아니라, 내 재주를 결과물로 바꾸는 과정을 거쳐야 돈이 붙습니다.");
  } else if (moneyCnt >= 3) {
    m.push("돈을 뜻하는 기운(재성)이 " + moneyCnt + "개로 그릇이 큽니다. 돈이 오가는 자리에 인연이 많고 기회가 여러 번 찾아옵니다.");
  } else {
    m.push("돈을 뜻하는 기운(재성)이 " + moneyCnt + "개로 벌고 지키는 균형이 잡혀 있습니다. 크게 벌어 크게 쓰기보다 하나씩 쌓는 방식이 맞습니다.");
  }
  if (pN > jN && pN > 0) m.push("한 번에 크게 들어오는 돈(편재)이 더 강합니다. 부업·영업·사업처럼 여러 곳에서 들어오는 구조에 강합니다. 다만 들어온 만큼 나가기 쉬워 통장을 나눠 두세요.");
  else if (jN > 0) m.push("월급처럼 꾸준히 들어오는 돈(정재)이 강합니다. 한 곳에서 차근차근 쌓는 힘이 좋아 고정 수입 관리에 유리합니다.");
  if (outCnt >= 2) m.push("내 것을 꺼내 보이는 기운(식상)이 " + outCnt + "개라 재주가 돈이 되는 길이 열려 있습니다. 콘텐츠·기술·서비스로 결과물을 만드는 일이 돈의 핵심입니다.");
  if (c.strength === "신약" && moneyCnt >= 2) m.push("기운은 여린데 돈의 기운이 많습니다. 돈은 보이는데 감당이 벅찰 수 있으니 버는 것보다 지키는 장치(자동이체·통장 나누기)를 먼저 만드세요.");
  m.push(moneyCnt > 0
    ? "돈의 바탕이 되는 " + ELEM_KOR[moneyElem] + " 기운을 살리는 것이 열쇠입니다. 수입의 20%를 손대지 않는 계좌로 옮기는 규칙 하나로 이 사주의 돈은 훨씬 단단해집니다."
    : "이 사주의 돈은 " + ELEM_KOR[moneyElem] + " 기운을 쓰는 일(" + ELEM_CAREER[moneyElem] + ")과 이어질 때 잘 붙습니다. 월급 받은 다음 날 자동이체로 20%를 떼어 두는 습관부터 시작하세요.");
  m.push(dMoney
    ? "지금 10년 흐름(대운)에 돈의 기운이 들어와 있습니다. 이 10년이 돈이 실제로 움직이는 구간이니, 번 돈을 자산으로 바꿔 두기 좋습니다."
    : "지금 10년 흐름(대운)은 돈의 기운이 아니라 본업과 저축으로 힘을 모으는 구간입니다. 큰 투자보다 현금을 지키세요.");
  out.push({ title: "재물운", head: moneyCnt === 0 ? "돈 기운 없음" : ("돈 기운 " + moneyCnt + " · " + (pN > jN ? "크게 버는 형" : "꾸준한 형")), body: m.join(" ") });

  // 직업·적성
  var fits = [];
  if (groups.관성 >= 2) fits.push("규칙과 직급이 있는 조직·공직·관리 자리");
  if (groups.식상 >= 2) fits.push("콘텐츠·기술·강의·요리처럼 내 재주를 결과물로 내는 일");
  if (groups.인성 >= 2) fits.push("연구·교육·자격증·기획처럼 파고들어 전문성이 쌓이는 일");
  if (groups.재성 >= 2) fits.push("영업·사업·유통·금융처럼 사람과 돈이 도는 일");
  if (groups.비겁 >= 2) fits.push("자영업·프리랜서·팀장처럼 내가 판을 짜는 일");
  if (!fits.length) fits.push("한 우물을 파는 전문직이나 안정된 직장 생활");
  var fields = [ELEM_CAREER[dm.element]];
  if (heavyTop !== dm.element) fields.push(ELEM_CAREER[heavyTop]);
  var j = [];
  j.push("잘 맞는 일은 " + fits.slice(0, 2).join(", ") + " 쪽입니다.");
  j.push(heavyTop === dm.element
    ? "내 중심 기운인 " + ELEM_KOR[dm.element] + "을 살리면 " + fields[0] + " 분야가 잘 맞습니다."
    : "내 중심 기운인 " + josa(ELEM_KOR[dm.element], "과와") + " 가장 많은 " + ELEM_KOR[heavyTop] + " 기운을 함께 살리면 " + fields.join(" / ") + " 분야가 잘 맞습니다.");
  j.push(c.strength === "신강"
    ? "압박을 이겨내는 힘이 있어 책임이 큰 자리에서 오히려 실력이 늘어납니다."
    : (c.strength === "신약"
      ? "여러 일을 동시에 맡기보다 한 우물에 집중할 때 성과가 납니다."
      : "어느 쪽으로도 적응이 빨라, 경험을 넓힌 뒤 하나를 고르면 됩니다."));
  j.push("지금 10년 흐름이 " + GROUP_EASY[groupOf(cur.branch_tg)] + " 쪽이라 그 방향의 일이 힘을 받고 있습니다.");
  var jobHead = groups.관성 >= 2 ? "조직형" : (groups.식상 >= 2 ? "만들어 내는 형" : (groups.재성 >= 2 ? "영업·사업형" : (groups.인성 >= 2 ? "전문·연구형" : "혼자 하는 형")));
  out.push({ title: "직업·적성", head: jobHead, body: j.join(" ") });

  // 연애·대인운
  var spouseGroup = c.gender === "male" ? "재성" : "관성";
  var spouseEasy = c.gender === "male" ? "돈의 기운(재성)" : "책임의 기운(관성)";
  var spouseCnt = groups[spouseGroup];
  var inner = innerRelations(c.pillars);
  var l = [];
  if (spouseCnt === 0) l.push("인연을 보는 자리인 " + spouseEasy + "이 내 사주에 없습니다. 인연이 늦게 오거나 내가 만들어 가는 편입니다. 소개나 모임처럼 만날 자리를 일부러 만드는 것이 답입니다.");
  else if (spouseCnt >= 3) l.push("인연을 보는 자리인 " + spouseEasy + "이 " + spouseCnt + "개로 인연의 문이 넓습니다. 다만 선택지가 많아 결정이 늦어질 수 있으니 기준을 미리 정해 두세요.");
  else l.push("인연을 보는 자리인 " + spouseEasy + "이 " + spouseCnt + "개로 한 사람에게 집중하는 편입니다. 인연이 오면 오래 갑니다.");
  l.push("가까운 사이의 자리는 " + dayP.branch + "(" + BRANCH_KOR[dayP.b] + ")입니다. " + BRANCH_SPOUSE[dayP.branch]);
  var dayChung = inner.chung.filter(function (x) { return x.indexOf("일 ") >= 0; });
  if (dayChung.length) l.push("내 사주 안에서 가까운 사이의 자리가 부딪히고 있습니다(" + dayChung[0] + "). 가까운 사람과 밀당과 의견 차이가 생기기 쉽습니다. 다투면 그날 안에 말로 풀어야 합니다.");
  if (inner.hap.length) l.push("한편 " + inner.hap[0] + "처럼 잘 맞물리는 자리(육합)가 있어 사람을 끌어당기는 복이 있습니다.");
  l.push(DOMINANT_SOCIAL[dom]);
  out.push({ title: "연애·대인운", head: "인연의 기운 " + spouseCnt, body: l.join(" ") });''',
)

# ---------- 건강운 ----------
rep(
    '''  // 건강운
  var h = [];
  if (missing.length) h.push("원국에 " + missing.slice(0, 2).join("·") + " 기운이 없어 " + missing.slice(0, 2).map(function (x) { return ELEM_ORGAN[x]; }).join(", ") + " 쪽이 약한 편입니다.");
  if (heavy.length) h.push(heavy.join("·") + " 기운이 많아 " + ELEM_ORGAN[heavy[0]] + "에 부담이 쌓이기 쉽습니다.");
  if (!missing.length && !heavy.length) h.push("오행이 고르게 퍼져 있어 큰 편중은 없습니다. 대신 생활 리듬이 무너질 때 먼저 신호가 옵니다.");
  h.push(c.strength === "신약"
    ? "체력이 여린 편이라 몸이 보내는 신호를 무시하면 크게 앓습니다. 6시간 수면과 규칙적인 식사를 지키세요."
    : (c.strength === "신강"
      ? "기운은 강하지만 무리하면 한 번에 크게 무너집니다. 주 2회 땀을 내는 운동으로 기운을 흘려보내세요."
      : "체력의 균형이 좋은 편입니다. 지금의 리듬을 유지하는 것이 최고의 건강법입니다."));
  var y26 = c.seun.filter(function (x) { return x.year === 2026; })[0];
  var hasJa = c.pillars.some(function (p) { return p.branch === "子"; });
  if (y26 && y26.branch === "午" && hasJa) {
    h.push("2026년은 원국의 자(子)와 세운의 오(午)가 부딪히는 해라 잠·혈압·이사 등 생활의 변화가 몸에 먼저 나타날 수 있습니다. 정기검진을 미루지 마세요.");
  }
  h.push("물을 자주 마시고 자기 전 화면을 줄이는 것만으로 이 사주의 기운은 훨씬 고르게 됩니다.");
  var hHead = missing.length ? missing[0] + " 부족" : (heavy.length ? heavy[0] + " 과다" : "균형");''',
    '''  // 건강운
  var h = [];
  if (missing.length) h.push("내 사주에는 " + missing.slice(0, 2).join("·") + " 기운이 없습니다. " + missing.slice(0, 2).map(function (x) { return ELEM_ORGAN[x]; }).join(", ") + " 쪽이 약한 편이라 그 부분을 먼저 챙기세요.");
  if (heavy.length) h.push(heavy.join("·") + " 기운이 많아 " + ELEM_ORGAN[heavy[0]] + "에 부담이 쌓이기 쉽습니다.");
  if (!missing.length && !heavy.length) h.push("다섯 기운이 고르게 퍼져 있어 큰 편중은 없습니다. 대신 생활 리듬이 무너질 때 먼저 신호가 옵니다.");
  h.push(c.strength === "신약"
    ? "몸이 보내는 신호를 무시하면 크게 앓는 편입니다. 여섯 시간 수면과 규칙적인 식사를 지키는 것이 기본입니다."
    : (c.strength === "신강"
      ? "기운은 강한데 무리하면 한 번에 크게 무너집니다. 일주일에 두 번 땀을 내는 운동으로 기운을 빼 주세요."
      : "체력의 균형이 좋은 편입니다. 지금의 리듬을 유지하는 것이 최고의 건강법입니다."));
  var y26 = c.seun.filter(function (x) { return x.year === 2026; })[0];
  var hasJa = c.pillars.some(function (p) { return p.branch === "子"; });
  if (y26 && y26.branch === "午" && hasJa) {
    h.push("2026년은 내 사주의 자(子)와 그해 기운 오(午)가 부딪히는 해입니다. 잠·혈압·이사처럼 생활의 변화가 몸에 먼저 나타날 수 있으니 정기검진을 미루지 마세요.");
  }
  h.push("물을 자주 마시고 자기 전 화면을 줄이는 것만으로 이 사주의 기운은 훨씬 고르게 됩니다.");
  var hHead = missing.length ? missing[0] + " 기운 부족" : (heavy.length ? heavy[0] + " 기운 과다" : "균형");''',
)

# ---------- 신년운세: 블록 파일로 교체 ----------
i = s.find("/* ---------- 2026 병오년 ---------- */")
j = s.find("/* ---------- 오늘의 운세 ---------- */", i)
assert i > 0 and j > i
s = s[:i] + io.open("test/block_newyear.js", encoding="utf-8").read() + s[j:]
n += 1

# ---------- 3단 해석: 함수 삽입 ----------
k = s.find("/* ---------- 오늘의 운세 ---------- */", s.find("function buildNewYear"))
assert k > 0
s = s[:k] + io.open("test/block_chapter.js", encoding="utf-8").read() + s[k:]
n += 1

# ---------- 렌더 + HTML + CSS ----------
rep(
    '''    $("newyear").innerHTML = buildNewYear(c).map(function (r) {
      return '<div class="card year"><h2>' + r.title + '<span>' + r.head + '</span></h2><p>' + r.body + '</p></div>';
    }).join("");''',
    '''    $("newyear").innerHTML = buildNewYear(c).map(function (r) {
      return '<div class="card year"><h2>' + r.title + '<span>' + r.head + '</span></h2><p>' + r.body + '</p></div>';
    }).join("");

    $("chapter").innerHTML = buildChapter(c).map(function (r) {
      return '<div class="card"><h2>' + r.title + '<span>' + r.head + '</span></h2><p>' + r.body + '</p></div>';
    }).join("");''',
)

rep(
    '''        <div id="newyear" class="stack"></div>''',
    '''        <div id="newyear" class="stack"></div>
        <div class="tl">
          <div class="tl-h">
            <div class="sec-title">과거 · 현재 · 미래<span>지나온 길 · 지금 · 앞으로</span></div>
            <p class="tl-note">같은 사주를 시간 순서로 다시 풀었습니다. 지금 나이에 맞춰 과거와 앞으로를 나눠 봅니다.</p>
          </div>
          <div id="chapter" class="stack"></div>
        </div>''',
)

rep(
    '''  /* ---------- 유료 풀이 (잠금) ---------- */''',
    '''  /* ---------- 과거 · 현재 · 미래 ---------- */
  .tl { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
  .tl-h { display: flex; flex-direction: column; gap: 5px; }
  .tl-h .sec-title { margin: 0; }
  .tl-note { margin: 0; font-size: 12px; line-height: 1.65; color: var(--ink-soft); }
  .tl .card { border-left: 2px solid var(--gold-line); }

  /* ---------- 유료 풀이 (잠금) ---------- */''',
)

io.open(P, "w", encoding="utf-8").write(s)
print("patch2 ok:", n)
