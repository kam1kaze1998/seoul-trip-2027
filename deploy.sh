#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

MSG="${1:-chore: deploy $(date '+%Y-%m-%d %H:%M:%S')}"

echo "==> 1/4 语法与配置自检..."
if command -v node >/dev/null 2>&1; then
  node --check ./data.js
  node --check ./app.js
  node --check ./sw.js
fi
if command -v python3 >/dev/null 2>&1; then
  python3 -m json.tool ./manifest.json >/dev/null
fi

echo "==> 2/4 检查变更并自动刷新 Service Worker 缓存版本..."
if [[ -n "$(git status --porcelain)" ]]; then
  NEW_VER="seoul-slowtrip-2027-v$(date '+%Y%m%d%H%M%S')"
  python3 - "$NEW_VER" <<'PY'
import re, sys, pathlib
ver = sys.argv[1]
p = pathlib.Path("sw.js")
text = p.read_text(encoding="utf-8")
updated, count = re.subn(
    r"const CACHE_NAME = '[^']+';",
    f"const CACHE_NAME = '{ver}';",
    text,
    count=1,
)
if count == 0:
    raise SystemExit("Failed to find CACHE_NAME in sw.js")
p.write_text(updated, encoding="utf-8")
print(f"    sw.js CACHE_NAME -> {ver}")
PY

  git add -A
  git commit -m "$MSG"
else
  echo "    工作区无未提交变更，检查是否有待推送提交..."
fi

echo "==> 3/4 推送到 GitHub (main)..."
git push origin main

echo "==> 4/4 获取线上 GitHub Pages 地址..."
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  PAGES_URL="$(gh api repos/{owner}/{repo}/pages --jq '.html_url' 2>/dev/null || true)"
  if [[ -n "$PAGES_URL" ]]; then
    echo "✅ 已触发自动部署（约 10–25 秒生效）：$PAGES_URL"
    exit 0
  fi
fi

REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
echo "✅ 已推送到远端：$REMOTE_URL（GitHub Pages 约 10–25 秒自动生效）"
