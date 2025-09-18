// background.js - 服务工作者，处理扩展的后台逻辑

// 当扩展安装时执行
chrome.runtime.onInstalled.addListener(() => {
  console.log('Hello World Sidebar 扩展已安装');
});

// 监听扩展图标点击事件
chrome.action.onClicked.addListener(async (tab) => {
  try {
    // 打开侧边栏
    await chrome.sidePanel.open({
      tabId: tab.id
    });
    console.log('侧边栏已打开');
  } catch (error) {
    console.error('打开侧边栏时出错:', error);
  }
});

// 监听标签页更新事件
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('页面加载完成:', tab.url);
  }
});