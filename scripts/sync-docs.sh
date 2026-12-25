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

# 同步示例 README 为示例页
cp "$SRC_DIR/samples/counter/README.md" "$DEST_DIR/samples/counter.md"
cp "$SRC_DIR/samples/todo-list/README.md" "$DEST_DIR/samples/todo-list.md"
cp "$SRC_DIR/samples/e-commerce/README.md" "$DEST_DIR/samples/e-commerce.md"

# 同步根级文档
cp "$SRC_DIR/ROADMAP.md" "$DEST_DIR/roadmap.md"
cp "$SRC_DIR/CHANGELOG.md" "$DEST_DIR/changelog.md"

echo "文档同步完成"