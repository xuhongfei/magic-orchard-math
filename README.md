# 🍎 魔法果园算数屋 (Magic Orchard Math)

专为 **4-6 岁幼儿园小朋友** 打造的 **10 以内加减法** 绘本风启蒙网页小游戏。纯静态前端零依赖，支持电脑、iPad 平板与手机触屏，**发布到 GitHub Pages 即可打开链接直接玩**！

## ✨ 教学与交互亮点

- **零门槛全语音引导**：内置中文语音播报题目与数字（Web Speech API）+ 温柔圆润的木琴/咀嚼合成音效（Web Audio API），不识字的小朋友也能独立上手。
- **具象点数（一一对应教学）**：舞台上的每一颗水果都可以点击！点一下就 Q 弹跳起、亮起编号泡泡 `1, 2, 3…`，伴随上升音阶木琴音和中文报数。
- **看得见的加减法故事**：
  - **摘果子（加法）**：蓝色与粉色软垫篮子分区展示，第二组水果蹦跳飞入，颜色与下方算式积木一一对应。
  - **吃果子（减法）**：小动物伙伴张嘴“咔嚓咔嚓”吃掉对应数量的水果，留下虚线果印，孩子一眼看懂“少了几个、还剩几个”。
- **蒙氏十格盘视图（Ten-Frame）**：游戏过程中可一键在「果篮视图」与「十格盘视图」间切换，帮助建立“满 5”“满 10”的数感。
- **零挫折防挫败脚手架**：答错没有刺眼红叉或警报，而是温柔鼓励、选项自动浮现辅助小圆点，点击「👆 帮我数」还能一颗一颗带孩子数出答案。
- **正向激励收集系统**：答对得星星、放彩带，集满星星解锁 4 只原创手绘动物伙伴（小熊豆豆、小兔棉花、熊猫团团、小鸭嘎嘎）与 6 枚果园贴纸！
- **4 大模式 + 双难度**：摘果子（加法）、吃果子（减法）、彩虹挑战（混合）、数数乐园（4岁启蒙自由增减），右上角可随时切换 **🌸 5以内 / ☀️ 10以内**。

## 🚀 本地运行

因为使用了原生 ES Modules，建议用任意静态服务器启动：

```bash
cd magic-orchard-math
python3 -m http.server 8080
```

然后打开浏览器访问 `http://localhost:8080` 即可游玩。

## 🌐 发布到 GitHub Pages 直接玩

本项目已内置 `.nojekyll` 和 GitHub Actions 自动部署配置（`.github/workflows/deploy-pages.yml`）：

1. 在 GitHub 上新建一个公开仓库（例如 `magic-orchard-math`）。
2. 将本项目推送到 `main` 分支：
   ```bash
   git init -b main
   git add .
   git commit -m "feat: create Magic Orchard Math game"
   git remote add origin https://github.com/<你的用户名>/magic-orchard-math.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings → Pages**，在 **Build and deployment → Source** 中选择 **GitHub Actions**（或选择 **Deploy from a branch → main / root**）。
4. 等待约 30 秒，即可通过 `https://<你的用户名>.github.io/magic-orchard-math/` 在手机、iPad 和电脑上直接游玩！
