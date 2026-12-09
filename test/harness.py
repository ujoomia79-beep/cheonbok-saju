"""천복동자 사주 엔진 결정적 생성 점검 하네스 (quickjs).

index.html의 마지막 <script>를 꺼내 최소 DOM 스텁 위에서 실행하고,
여러 생년월일로 무료·유료·3단 해석을 만들어 검사한다.
"""
import json
import re
import sys
import quickjs

PRELUDE = r"""
var __els = {};
function __mkEl(id) {
  return {
    id: id, innerHTML: "", textContent: "", value: "", hidden: false,
    style: { setProperty: function () { }, getPropertyValue: function () { return ""; } },
    classList: { add: function () { }, remove: function () { }, toggle: function () { }, contains: function () { return false; } },
    addEventListener: function () { }, removeEventListener: function () { }, appendChild: function () { },
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    scrollIntoView: function () { }, getAttribute: function () { return null; }, setAttribute: function () { },
    focus: function () { }, closest: function () { return null; }, select: function () { }, setSelectionRange: function () { },
    getBoundingClientRect: function () { return { top: 0, left: 0, width: 0, height: 0 }; },
    cloneNode: function () { return this; }
  };
}
var document = {
  getElementById: function (id) { return __els[id] || (__els[id] = __mkEl(id)); },
  querySelectorAll: function () { return []; },
  querySelector: function () { return null; },
  createElement: function (t) { return __mkEl("_" + t); },
  addEventListener: function () { },
  body: __mkEl("body"),
  documentElement: __mkEl("html")
};
var localStorage = {
  _d: {},
  getItem: function (k) { return this._d[k] === undefined ? null : this._d[k]; },
  setItem: function (k, v) { this._d[k] = String(v); },
  removeItem: function (k) { delete this._d[k]; }
};
var location = { href: "https://ujoomia79-beep.github.io/cheonbok-saju/?v=20", search: "", hash: "", origin: "https://ujoomia79-beep.github.io" };
function URLSearchParams(init) {
  this.map = {};
  var self = this;
  if (init && typeof init === "string") {
    init.replace(/^\?/, "").split("&").forEach(function (kv) {
      if (!kv) return;
      var a = kv.split("=");
      self.map[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || "").replace(/\+/g, " "));
    });
  }
}
URLSearchParams.prototype.get = function (k) { return this.map[k] === undefined ? null : this.map[k]; };
URLSearchParams.prototype.set = function (k, v) { this.map[k] = String(v); };
URLSearchParams.prototype.toString = function () {
  var m = this.map;
  return Object.keys(m).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(m[k]); }).join("&");
};
function URL(u) { this.href = String(u); this.search = ""; this.hash = ""; this.origin = "https://ujoomia79-beep.github.io"; }
URL.prototype.toString = function () { return this.href.split("#")[0].split("?")[0] + this.search; };
var navigator = { userAgent: "harness", clipboard: { writeText: function () { return { then: function () { } }; } } };
var window = {
  scrollTo: function () { }, addEventListener: function () { }, scrollY: 0, innerWidth: 390, innerHeight: 844,
  matchMedia: function () { return { matches: false, addEventListener: function () { } }; },
  location: location, document: document, localStorage: localStorage, navigator: navigator,
  URL: URL, URLSearchParams: URLSearchParams
};
var alert = function () { };
var requestAnimationFrame = function () { };
var setTimeout = function (f) { };
"""

