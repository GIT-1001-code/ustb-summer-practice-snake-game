# 贪吃蛇小游戏

## 项目简介

这是一个使用 HTML、CSS 和 JavaScript 实现的简单贪吃蛇小游戏。项目无需安装额外依赖，直接用浏览器打开即可运行，适合用于课堂展示和代码托管提交。

## 功能说明

- 方向键或 WASD 控制蛇移动
- 吃到红色食物后得分增加
- 撞墙或撞到自己后游戏结束
- 支持开始游戏和重新开始

## 运行环境

- 任意现代浏览器，例如 Chrome、Edge、Safari、Firefox
- 不需要安装 Node.js、Python 包或其他第三方依赖

## 运行方法

方法一：直接打开文件

```bash
open index.html
```

方法二：使用 Python 启动本地静态服务

```bash
python3 -m http.server 8000
```

然后在浏览器访问：

```text
http://localhost:8000
```

## 项目结构

```text
snake-game/
├── .gitignore
├── README.md
├── game.js
├── index.html
└── style.css
```

## 课堂作业说明

本项目用于小学期实习 Git/GitHub 代码托管作业。作业核心是基于小游戏项目进行 Git 初始化，创建 GitHub 远程仓库，并推送项目代码。

## 后续提交方式

推送到 GitHub 后，将远程仓库链接发送到钉钉群。

如果以 `src/snake-game/` 作为独立仓库提交，可在本目录执行：

```bash
git init
git add .
git commit -m "Add snake game"
git branch -M main
git remote add origin <你的 GitHub 仓库地址>
git push -u origin main
```

如果以整个 `ustb-summer-practice-ai-project/` 作为仓库提交，可回到项目根目录后执行同类命令。
