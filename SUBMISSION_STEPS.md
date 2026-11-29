# 提交步骤 — Make the best household budget site

比赛：https://make.fun/bounty/best-household-budget-site-20261126-1457
奖金：$50 总计，前 10 名每人 $5 USDC（Solana）
最终截止：2026-11-29 22:57（北京时间）。Round 3（11-29 04:57）已错过，只能进最终评审。
参赛账号：GitHub ddcag056-svg，Solana 钱包 3Eik2BHJ6q7emJPeszQVTrmk3ZpApuCYx1Swoxj8XkEi
（助记词/私钥绝不要发给任何人，包括 Muse。）

## 本文件夹已准备好的东西

- `app/index.html`、`app/styles.css`、`app/app.js` — 预算网站（7 个页签：总览 / 预算计划 /
  交易流水 / 账单 / 储蓄目标 / 计算器 / 月度报告，示例家庭数据，纯静态、零网络请求）
- `screenshots/` — 4 张真实渲染截图（桌面总览、预算、交易 + 手机月度报告）
- `main.ts` — Node 22 程序（kit 原样），复制 app/ + screenshots/ 并写 dossier.json
- `vendor/makefun-frontend.ts` — kit 原样，未修改（sha256 已核对一致）
- `serve.ts` — 本地预览用
- `LICENSE` — MIT
- `.makefun/owner.json` — 认领文件，钱包地址 3Eik2BHJ6q7emJPeszQVTrmk3ZpApuCYx1Swoxj8XkEi
- 本地检查：`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` 已通过，dossier.json 生成正常

## 第 1 步：建公开仓库（用户在 GitHub 网页上做）

1. 登录 GitHub 账号 ddcag056-svg，新建仓库，名字建议 `household-budget-site`
2. 必须是**公开（Public）**仓库，**2026-11-26 之后创建**才合规，现在建正好
3. 选 MIT License（或建好后把本文件夹的 LICENSE 放进去）
4. 把本文件夹 `submission/` 里的全部内容上传到仓库根目录
   （不要把 `kit/`、`kit.zip`、`out/` 传上去；不要传任何含密码/助记词的文件）
5. 确认根目录有：`main.ts`、`LICENSE`、`app/index.html`、`vendor/makefun-frontend.ts`、
   `screenshots/`（4 张图）、`.makefun/owner.json`

## 第 2 步：本地再验一次（可选，但建议）

```bash
cd household-budget-site
node serve.ts        # 打开 http://localhost:8080 ，点一遍 7 个页签，确认都正常
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # 应无报错，生成 out/dossier.json
```

需要 Node.js 22.18 或更新版本。

## 第 3 步：在 make.fun 提交（用户本人操作）

1. 打开 https://make.fun/bounty/best-household-budget-site-20261126-1457
2. 点 Sign in：用 **Solana 钱包登录**（Phantom 里点连接并签名登录），或用 GitHub 登录
   （登录的 GitHub 账号必须和仓库所有者一致，都是 ddcag056-svg）
3. 点 Submit an entry，填：公开仓库地址 + commit（提交后快照以该 commit 为准，之后再 push 不影响）
4. 上传 transcripts（建造过程的 session 记录，见下）
5. 用关联的 Solana 钱包签署参赛信息（make.fun entry v1）——**签名只有 10 分钟有效，
   一次提交只能用一次**，所以要先把仓库和 transcripts 都准备好，最后再签名提交
6. 一天最多提交 10 次，总共最多 20 次；截止前最后一次提交就是最终参赛作品

## 第 4 步：transcripts（最容易卡住的一环，务必看）

每次提交必须附上建造这个网站的 AI 编程智能体 session 记录（transcripts），且须满足：

- session 必须在比赛开始（2026-11-26）之后才开始
- 至少 30% 的代码行是智能体自己写进来的，至少 5 轮带文字的对话
- 推荐用 make.fun 官方 CLI 打包：`node cli/makefun.mjs`（kit 里的 `cli/`），或按 RULES.txt 的
  "Before you submit" 步骤走
- **注意**：本网站是先在 Muse 里做成预览、再由打包流程整理成 app/ 的，Muse 聊天记录本身
  不是 Claude Code / Codex / Cursor 的 session 日志。按规则，事后导出的记录必须带模型商的
  usage 数据并注明 harness；如果 Muse 的 session 文件能用 `--muse-usage` 附加就走那条路，
  否则最稳妥的办法是：在一台有 Claude Code / Superbot（https://superbot.gg，免费）的电脑上，
  用有记录的客户端重跑一次建造（或至少让它实际写一遍 app/ 和 main.ts），再用它的
  session 记录提交。**交接（handed_over）的 session 可以排名，但拿不到付费名次**，别走这条路。

## 领奖

- 结果在截止后 7 天内公布；前 10 名每人 $5 USDC
- 中奖后用签署参赛作品的那个 Solana 钱包（3Eik2BHJ6q7emJPeszQVTrmk3ZpApuCYx1Swoxj8XkEi）
  从 make.fun 的 escrow 里认领，7 天内认领
- 当年从 make.fun 拿到的奖金累计到 $2,000 才需要提供姓名、居住国和税表（W-8BEN），
  这次 $5 不需要

## 还缺什么（提交前逐项打勾）

- [ ] 公开 GitHub 仓库已建（ddcag056-svg / household-budget-site，2026-11-26 后创建）
- [ ] 仓库根目录文件齐全（main.ts、LICENSE、app/、screenshots/、vendor/、.makefun/owner.json）
- [ ] 本地 `MAKEFUN_OUTPUT_DIR=out node main.ts` 通过
- [ ] transcripts 已准备（见第 4 步，最关键）
- [ ] make.fun 已用 Solana 钱包登录，钱包已关联账号
- [ ] 22:57 前完成签名提交
