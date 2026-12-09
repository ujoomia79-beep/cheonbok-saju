# -*- coding: utf-8 -*-
"""4단계: 3단 해석 문장·나이대 다듬기와 띠별 상세 표기."""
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


# 노년 현재용 문구 추가
rep(
    '''var LIFE_LATE = {''',
    '''var LIFE_LATE_NOW = {
  "비겁": "주변을 넓히기보다 곁에 있는 사람을 챙기는 때입니다. 만나고 싶은 사람에게 먼저 연락해 보세요.",
  "식상": "하던 일을 누군가에게 알려 주는 때입니다. 가르치는 자리가 생기면 기꺼이 앉으세요.",
  "재성": "재산과 연금 서류를 한 번에 정리해 두면 마음이 놓입니다. 가족과 함께 확인하면 더 좋습니다.",
  "관성": "맡은 역할을 정리해 넘기는 때입니다. 미루면 나중에 더 무거워집니다.",
  "인성": "몸과 마음을 채우는 때입니다. 검진과 가벼운 배움을 함께 챙기세요."
};
var LIFE_LATE = {''',
)

# 준비 문구 중 '지금' 반복 제거
rep(
    '''  "식상": "지금 만드는 결과물을 한곳에 모아 두는 것입니다.",''',
    '''  "식상": "만들어 둔 결과물을 한곳에 모아 두는 것입니다.",''',
)
rep(
    '''  "인성": "공부와 건강 두 가지를 지금 챙기는 것입니다."''',
    '''  "인성": "공부와 건강 두 가지를 미리 챙기는 것입니다."''',
)

# 청소년 과거: '정축'으로
rep(
    '''      pastBody.push("처음 10년 흐름(대운)은 '" + first.kor + "'으로 " + first.age + "세부터 " + (first.age + 9) + "세까지였습니다. " + pickBy(LIFE_PAST[groupOf(first.branch_tg)], pHash(sig, 31, first.age)));''',
    '''      pastBody.push("처음 10년 흐름(대운)은 '" + first.kor + "'" + josaSuffix(first.kor, "으로", "로") + " " + first.age + "세부터 " + (first.age + 9) + "세까지였습니다. " + pickBy(LIFE_PAST[groupOf(first.branch_tg)], pHash(sig, 31, first.age)));''',
)

# 어린 시절 대운
rep(
    '''      pastBody.push(pickBy(LIFE_PAST[groupOf(p1.branch_tg)], pHash(sig, 3, p1.age)) + " " + LIFE_STEM[groupOf(p1.stem_tg)]);''',
    '''      pastBody.push(p1.age + 9 <= 15
        ? "어린 시절이라 이 흐름은 성격과 생활 습관의 바탕이 되었습니다. 그때의 환경이 지금 성격에도 남아 있습니다."
        : pickBy(LIFE_PAST[groupOf(p1.branch_tg)], pHash(sig, 3, p1.age)) + " " + LIFE_STEM[groupOf(p1.stem_tg)]);''',
)

# 현재 카드: 올해 문장 + 노년 문구
rep(
    '''  curBody.push("올해(" + seunCur.year + "년)는 " + seunCur.kor + "년으로, " + tgEasy(seunCur.stem_tg) + "과 " + tgEasy(seunCur.branch_tg) + "이 함께 오는 해입니다.");''',
    '''  curBody.push("올해(" + seunCur.year + "년)는 " + seunCur.kor + "년으로, " + tgTogether(seunCur.stem_tg, seunCur.branch_tg));''',
)
rep(
    '''  curBody.push("이 시기의 주제는 " + GROUP_EASY[curG] + "입니다. " + LIFE_NOW[curG]);''',
    '''  curBody.push(senior
    ? "이 시기의 주제는 " + GROUP_EASY[curG] + "입니다. " + LIFE_LATE_NOW[curG]
    : "이 시기의 주제는 " + GROUP_EASY[curG] + "입니다. " + LIFE_NOW[curG]);''',
)

# 미래 카드: 청소년 문구
rep(
    '''    if (moneyYears.length) futBody.push(moneyYears.join("·") + "년에는 돈의 기운이 들어옵니다. 그 전에 종잣돈을 모아 두면 그해가 달라집니다.");
    else if (careerYears.length) futBody.push(careerYears.join("·") + "년에는 책임의 기운이 들어와 자리가 바뀌는 일이 생깁니다. 미리 준비한 사람이 그 자리를 가져갑니다.");''',
    '''    if (teen) {
      if (moneyYears.length) futBody.push(moneyYears.join("·") + "년에는 돈을 다루는 기운이 들어옵니다. 그때를 위해 지금부터 저축하는 습관을 들여 두세요.");
      else if (careerYears.length) futBody.push(careerYears.join("·") + "년에는 책임이 늘어나는 기운이 들어옵니다. 그때 실력을 보여 주려면 지금부터 하나를 꾸준히 해 두어야 합니다.");
    } else if (moneyYears.length) futBody.push(moneyYears.join("·") + "년에는 돈의 기운이 들어옵니다. 그 전에 종잣돈을 모아 두면 그해가 달라집니다.");
    else if (careerYears.length) futBody.push(careerYears.join("·") + "년에는 책임의 기운이 들어와 자리가 바뀌는 일이 생깁니다. 미리 준비한 사람이 그 자리를 가져갑니다.");''',
)

# 띠별 상세: 십신 이름과 행운 기운 표기
rep(
    """        + '<div class="ym">' + y.hanja + '(' + y.kor + ') · ' + y.tg + ' <span>· ' + ZREL[y.relKey].label + '</span></div>'""",
    """        + '<div class="ym">' + y.hanja + '(' + y.kor + ') · ' + TEN_GOD_INFO[y.tg][0] + ' <span>· ' + ZREL[y.relKey].label + '</span></div>'""",
)
rep(
    """      + '<p class="small">오늘 ' + z.name + '에게 필요한 ' + d.luckyElem + ' 기운이 행운처입니다. 색·숫자·방향으로 가까이 두세요.</p>'""",
    """      + '<p class="small">오늘 ' + z.name + '에게 필요한 ' + ELEM_KOR[d.luckyElem] + '(' + d.luckyElem + ') 기운이 행운처입니다. 색·숫자·방향으로 가까이 두세요.</p>'""",
)

io.open(P, "w", encoding="utf-8").write(s)
print("patch4 ok:", n)
