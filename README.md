# 🚀 GitHub Actions CI/CD 实操项目

## 项目结构

```
github-actions-demo/
├── .github/workflows/
│   ├── ci.yml              # 工作流1: 基础CI（Lint + 测试矩阵）
│   ├── docker-publish.yml   # 工作流2: Docker构建 + 推送到GHCR
│   └── deploy.yml           # 工作流3: 多环境部署（dev→staging→prod）
├── src/
│   └── index.js             # Node.js HTTP 服务
├── test/
│   └── app.test.js          # 集成测试
├── Dockerfile                # 多阶段 Docker 构建
└── package.json
```

## 三个工作流详解

### 1. CI Pipeline (`ci.yml`)
- **触发**: push / PR 到 main 分支
- **Lint job**: 代码静态检查
- **Test job**: Node.js 20/22/24 三版本矩阵并行测试
- **依赖**: test 等 lint 通过才运行

### 2. Docker Build & Publish (`docker-publish.yml`)
- **触发**: push 到 main（CI 通过后）
- **步骤**: 登录 GHCR → 提取标签 → 多阶段构建 → 推送镜像
- **缓存**: 使用 GitHub Actions Cache 加速构建

### 3. Deploy Pipeline (`deploy.yml`)
- **触发**: Docker 发布完成后自动触发，也支持手动选择环境
- **流程**: dev（自动）→ staging（自动）→ production（需审批）
- **Environment**: 利用 GitHub Environment 功能管理密钥和审批

## 本地运行

```bash
npm install
npm test          # 运行测试
npm start         # 启动服务 http://localhost:3000
docker build -t demo:local .   # 本地构建镜像
```

## 推送到 GitHub

```bash
# 1. 在 GitHub 上创建仓库 github-actions-demo
# 2. 推送代码
git init
git add .
git commit -m "feat: CI/CD demo project"
git remote add origin https://github.com/bob5829/github-actions-demo.git
git push -u origin main

# 3. 到 Actions 页面查看流水线运行！
```