JS_TEST = r"""
(function () {
  var cases = [
    { y: 1990, m: 5, d: 15, h: 21, g: "male", tag: "1990 남 37세" },
    { y: 2010, m: 3, d: 2, h: 8, g: "female", tag: "2010 여 17세" },
    { y: 1944, m: 11, d: 20, h: 6, g: "male", tag: "1944 남 83세" },
    { y: 1985, m: 1, d: 7, h: null, g: "female", tag: "1985 여 42세(시 모름)" },
    { y: 1968, m: 9, d: 30, h: 14, g: "male", tag: "1968 남 59세" },
    { y: 2007, m: 2, d: 4, h: 0, g: "male", tag: "2007 남 20세" },
    { y: 1952, m: 7, d: 19, h: 23, g: "female", tag: "1952 여 75세" },
    { y: 1999, m: 12, d: 31, h: 5, g: "female", tag: "1999 여 28세" },
    { y: 2015, m: 6, d: 10, h: 16, g: "male", tag: "2015 남 12세" },
    { y: 1938, m: 4, d: 3, h: 10, g: "female", tag: "1938 여 89세" }
  ];
  var bad = [];
  var samples = [];
  function sentSplit(t) {
    return String(t).replace(/<[^>]+>/g, "").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  cases.forEach(function (cs) {
    var c = analyze(cs.y, cs.m, cs.d, cs.h, cs.h === null ? 0 : 0, cs.g);
    var pack = {
      reading: buildReading(c),
      detail: buildDetail(c),
      newyear: buildNewYear(c),
      chapter: buildChapter(c),
      paidA: buildPaidMoney(c),
      paidB: buildPaidFull(c)
    };
    var all = [];
    function pushText(t, where) {
      if (t === undefined || t === null) { bad.push(cs.tag + " " + where + " 값 없음"); return; }
      var s = String(t);
      if (!s.trim()) { bad.push(cs.tag + " " + where + " 빈 문장"); return; }
      if (/NaN|undefined|null|Infinity|\[object/.test(s)) bad.push(cs.tag + " " + where + " 이상값: " + s.slice(0, 120));
      all.push({ where: where, text: s });
    }
    pack.reading.forEach(function (r) { pushText(r.body, "무료:" + r.title); });
    pack.detail.forEach(function (r) { pushText(r.body, "무료:" + r.title); });
    pack.newyear.forEach(function (r) { pushText(r.body, "무료:" + r.title); });
    pack.chapter.forEach(function (r) { pushText(r.body, "3단:" + r.title); });
    [pack.paidA, pack.paidB].forEach(function (p, i) {
      if (!i) pushText(p.teaser, "금전:teaser");
      p.blocks.forEach(function (b) {
        if (b.p) pushText(b.p, (i ? "정밀" : "금전") + ":" + b.h);
        if (b.list) b.list.forEach(function (x) { pushText(x.v, (i ? "정밀" : "금전") + ":" + b.h + "/" + x.k); });
      });
    });
    // 문장 단위 중복 검사 — 같은 카드 묶음 안에서만 본다.
    // (정밀 풀이는 금전·직업 운 전체를 포함하는 상품이라 두 카드 사이 반복은 설계상 정상)
    ["무료", "금전", "정밀"].forEach(function (g) {
      var seen = {};
      all.forEach(function (o) {
        if (o.where.split(":")[0] !== g) return;
        if (o.where.indexOf("teaser") >= 0) return;
        sentSplit(o.text).forEach(function (s) {
          if (s.length < 12) return;
          if (seen[s]) bad.push(cs.tag + " 중복문장 [" + seen[s] + " ↔ " + o.where + "] " + s.slice(0, 70));
          else seen[s] = o.where;
        });
      });
    });
    samples.push({
      tag: cs.tag,
      age: c.birth ? (c.centerYear - c.birth.y + 1) : null,
      strength: c.strength,
      chapter: pack.chapter.map(function (r) { return r.title + " | " + r.head + " | " + r.body; }),
      paidHeads: pack.paidB.blocks.map(function (b) { return b.h; })
    });
  });
  // 같은 생년월일을 다시 계산하면 같은 문장 (결정적)
  var c1 = analyze(1990, 5, 15, 21, 0, "male"), c2 = analyze(1990, 5, 15, 21, 0, "male");
  if (JSON.stringify(buildChapter(c1)) !== JSON.stringify(buildChapter(c2))) bad.push("결정성 실패: 같은 입력에서 다른 문장");
  var c3 = analyze(1990, 5, 16, 21, 0, "male");
  if (JSON.stringify(buildChapter(c1)) === JSON.stringify(buildChapter(c3))) bad.push("다른 생일인데 같은 3단 문장");
  if (JSON.stringify(buildPaidMoney(c1)) === JSON.stringify(buildPaidMoney(c3))) bad.push("다른 생일인데 같은 금전운");
  return JSON.stringify({ bad: bad, samples: samples });
})()
"""


def main(path="index.html"):
    src = open(path, encoding="utf-8").read()
    scripts = re.findall(r"<script>(.*?)</script>", src, re.S)
    if not scripts:
        print("no script found")
        return 1
    js = scripts[-1]
    ctx = quickjs.Context()
    try:
        ctx.eval(PRELUDE)
        ctx.eval(js)
    except Exception as exc:  # noqa: BLE001
        print("EVAL ERROR:", str(exc)[:2000])
        return 2
    try:
        out = ctx.eval(JS_TEST)
    except Exception as exc:  # noqa: BLE001
        print("TEST ERROR:", str(exc)[:3000])
        return 3
    data = json.loads(out)
    bad = data["bad"]
    print("문제 %d건" % len(bad))
    for b in bad[:80]:
        print(" -", b)
    if "--samples" in sys.argv:
        for s in data["samples"]:
            print("\n==", s["tag"], "| 나이", s["age"], "|", s["strength"])
            for ch in s["chapter"]:
                print("  *", ch)
            print("  유료 블록:", " / ".join(s["paidHeads"]))
    return 0 if not bad else 4


if __name__ == "__main__":
    sys.exit(main())
