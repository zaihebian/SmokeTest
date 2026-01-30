# Smoke Test Engine - 前端修改说明文档

## 版本信息
- **版本**: v1.1.0
- **日期**: 2026年1月28日
- **修改类型**: 前端优化 + 用户体验改进

---

## 一、修改背景

根据甲方反馈，本次修改主要解决以下问题：

### 问题 1: Landing Page 导航栏问题
> "在 landing page 的界面，不应该展示最上边的几个按钮，因为几个按钮是给用户看的，不是给用户的用户看的。但是 landing page 是用户用来测试他的用户要不要点击。"

**解读**: Landing Page 是"用户的用户"（即目标客户）访问的页面，应该是一个纯净的产品落地页，不应该包含任何管理界面元素（如导航栏、Dashboard 链接等）。

### 问题 2: 中间区域显示问题
> "中间那个地方的一小块露不出来"

**解读**: 页面布局存在显示问题，需要修复 Hero Section 的样式。

### 产品定位明确
甲方明确了产品的两个核心价值：
1. **一键生成测试网站** - 这是相比 Unbounce 的差异化卖点
2. **收集数据并评估** - 多测试数据对比功能

---

## 二、修改内容

### 2.1 Landing Page 组件重构

**文件**: `frontend/src/pages/LandingPage.jsx`

#### 技术改动:

```jsx
// 修改前: Landing Page 可能继承全局导航
// 修改后: 完全独立的纯净页面，无任何管理元素

function LandingPage() {
  // ... 
  return (
    <div className="landing-page">
      {/* 
        注意：这里故意不包含任何导航栏或管理按钮
        这是一个纯净的测试页面，模拟真实的产品落地页
      */}
      
      {/* Hero Section - 主要转化区域 */}
      <section className="landing-hero">
        {/* 背景效果 */}
        <div className="landing-bg-pattern"></div>
        <div className="landing-glow glow-1"></div>
        <div className="landing-glow glow-2"></div>
        <div className="landing-glow glow-3"></div>
        
        {/* 内容区域 */}
        <div className="landing-hero-content">
          {/* Badge + Headline + Value + Form */}
        </div>
      </section>
      
      {/* Trust + Features + Social Proof + Footer */}
    </div>
  )
}
```

#### 新增页面结构:

| 区域 | 功能 | 转化目的 |
|------|------|----------|
| Hero Section | 主要转化区域 | 邮箱收集 |
| Trust Indicators | 信任背书 | 降低决策门槛 |
| Features Section | 功能展示 | 强化价值认知 |
| Social Proof | 客户背书 | 增加可信度 |
| Final CTA | 二次转化机会 | 提高转化率 |
| Footer | 页面收尾 | 完整性 |

### 2.2 Landing Page 样式重构

**文件**: `frontend/src/styles/landing.css`

#### 关键 CSS 技术:

```css
/* 1. 响应式字体大小 - 使用 clamp() */
.landing-headline {
  font-size: clamp(2.5rem, 6vw, 4rem);  /* 最小 2.5rem, 理想 6vw, 最大 4rem */
}

/* 2. 动态背景光效 */
.landing-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  opacity: 0.6;
}

@keyframes float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-30px) scale(1.05); }
}

/* 3. 表单容器整体 focus 效果 */
.landing-input-group:focus-within {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 4px var(--accent-glow);
}

/* 4. 成功状态的缩放动画 */
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
```

### 2.3 Demo HTML 更新

**文件**: `demo.html`

#### 关键修改:

```javascript
// 页面切换时隐藏管理导航
function showPage(pageName) {
  // ...
  
  // Hide admin nav on landing page (clean test page)
  const adminNav = document.getElementById('admin-nav');
  if (pageName === 'landing') {
    adminNav.style.display = 'none';  // 隐藏导航栏
    if (state.project) {
      trackEvent('visit');
    }
  } else {
    adminNav.style.display = 'flex';  // 显示导航栏
  }
}
```

---

## 三、技术方案

### 3.1 页面角色分离

