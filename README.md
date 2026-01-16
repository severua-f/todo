# 📝 待办事项应用

一个简单但功能完整的待办事项应用,适合前端初学者练手。使用纯 HTML、CSS 和 JavaScript 开发,不依赖任何框架。

## ✨ 功能特性

- ✅ 添加新的待办事项
- ✅ 标记待办事项为完成/未完成
- ✅ 删除单个待办事项
- ✅ 清空所有已完成的待办事项
- ✅ 实时统计(总计、已完成、未完成)
- ✅ 数据持久化(使用 localStorage)
- ✅ 响应式设计,支持移动端
- ✅ 美观的渐变背景和动画效果

## 🚀 如何使用

### 方法一:直接打开
1. 找到项目文件夹中的 `index.html`
2. 双击打开,或右键选择用浏览器打开
3. 开始使用!

### 方法二:使用 VS Code Live Server(推荐)
1. 在 VS Code 中安装 "Live Server" 扩展
2. 右键点击 `index.html`,选择 "Open with Live Server"
3. 浏览器会自动打开应用

## 📂 项目结构

```
todo-app/
├── index.html      # 页面结构
├── style.css       # 样式设计
├── app.js          # 交互逻辑
└── README.md       # 项目说明
```

## 💡 学习要点

### HTML 部分 (index.html)
- **语义化标签**: 使用合适的 HTML 标签组织内容
- **表单元素**: `input`、`button` 等交互元素
- **ID 和 Class**: 用于 CSS 样式和 JavaScript 选择
- **外部文件引用**: 如何引入 CSS 和 JS 文件

### CSS 部分 (style.css)
- **Flexbox 布局**: 使用 `display: flex` 实现灵活布局
- **渐变背景**: `linear-gradient()` 创建美观背景
- **过渡动画**: `transition` 属性实现平滑效果
- **伪类选择器**: `:hover`、`:focus` 等交互状态
- **响应式设计**: 适配不同屏幕尺寸

### JavaScript 部分 (app.js)
- **DOM 操作**: 获取和修改页面元素
- **事件监听**: 响应用户的点击和键盘操作
- **数组操作**: `push`、`filter`、`forEach` 等方法
- **对象使用**: 创建和操作数据对象
- **本地存储**: 使用 `localStorage` 保存数据
- **条件判断**: `if/else` 语句控制流程
- **函数封装**: 将功能模块化

## 🎯 核心知识点详解

### 1. 如何获取页面元素
```javascript
const todoInput = document.getElementById('todoInput');
```
使用 `getElementById()` 通过元素的 ID 获取元素。

### 2. 如何监听事件
```javascript
addBtn.addEventListener('click', addTodo);
```
使用 `addEventListener()` 监听用户操作,如点击、输入等。

### 3. 如何操作数组
```javascript
todos.unshift(todo);  // 在数组开头添加元素
todos.filter(item => item.completed);  // 过滤数组
```

### 4. 如何保存数据
```javascript
localStorage.setItem('todos', JSON.stringify(todos));  // 保存
const savedTodos = localStorage.getItem('todos');  // 读取
```

## 🔧 进阶改进建议

完成基础功能后,可以尝试添加以下功能:

1. **编辑功能**: 双击待办事项可以编辑内容
2. **分类标签**: 为待办事项添加不同的分类(工作、学习、生活等)
3. **优先级**: 设置待办事项的优先级(高、中、低)
4. **截止日期**: 为待办事项添加到期时间
5. **搜索功能**: 搜索特定的待办事项
6. **拖拽排序**: 使用拖拽调整待办事项顺序
7. **数据导出**: 导出待办事项为 JSON 或 CSV 文件
8. **主题切换**: 添加深色模式/浅色模式切换

## 🐛 常见问题

### 数据丢失了怎么办?
- 数据保存在浏览器的 localStorage 中
- 清除浏览器缓存会导致数据丢失
- 不同浏览器的数据是独立的

### 如何查看存储的数据?
1. 在浏览器中按 F12 打开开发者工具
2. 切换到 "Application" 或 "存储" 标签
3. 左侧找到 "Local Storage"
4. 点击查看存储的数据

### 如何修改样式?
- 打开 `style.css` 文件
- 修改颜色、大小、间距等属性
- 保存后刷新浏览器查看效果

## 📚 学习资源推荐

- [MDN Web 文档](https://developer.mozilla.org/zh-CN/) - 最权威的前端文档
- [JavaScript.info](https://zh.javascript.info/) - 现代 JavaScript 教程
- [CSS-Tricks](https://css-tricks.com/) - CSS 技巧和教程
- [FreeCodeCamp](https://www.freecodecamp.org/) - 免费的编程课程

## 📝 练习建议

1. **先理解**: 仔细阅读代码注释,理解每一行代码的作用
2. **后修改**: 尝试修改样式、颜色、文字等
3. **再扩展**: 参考"进阶改进建议"添加新功能
4. **多实践**: 尝试从零开始自己写一遍

## 🎓 下一步学习方向

掌握这个项目后,可以学习:
- JavaScript ES6+ 新特性
- 前端框架(Vue.js、React)
- 版本控制工具(Git)
- 前端工程化工具(Webpack、Vite)

---

祝你学习愉快!💪 如有问题,欢迎随时提问。
