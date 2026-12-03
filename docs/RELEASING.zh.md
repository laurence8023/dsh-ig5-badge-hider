# 发布

发布这个包时的检查清单。之所以单独写出来，是因为 npm 有一个不直观的行为，
已经因此出过一次差错。

## `npm publish` 之前

1. **确认包根目录和 `docs/` 里没有备份文件。**
   npm 的 always-include 规则会按文件名前缀收集 `README*`、`LICENSE*`、
   `CHANGELOG*`，而且这些规则的优先级高于 `.npmignore`。所以一个叫
   `README.md.bak-20260101-120000` 的文件，无论 `.npmignore` 怎么写都会被发出去。
   对这几类名字，只有物理移出目录才可靠；`.npmignore` 只对 `docs/*.bak`
   这类普通路径起作用。

   ```
   git status --porcelain --ignored | grep -i '\.bak'
   ```

   或者用 `find`：

   ```
   find . -name '*.bak*' -not -path './node_modules/*'
   ```

   两条命令都应该没有任何输出。

2. **`.npmignore` 不要带字节序标记（BOM）。** 如果文件开头是 UTF-8 BOM，
   npm 会静默忽略整个文件。核对前三个字节不是 `239,187,191`。

3. **核对真实压缩包内容**，不要凭想象：

   ```
   npm pack --dry-run --json
   ```

   应当只包含 `files` 里声明的那些文件：没有任何 `.bak`，且 `.npmignore` 本身不出现。
   请拿输出里的条目数直接核对，不要套用本文档记住的某个数字——每加一篇文档，
   这个集合就会变。

4. **同一次提交里升版本号并补 CHANGELOG 条目**，这样发布出去的压缩包里
   自带的 `CHANGELOG.md` 就已经描述了自己。

5. **检查中英文档是否仍然对等。** `README.md` 与 `README.zh.md` 的章节结构应一致，
   `docs/DETAIL.md` 与 `docs/DETAIL.zh.md` 同理。

## 本地安装是另一回事

用 link 方式安装这个目录（`"dsh-ig5-badge-hider": "link:…"`）根本不会走打包过滤——
链接的是工作副本本身，`files` 和 `.npmignore` 都不参与。所以本地链接不能用来验证
压缩包内容，只有 `npm pack` 可以。

## 不要做的事

不要在一个 always-include 前缀的备份文件就躺在旁边时原地改文件，然后跳过第 1 步
直接 `npm publish`。那次一个 `README.md.bak-*` 差点就这样发出去了。
