# Shopify Theme 开发工作流 - Git 分支管理

## 目录
- [分支策略](#分支策略)
- [初始设置](#初始设置)
- [日常开发流程](#日常开发流程)
- [合并到主分支](#合并到主分支)
- [错误提交回退](#错误提交回退)
- [常见问题](#常见问题)

---

## 分支策略

### 分支说明
- **`main`**: 生产分支,连接 Live Theme 或 Main Theme
- **`dev`**: 开发分支,连接 Dev Theme,所有开发工作在此进行

### Theme 配置
- **Dev Theme**: 连接 GitHub `dev` 分支,用于日常开发和测试
- **Main Theme**: 连接 GitHub `main` 分支,用于生产环境

---

## 初始设置

### 1. 创建 dev 分支

```bash
# 确保 main 是最新的
git checkout main
git pull origin main

# 创建并切换到 dev 分支
git checkout -b dev

# 推送 dev 分支到 GitHub
git push -u origin dev
```

### 2. 配置 shopify.theme.toml

```toml
[environments.dev]
store = "your-store.myshopify.com"
theme = "DEV_THEME_ID"  # Dev Theme 的 ID

[environments.main]
store = "your-store.myshopify.com"
theme = "MAIN_THEME_ID"  # Main/Live Theme 的 ID
```

获取 Theme ID:

```bash
shopify theme list
```

### 3. 在 Shopify Admin 设置 Themes

1. 进入 **Online Store → Themes**
2. **Theme 1**: 点击 "Add theme" → "Connect from GitHub" → 选择 `dev` 分支
3. **Theme 2**: 点击 "Add theme" → "Connect from GitHub" → 选择 `main` 分支

---

## 日常开发流程

### 1. 开始开发

```bash
# 切换到 dev 分支
git checkout dev

# 拉取最新代码
git pull origin dev

# 启动本地开发服务器 (或使用 pnpm dev)
shopify theme dev -e dev
# 或者
pnpm dev
```

- **注意**：在 `dev` 分支运行 `pnpm dev`（或 `shopify theme dev -e dev`）会启动 Shopify 的主题开发模式。每次在编辑器保存时，Shopify CLI 可能会自动将更改推送到 GitHub 并生成自动提交（每次保存都会在仓库产生提交）。开发到一定阶段时，请对照 GitHub 仓库的现有代码：如果本地与远程一致并且你想放弃本地未保存或临时的更改，可执行：

```bash
# 放弃本地所有更改并同步到远程 dev 分支
git fetch origin
git reset --hard origin/dev
```

- 如果你想保留临时本地修改，可先使用 `git stash`，然后 `git pull origin dev`，再用 `git stash pop` 恢复并解决冲突。

### 2. 在 Theme Editor 测试

- 打开 Dev Theme 的 editor
- 调整 section settings 并实时预览
- Shopify CLI 会自动同步修改到 GitHub `dev` 分支

### 3. 本地代码修改

```bash
# 在 VSCode 修改代码
# 修改完成后提交
git add .
git commit -m "feat: add new feature"
git push origin dev
```

### 4. 定期同步 main 到 dev

```bash
# 保持 dev 与 main 同步
git checkout dev
git merge main
git push origin dev
```

---

## 合并到主分支

### 功能完成后合并到 main

建议使用 **GitHub Pull Request** 流程进行代码审查与合并：在 GitHub 上从 `dev` 分支发起一个 Pull Request 到 `main`，审查通过后在 PR 页面使用 **"Squash and merge"**（将 `dev` 的多个提交压缩成一个干净的提交）完成合并。合并后在本地执行以下命令同步分支：

```bash
# 本地同步 main 和 dev
git checkout main
git pull origin main
git checkout dev
git pull origin dev
```

- 可选（不推荐）：如果你偏好在本地合并并压缩提交，可执行以下操作（注意需确保与远程保持同步）：

```bash
# 本地 squash 合并（替代 GitHub PR）
git checkout main
git pull origin main
git merge dev --squash
git commit -m "feat: complete xyz"
git push origin main
```

### 验证

- GitHub 会自动同步到 Main Theme
- 在 Main Theme 的 editor 或 Live Theme 验证功能

---

## 错误提交回退

### 场景 1: 在 Editor 误点击 Save/Commit

#### 方法 A: 硬回退 (推荐)

```bash
# 1. 查看提交历史
git log --oneline

# 2. 回退到误操作前的提交 (回退 1 个提交)
git reset --hard HEAD~1

# 3. 强制推送到远程
git push origin dev --force
```

#### 方法 B: 回退到指定提交

```bash
# 1. 找到正确的 commit hash
git log --oneline

# 2. 回退到指定提交
git reset --hard <commit-hash>

# 3. 强制推送
git push origin dev --force
```

### 场景 2: 本地和远程都有冲突

```bash
# 1. 放弃本地所有未提交的修改
git reset --hard HEAD

# 2. 强制同步远程分支
git fetch origin
git reset --hard origin/dev
```

### 场景 3: 保守方式 - 创建修复提交

```bash
# 1. 拉取冲突代码
git pull origin dev

# 2. 恢复特定文件到之前版本
git checkout HEAD~1 -- path/to/file

# 3. 提交修复
git add .
git commit -m "revert: undo accidental editor commit"
git push origin dev
```

### 场景 4: 完全重置 dev 分支

```bash
# 当 dev 分支完全混乱时,从 main 重新创建
# 1. 切换到 main
git checkout main
git pull origin main

# 2. 删除本地 dev 分支
git branch -D dev

# 3. 重新创建 dev 分支
git checkout -b dev

# 4. 强制推送到远程
git push -f origin dev
```

---

## 常见问题

### Q1: CLI 自动提交导致提交历史混乱?

**A**: 这是正常的,dev 分支允许混乱的提交历史。合并到 `main` 时建议通过 GitHub Pull Request 并在 PR 页面使用 **"Squash and merge"**，它会将所有提交压缩成一个干净的提交。

### Q2: 本地 pull 时提示 "divergent branches"?

**A**: 执行以下命令:

```bash
git config pull.rebase false
git pull origin dev
```

### Q3: 本地修改与远程冲突?

```bash
# 暂存本地修改
git stash

# 拉取远程更新
git pull origin dev

# 恢复本地修改
git stash pop

# 解决冲突后提交
git add .
git commit -m "resolve conflicts"
git push origin dev
```

### Q4: 如何在 Editor 中避免误提交?

**A**: 
- 只调整 section settings,不要编辑代码
- 代码修改在本地 VSCode 完成
- 如果必须在 editor 改代码,改完立即在本地同步并提交

### Q5: 如何查看 CLI 自动提交了什么?

```bash
git log --oneline -10  # 查看最近 10 次提交
git diff HEAD~1        # 查看最后一次提交的改动
```

---

## 最佳实践

### ✅ 推荐做法

- 所有开发工作在 `dev` 分支进行
- 频繁提交,不用担心提交历史混乱
- 功能完成后用 `--squash` 合并到 `main`
- 定期将 `main` 合并回 `dev` 保持同步
- 在 Editor 只调整 settings,代码在本地改

### ❌ 避免做法

- 不要直接在 `main` 分支开发
- 不要在 Editor 中编辑代码文件
- 不要忘记 `git pull` 就开始开发
- 不要用 `git push --force` 操作 `main` 分支

---

## 快速参考

### 开发流程速查

```bash
# 开始开发
git checkout dev && git pull origin dev
shopify theme dev -e dev

# 提交代码
git add . && git commit -m "feat: xxx" && git push origin dev

# 合并到 main（通过 GitHub Pull Request）
# 1. 推送 dev
git push origin dev
# 2. 在 GitHub 上发起 Pull Request 从 `dev` 到 `main`
# 3. 在 PR 页面使用 "Squash and merge"

# 同步 main 到 dev
git checkout dev && git merge main && git push origin dev
```

### 回退操作速查

```bash
# 回退最后一次提交
git reset --hard HEAD~1 && git push origin dev --force

# 回退到指定提交
git reset --hard <commit-hash> && git push origin dev --force

# 放弃本地修改
git reset --hard origin/dev
```

---

## 联系与支持

如有问题,请查阅:
- [Shopify CLI 文档](https://shopify.dev/docs/themes/tools/cli)
- [Git 官方文档](https://git-scm.com/doc)
- 项目 Issues

---

**最后更新**: 2026-01-30