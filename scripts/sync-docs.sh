#!/bin/bash
# 同步 oh-arsenal 源仓库文档到文档站
# 用法: npm run docs:sync（docs:dev/docs:build 前自动执行）
set -euo pipefail

# 脚本所在目录的绝对路径（兼容任意调用方式）
SCRIPT_PATH="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# 文档站根目录 = scripts/ 的上一级
DEST_DIR="$(cd "$SCRIPT_PATH/.." && pwd)"
# 源仓库 = 文档站根目录的同级 oh-arsenal
SRC_DIR="$(cd "$DEST_DIR/.." && pwd)/oh-arsenal"

if [ ! -d "$SRC_DIR/docs" ]; then
  echo "错误: 找不到源仓库 $SRC_DIR/docs" >&2
  exit 1
fi

echo "源仓库: $SRC_DIR"
echo "目标:   $DEST_DIR"

# 同步 docs/ 下的文档（api/ guide/ 及根级 md）
mkdir -p "$DEST_DIR/api" "$DEST_DIR/guide" "$DEST_DIR/samples"
cp "$SRC_DIR/docs/api/"*.md "$DEST_DIR/api/"
cp "$SRC_DIR/docs/guide/"*.md "$DEST_DIR/guide/"
cp "$SRC_DIR/docs/COMMUNITY_GUIDE.md" "$DEST_DIR/community-guide.md"

# 同步架构图 SVG（guide/img/）
mkdir -p "$DEST_DIR/guide/img"
cp "$SRC_DIR/docs/guide/img/"*.svg "$DEST_DIR/guide/img/" 2>/dev/null || true

# 重写 guide/*.md 中指向源仓库 samples/ 的相对链接为文档站路由
# 源仓库: ../../samples/counter/ → 文档站: /samples/counter
for f in "$DEST_DIR"/guide/*.md; do
  sed -i '' 's|\.\./\.\./samples/\([a-z-]*\)/|/samples/\1|g' "$f"
done

# 为 API 页注入顶部模块快捷切换 tab（仅文档站需要，源仓库不注入）
inject_api_tabs() {
  local file="$1"
  local current="$2"
  [ -f "$file" ] || return 0
  # 幂等：已注入过则跳过
  grep -q 'oh-api-tabs' "$file" && return 0

  # 生成切换条 HTML 到临时文件（避免 awk -v 多行字符串限制）
  local tmp_tabs="$DEST_DIR/.api-tabs.tmp"
  {
    echo '<div class="oh-api-tabs" role="navigation" aria-label="API 模块切换">'
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "inject" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/inject\">oh-inject 依赖注入</a>"
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "state" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/state\">oh-state 状态管理</a>"
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "bridge" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/bridge\">oh-bridge 事件总线</a>"
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "persist" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/persist\">oh-persist 持久化</a>"
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "core" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/core\">oh-core 核心</a>"
    echo "  <a class=\"oh-api-tab$( { [ "$current" = "devtools" ] && echo ' oh-api-tab--active'; } || true)\" href=\"/api/devtools\">oh-devtools 工具</a>"
    echo '</div>'
  } > "$tmp_tabs"

  # 在首个 H1 标题行后插入临时文件内容（head/cat/tail 纯 POSIX 拼接，跨平台可靠）
  local h1_line
  h1_line=$(grep -n '^# ' "$file" | head -1 | cut -d: -f1)
  [ -n "$h1_line" ] || { rm -f "$tmp_tabs"; return 0; }
  {
    head -n "$h1_line" "$file"
    cat "$tmp_tabs"
    tail -n +"$((h1_line + 1))" "$file"
  } > "$file.tmp" && mv "$file.tmp" "$file"
  rm -f "$tmp_tabs"
}

inject_api_tabs "$DEST_DIR/api/inject.md" "inject"
inject_api_tabs "$DEST_DIR/api/state.md" "state"
inject_api_tabs "$DEST_DIR/api/bridge.md" "bridge"
inject_api_tabs "$DEST_DIR/api/persist.md" "persist"
inject_api_tabs "$DEST_DIR/api/core.md" "core"
inject_api_tabs "$DEST_DIR/api/devtools.md" "devtools"

# 同步示例 README 为示例页
cp "$SRC_DIR/samples/counter/README.md" "$DEST_DIR/samples/counter.md"
cp "$SRC_DIR/samples/todo-list/README.md" "$DEST_DIR/samples/todo-list.md"
cp "$SRC_DIR/samples/e-commerce/README.md" "$DEST_DIR/samples/e-commerce.md"
cp "$SRC_DIR/samples/devtools-panel/README.md" "$DEST_DIR/samples/devtools-panel.md"

# 同步根级文档
cp "$SRC_DIR/ROADMAP.md" "$DEST_DIR/roadmap.md"
cp "$SRC_DIR/CHANGELOG.md" "$DEST_DIR/changelog.md"

echo "文档同步完成"