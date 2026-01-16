// ===== 1. 获取页面元素 =====
// 使用 document.getElementById() 获取 HTML 中的元素
const todoInput = document.getElementById('todoInput'); // 输入框
const addBtn = document.getElementById('addBtn'); // 添加按钮
const todoList = document.getElementById('todoList'); // 待办事项列表
const clearBtn = document.getElementById('clearBtn'); // 清空按钮
const totalCount = document.getElementById('totalCount'); // 总计数
const completedCount = document.getElementById('completedCount'); // 已完成计数
const pendingCount = document.getElementById('pendingCount'); // 未完成计数

// 自定义提示框和确认框元素
const toast = document.getElementById('toast'); // 提示框
const confirmModal = document.getElementById('confirmModal'); // 确认框
const confirmMessage = document.getElementById('confirmMessage'); // 确认框消息
const confirmYes = document.getElementById('confirmYes'); // 确认按钮
const confirmNo = document.getElementById('confirmNo'); // 取消按钮

// ===== 2. 定义数据数组 =====
// 用来存储所有的待办事项
let todos = [];

// ===== 3. 页面加载时初始化 =====
// 当页面加载完成后,从本地存储读取数据
window.addEventListener('load', function() {
    loadFromLocalStorage(); // 从本地存储加载数据
    renderTodos(); // 渲染待办事项列表
});

// ===== 4. 添加待办事项功能 =====
// 点击添加按钮时触发
addBtn.addEventListener('click', addTodo);

// 按下回车键时也触发添加
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 添加待办事项的函数
function addTodo() {
    // 获取输入框的值并去除首尾空格
    const text = todoInput.value.trim();

    // 如果输入为空,则不添加
    if (text === '') {
        showToast('请输入待办事项内容!');
        return;
    }

    // 创建一个新的待办事项对象
    const todo = {
        id: Date.now(), // 使用当前时间戳作为唯一 ID
        text: text, // 待办事项文本
        completed: false // 完成状态,默认为未完成
    };

    // 将新待办事项添加到数组开头
    todos.unshift(todo);

    // 清空输入框
    todoInput.value = '';

    // 保存到本地存储
    saveToLocalStorage();

    // 重新渲染列表
    renderTodos();
}

// ===== 5. 渲染待办事项列表 =====
function renderTodos() {
    // 清空当前列表
    todoList.innerHTML = '';

    // 如果没有待办事项,显示提示信息
    if (todos.length === 0) {
        todoList.innerHTML = '<li class="empty-state">暂无待办事项,快来添加一个吧!</li>';
        updateStats();
        return;
    }

    // 遍历所有待办事项
    todos.forEach(function(todo) {
        // 创建列表项元素
        const li = document.createElement('li');
        li.className = 'todo-item';

        // 如果已完成,添加 completed 类名
        if (todo.completed) {
            li.classList.add('completed');
        }

        // 设置列表项的 HTML 内容
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${todo.text}</span>
            <button class="delete-btn">删除</button>
        `;

        // 获取复选框和删除按钮
        const checkbox = li.querySelector('input[type="checkbox"]');
        const deleteBtn = li.querySelector('.delete-btn');

        // 复选框点击事件 - 切换完成状态
        checkbox.addEventListener('change', function() {
            toggleTodo(todo.id);
        });

        // 删除按钮点击事件
        deleteBtn.addEventListener('click', function() {
            deleteTodo(todo.id);
        });

        // 将列表项添加到列表中
        todoList.appendChild(li);
    });

    // 更新统计信息
    updateStats();
}

// ===== 6. 切换待办事项完成状态 =====
function toggleTodo(id) {
    // 找到对应的待办事项
    const todo = todos.find(function(item) {
        return item.id === id;
    });

    // 如果找到了,切换完成状态
    if (todo) {
        // 保存切换前的状态
        const wasCompleted = todo.completed;

        // 切换完成状态
        todo.completed = !todo.completed;

        // 如果是从未完成变为完成,显示鼓励提示
        if (!wasCompleted && todo.completed) {
            showToast('太棒了，又完成了一个任务🎉');
        }

        saveToLocalStorage();
        renderTodos();
    }
}

// ===== 7. 删除待办事项 =====
function deleteTodo(id) {
    // 过滤掉要删除的项
    todos = todos.filter(function(item) {
        return item.id !== id;
    });

    saveToLocalStorage();
    renderTodos();
}

// ===== 8. 清空已完成的待办事项 =====
clearBtn.addEventListener('click', async function() {
    // 过滤掉已完成的项
    const completedTodos = todos.filter(function(todo) {
        return todo.completed;
    });

    if (completedTodos.length === 0) {
        showToast('没有已完成的待办事项!');
        return;
    }

    // 使用自定义确认框
    const confirmed = await showConfirm(`确定要清空 ${completedTodos.length} 个已完成的待办事项吗?`);

    if (confirmed) {
        todos = todos.filter(function(todo) {
            return !todo.completed;
        });

        saveToLocalStorage();
        renderTodos();
        showToast('已清空完成的待办事项!');
    }
});

// ===== 9. 更新统计信息 =====
function updateStats() {
    // 总数
    const total = todos.length;

    // 已完成数量
    const completed = todos.filter(function(todo) {
        return todo.completed;
    }).length;

    // 未完成数量
    const pending = total - completed;

    // 更新页面显示
    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

// ===== 10. 本地存储功能 =====
// 保存到本地存储
function saveToLocalStorage() {
    // 将数组转换为 JSON 字符串并保存
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 从本地存储加载
function loadFromLocalStorage() {
    // 获取保存的数据
    const savedTodos = localStorage.getItem('todos');

    // 如果有数据,解析并赋值给 todos 数组
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
}

// ===== 11. 自定义提示框功能 =====
// 显示提示消息 (替代 alert)
function showToast(message, duration = 2000) {
    // 设置提示消息
    toast.textContent = message;

    // 显示提示框
    toast.classList.add('show');

    // 指定时间后自动隐藏
    setTimeout(function() {
        toast.classList.remove('show');
    }, duration);
}

// ===== 12. 自定义确认框功能 =====
// 显示确认对话框 (替代 confirm)
// 返回一个 Promise,用户点击确定返回 true,点击取消返回 false
function showConfirm(message) {
    return new Promise(function(resolve) {
        // 设置确认消息
        confirmMessage.textContent = message;

        // 显示确认框
        confirmModal.classList.add('show');

        // 点击确定按钮
        function handleYes() {
            confirmModal.classList.remove('show');
            cleanup();
            resolve(true); // 返回 true
        }

        // 点击取消按钮
        function handleNo() {
            confirmModal.classList.remove('show');
            cleanup();
            resolve(false); // 返回 false
        }

        // 清理事件监听器
        function cleanup() {
            confirmYes.removeEventListener('click', handleYes);
            confirmNo.removeEventListener('click', handleNo);
        }

        // 添加事件监听
        confirmYes.addEventListener('click', handleYes);
        confirmNo.addEventListener('click', handleNo);
    });
}
