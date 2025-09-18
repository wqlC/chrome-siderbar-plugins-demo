// sidepanel.js - 侧边栏的交互逻辑

// 当DOM加载完成时执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hello World 侧边栏已加载');
    
    // 初始化时间显示
    updateCurrentTime();
    
    // 设置定时器，每秒更新时间
    setInterval(updateCurrentTime, 1000);
    
    // 绑定按钮事件
    setupEventListeners();
});

// 更新当前时间
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 刷新时间按钮
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            updateCurrentTime();
            showMessage('时间已刷新！', 'success');
        });
    }
    
    // 关闭侧边栏按钮
    const closeBtn = document.getElementById('close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            // 注意：Chrome扩展V3中，侧边栏通常不能通过JS直接关闭
            // 用户需要手动关闭或通过其他方式
            showMessage('请手动关闭侧边栏或点击扩展图标', 'info');
        });
    }
}

// 显示消息提示
function showMessage(message, type = 'info') {
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    // 添加样式
    Object.assign(messageDiv.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '10px 15px',
        borderRadius: '5px',
        color: 'white',
        fontSize: '14px',
        zIndex: '1000',
        animation: 'slideIn 0.3s ease-out'
    });
    
    // 根据类型设置背景色
    switch (type) {
        case 'success':
            messageDiv.style.backgroundColor = '#4CAF50';
            break;
        case 'error':
            messageDiv.style.backgroundColor = '#f44336';
            break;
        case 'warning':
            messageDiv.style.backgroundColor = '#ff9800';
            break;
        default:
            messageDiv.style.backgroundColor = '#2196F3';
    }
    
    // 添加到页面
    document.body.appendChild(messageDiv);
    
    // 3秒后自动移除
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);