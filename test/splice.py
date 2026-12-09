"""지정한 시작/끝 표시 문자열 사이를 다른 파일 내용으로 바꾼다.

usage: python3 test/splice.py index.html START_MARK END_MARK NEW_FILE
START_MARK 포함, END_MARK 미포함 구간을 NEW_FILE 내용으로 교체한다.
"""
import sys

path, start_mark, end_mark, new_file = sys.argv[1:5]
src = open(path, encoding="utf-8").read()
i = src.find(start_mark)
if i < 0:
    print("START not found")
    sys.exit(1)
j = src.find(end_mark, i)
if j < 0:
    print("END not found")
    sys.exit(1)
new = open(new_file, encoding="utf-8").read()
src = src[:i] + new + src[j:]
open(path, "w", encoding="utf-8").write(src)
print("spliced %d -> %d bytes" % (j - i, len(new)))
