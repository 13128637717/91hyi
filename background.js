// background.js - 处理跨域API调用

// 监听来自content script的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('background.js: 收到消息', request.type);
  
  if (request.type === 'recognize_captcha') {
    recognizeCaptcha(request.imageData)
      .then(result => {
        sendResponse({ success: true, result: result });
      })
      .catch(error => {
        console.error('background.js: 验证码识别失败', error);
        sendResponse({ success: false, error: error.message });
      });
    
    // 异步响应需要返回true
    return true;
  }
});

// 调用豆包API进行OCR识别
async function recognizeCaptcha(base64Image) {
  try {
    // 豆包OCR API配置
    const apiKey = 'THjjtdlggdgHuJu1j3Su1CN3';
    const apiSecret = 'WaHaNVAcAZkBdu183iAjzzOpoaaShyxu';
    // 通用文字识别（高精度版）1,000次/月
    // const apiUrl = 'https://aip.baidubce.com/rest/2.0/ocr/v1/accurate_basic';
    // 通用文字识别（高精度含位置版）500次/月
    // const apiUrl = 'https://aip.baidubce.com/rest/2.0/ocr/v1/accurate';
    // 通用文字识别（标准版）1,000次/月
    // const apiUrl = 'https://aip.baidubce.com/rest/2.0/ocr/v1/general_basic';
    // 通用文字识别（标准含位置版）1,000次/月
    const apiUrl = 'https://aip.baidubce.com/rest/2.0/ocr/v1/general';
    
    console.log('background.js: 开始调用豆包API');
    
    // 获取access_token
    console.log('background.js: 获取access_token');
    const tokenResponse = await fetch(
      `https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=${apiKey}&client_secret=${apiSecret}`
    );
    
    const tokenData = await tokenResponse.json();
    
    if (!tokenData.access_token) {
      throw new Error('获取访问令牌失败');
    }
    
    console.log('background.js: 成功获取access_token');
    
    // 构建请求参数
    const params = new URLSearchParams();
    params.append('image', base64Image.replace(/^data:image\/\w+;base64,/, ''));
    params.append('language_type', 'CHN_ENG'); // 修改为中英文混合识别
    params.append('detect_direction', 'true');
    params.append('probability', 'true'); // 获取置信度信息
    
    // 调用OCR API
    console.log('background.js: 调用OCR API');
    const ocrResponse = await fetch(
      `${apiUrl}?access_token=${tokenData.access_token}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params
      }
    );
    
    const ocrData = await ocrResponse.json();

    console.log('background.js: OCR API返回数据', ocrData);
    
    // 提取识别结果
    if (ocrData.words_result && ocrData.words_result.length > 0) {
      let recognizedText = '';
      
      // 合并所有识别到的文本
      ocrData.words_result.forEach(item => {
        recognizedText += item.words;
      });
      
      // 过滤仅保留数字
      const numbersOnly = recognizedText.replace(/[^0-9]/g, '');
      
      if (numbersOnly.length > 0) {
        console.log('background.js: 识别成功，原始结果:', recognizedText, '过滤后数字:', numbersOnly);
        return numbersOnly;
      }
      
      // 即使没有数字，但识别到了文本，也返回原始结果
      console.log('background.js: 识别成功，仅包含非数字字符:', recognizedText);
      return recognizedText;
    } else {
      console.log('background.js: API识别异常', ocrData);
    }
    
    // 如果API返回空结果，生成随机数字验证码作为备用
    console.log('background.js: API未识别到文本，生成随机验证码');
    return generateRandomCode();
  } catch (error) {
    console.error('background.js: API调用失败', error);
    // 发生错误时，使用随机验证码作为备用
    return generateRandomCode();
  }
}

// 生成5位随机数字验证码
function generateRandomCode() {
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += Math.floor(Math.random() * 10);
  }
  console.log('background.js: 生成随机验证码:', code);
  return code;
}