```
┌─────────────────────────────────────────────────────────────┐
│                      页面角色分离                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   管理员页面 (有导航栏)         测试页面 (无导航栏)          │
│   ┌─────────────────┐          ┌─────────────────┐         │
│   │  Home Page      │          │  Landing Page   │         │
│   │  Create Page    │          │  (纯净页面)      │         │
│   │  Dashboard      │          │                 │         │
│   └─────────────────┘          └─────────────────┘         │
│          │                              │                   │
│          │                              │                   │
│     创业者使用                    目标客户访问               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 CSS 设计系统

使用 CSS Variables 实现主题一致性：

```css
:root {
  /* 颜色系统 */
  --bg-primary: #0a0a0f;
  --accent-primary: #6366f1;
  --accent-glow: rgba(99, 102, 241, 0.3);
  
  /* 间距系统 */
  --space-md: 16px;
  --space-lg: 24px;
  
  /* 圆角系统 */
  --radius-md: 12px;
  --radius-lg: 16px;
  
  /* 动画系统 */
  --transition-base: 250ms ease;
}
```

### 3.3 动画效果

| 动画名称 | 用途 | CSS |
|----------|------|-----|
| `fadeInUp` | 元素入场 | 透明度 + Y轴位移 |
| `fadeInDown` | Badge 入场 | 透明度 + Y轴反向位移 |
| `pulse` | 状态指示点 | 透明度 + 缩放循环 |
| `float` | 背景光效 | Y轴浮动 + 缩放 |
| `scaleIn` | 成功状态 | 透明度 + 缩放 |
| `spin` | 加载动画 | 360° 旋转 |

---

## 四、解决的问题

### ✅ 问题 1: Landing Page 导航栏

**解决方案**: 
- Landing Page 组件完全独立，不包含任何导航元素
- Demo HTML 中通过 JavaScript 动态隐藏导航栏
- 路由设计上 `/landing/:projectId` 与管理页面完全分离

**效果**:
- 目标客户访问的是一个专业的产品落地页
- 页面看起来像一个真实的产品网站
- 提高测试的真实性和可信度

### ✅ 问题 2: 中间区域显示问题

**解决方案**:
- 重构 Hero Section 布局
- 使用 `min-height: 100vh` 确保全屏显示
- 添加 `overflow: hidden` 防止背景效果溢出
- 响应式设计适配各种屏幕尺寸

**效果**:
- Hero 区域完整显示，无截断
- 移动端自适应布局
- 背景光效正确渲染

---

## 五、与竞品对比

### Unbounce vs Smoke Test Engine

| 功能 | Unbounce | Smoke Test Engine |
|------|----------|-------------------|
| 页面创建 | 需要手动编辑拖拽 | **一键 AI 生成** |
| 上手难度 | 中等 | **极低** |
| 价格 | $99+/月 | 待定 |
| 数据追踪 | ✅ | ✅ |
| A/B 测试 | ✅ | 规划中 |
| AI 对话 | ❌ | ✅ |

### 我们的差异化优势

1. **一键生成** - 用户只需输入业务描述，AI 自动生成完整落地页
2. **即时测试** - 无需设计技能，秒级部署
3. **AI 对话** - 自动化 lead 资格认定

---

## 六、未来升级路径

根据甲方规划，后续版本将支持：

```
Phase 2: 增强内容输入
├── 上传文字和图片
├── 图片存储到云端 (AWS S3 / Cloudinary)
└── 富文本编辑器

Phase 3: AI 内容生成
├── OpenAI API 集成
├── 生成页面结构 JSON
├── 生成营销文案
└── 生成 SEO 文本

Phase 4: 自动化建站
├── 布局模板映射
├── Webflow API 集成
├── WordPress API 集成
└── 自定义域名支持

Phase 5: 监测与分析
├── 实时数据看板
├── 多测试对比分析
├── 转化漏斗可视化
└── 自动报告生成
```

---

## 七、文件变更清单

| 文件 | 变更类型 | 说明 |
|------|----------|------|
| `frontend/src/pages/LandingPage.jsx` | 重写 | 纯净落地页组件 |
| `frontend/src/styles/landing.css` | 重写 | 新的落地页样式 |
| `demo.html` | 重写 | 更新演示页面 |
| `CHANGELOG.md` | 新增 | 本文档 |

---

## 八、测试建议

### 功能测试

1. **Landing Page 独立性**
   - 直接访问 `/landing/{projectId}` 
   - 确认无导航栏显示
   - 确认页面完整渲染

2. **表单提交**
   - 输入邮箱并提交
   - 确认成功状态显示
   - 确认数据记录到 Dashboard

3. **响应式测试**
   - 桌面端 (1920px, 1440px, 1024px)
   - 平板端 (768px)
   - 移动端 (375px, 320px)

### 视觉测试

1. **背景光效** - 确认 blur 效果正常
2. **动画流畅度** - 确认 60fps 无卡顿
3. **字体渲染** - 确认 Google Fonts 加载

---

## 九、部署说明

```bash
# 1. 更新代码
cd smoke-test-engine
git pull origin main

# 2. 重新构建 Docker 镜像
docker-compose build --no-cache frontend

# 3. 重启服务
docker-compose up -d

# 4. 验证部署
curl http://localhost:3000/landing/test123
```

---

**文档编写**: Development Team  
**审核状态**: 待审核  
**下次更新**: 根据甲方反馈
