"""index.html의 스크립트가 문법·실행 오류 없이 로드되는지만 확인한다."""
import re
import sys
import quickjs

sys.path.insert(0, "test")
from harness import PRELUDE  # noqa: E402

src = open("index.html", encoding="utf-8").read()
js = re.findall(r"<script>(.*?)</script>", src, re.S)[-1]
ctx = quickjs.Context()
try:
    ctx.eval(PRELUDE)
    ctx.eval(js)
    print("eval ok", len(js))
except Exception as exc:  # noqa: BLE001
    print("EVAL ERROR:", str(exc)[:1500])
    sys.exit(1)
