// 获取开关元素
const toggleSwitch = document.getElementById('toggleSwitch');
const statusText = document.getElementById('statusText');

// 从存储中加载当前状态
function loadSettings() {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(['isEnabled'], function(result) {
        // 处理可能的错误
        if (chrome.runtime.lastError) {
          console.error('加载配置时出错:', chrome.runtime.lastError);
          toggleSwitch.checked = true; // 默认启用
          updateStatusText(true);
          return;
        }
        
        const isEnabled = result.isEnabled !== undefined ? result.isEnabled : true; // 默认启用
        toggleSwitch.checked = isEnabled;
        updateStatusText(isEnabled);
        console.log('已加载配置：功能', isEnabled ? '启用' : '禁用');
      });
    }
  } catch (error) {
    console.error('加载设置时出错:', error);
    toggleSwitch.checked = true;
    updateStatusText(true);
  }
}

// 保存设置
function saveSettings(isEnabled) {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set({isEnabled: isEnabled}, function() {
        if (chrome.runtime.lastError) {
          console.error('保存配置时出错:', chrome.runtime.lastError);
          statusText.textContent = '保存失败，请重试';
          setTimeout(() => updateStatusText(isEnabled), 2000);
          return;
        }
        console.log('功能状态已保存：', isEnabled);
        // 添加保存成功的提示
        statusText.textContent = `保存成功！功能状态：${isEnabled ? '已开启' : '已关闭'}`;
        setTimeout(() => updateStatusText(isEnabled), 1500);
        
        // 如果是启用功能，立即向当前活动标签页注入脚本
        // if (isEnabled) {
        //   injectScriptToActiveTab();
        // }
      });
    }
  } catch (error) {
    console.error('保存设置时出错:', error);
    statusText.textContent = '保存失败，请重试';
    setTimeout(() => updateStatusText(isEnabled), 2000);
  }
}

// 向当前活动标签页注入脚本
// function injectScriptToActiveTab() {
//   try {
//     if (typeof chrome !== 'undefined' && chrome.tabs) {
//       // 获取当前活动标签页
//       chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
//         if (chrome.runtime.lastError || !tabs || tabs.length === 0) {
//           console.error('获取标签页时出错:', chrome.runtime.lastError);
//           return;
//         }
        
//         const activeTab = tabs[0];
//         console.log('准备向标签页注入脚本:', activeTab.url);
        
//         // 检查标签页URL是否匹配目标网站
//         if (activeTab.url && activeTab.url.includes('https://cme28.91huayi.com/course_ware/course_ware_polyv.aspx')) {
//           // 注入脚本
//           chrome.scripting.executeScript({
//             target: {tabId: activeTab.id},
//             function: processLocalStorage
//           }, function(results) {
//             if (chrome.runtime.lastError) {
//               console.error('注入脚本时出错:', chrome.runtime.lastError);
//               statusText.textContent = '注入脚本失败';
//               setTimeout(() => updateStatusText(toggleSwitch.checked), 2000);
//               return;
//             }
//             console.log('脚本注入成功');
//             statusText.textContent = '已立即执行脚本！';
//             setTimeout(() => updateStatusText(toggleSwitch.checked), 2000);
//           });
//         } else {
//           console.log('当前标签页URL不匹配目标网站');
//           statusText.textContent = '请先打开目标页面';
//           setTimeout(() => updateStatusText(toggleSwitch.checked), 2000);
//         }
//       });
//     }
//   } catch (error) {
//     console.error('注入脚本过程中出错:', error);
//     statusText.textContent = '执行脚本时出错';
//     setTimeout(() => updateStatusText(toggleSwitch.checked), 2000);
//   }
// }

// // 要注入到标签页的localStorage处理函数
// // 注意：此函数必须与content.js中的processLocalStorage函数保持同步
// // 由于Chrome扩展的安全限制，无法直接共享函数定义，需要手动保持同步
// function processLocalStorage() {
//   // 调用来源标识，用于日志区分
//   const source = 'popup';
//   console.log(`华医网助手：${source === 'popup' ? '通过配置界面触发' : '开始'}处理localStorage`);
  
//   // 获取所有localStorage的key
//   const keys = Object.keys(localStorage);
//   let modifiedCount = 0;
  
//   // 遍历所有key
//   keys.forEach(key => {
//     // 检查key的长度是否大于80
//     if (key.length > 80) {
//       try {
//         // 修改对应的value为99999
//         localStorage.setItem(key, '99999');
//         modifiedCount++;
//         console.log(`已将长度为${key.length}的${key}值修改为99999`);
//       } catch (error) {
//         console.error(`修改localStorage key: ${key}时出错:`, error);
//       }
//     }
//   });
  
//   console.log(`华医网助手：共修改了${modifiedCount}个localStorage项`);
//   return {modifiedCount: modifiedCount};
// }

// 更新状态文本和样式
function updateStatusText(isEnabled) {
  statusText.textContent = `功能状态：${isEnabled ? '已开启' : '已关闭'}`;
  
  // 更新样式，提供更好的视觉反馈
  if (isEnabled) {
    statusText.classList.add('active');
  } else {
    statusText.classList.remove('active');
  }
}

// 监听开关变化
toggleSwitch.addEventListener('change', function() {
  const isEnabled = this.checked;
  
  // 立即更新UI以提供反馈
  updateStatusText(isEnabled);
  
  // 保存到存储中
  saveSettings(isEnabled);
});

// 页面加载时立即加载设置
document.addEventListener('DOMContentLoaded', loadSettings);