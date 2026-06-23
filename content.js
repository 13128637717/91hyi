window.alert = function() { return false; }
// 当页面加载完成后执行
window.addEventListener('load', function() {
  window.alert = function() { return false; }
  // 获取已有的正确答案数据
  // deepseek 回答文本文件中单选题、多选题、判断题题目的答案。把题目和答案构建一个Map，key为题目，value为答案，并去除key和value中的空格。对于单选题，选择正确答案的选项文本。对于多选题，选择所有正确答案的选项文本，并用"&"拼接。对于判断题，根据真假用"判断题Y"或"判断题N"表示。
  let localExamAnAnswer = {
    "对于违反《九项准则》要求的工作人员，按照管理权限依法依规处理。依据（）等规定的由所在单位给予批评教育、取消当年评优评职资格或低聘、缓聘、解职待聘、解聘等措施，由所在单位依法作出处理": "《医疗机构从业人员行为规范》",
    "关于捐赠叙述有误的是（）": "捐赠的主体必须是法人或者组织机构",
    "《民法典》第1219条规定 需要实施手术、特殊检查、特殊治疗的，医务人员应当及时向患者（）医疗风险、替代医疗方案等情况，并取得其（）": "具体说明，明确同意",
    "坚持（）原则，共建公平就医环境": "平等",
    "卫生健康单位不得接受（）捐赠": "附带政治目的及其他意识形态倾向",
    "533健康管理工程中的第二个“3”指的是": "健康管理的覆盖面，即“三全”，全人群、全方位、全周期",
    "533健康管理工程中的“5”指的是": "5G支撑",
    "下列哪项不是健康管理的三部曲": "总结和评估健康管理的效果",
    "影响健康因素中的社会经济环境因素不包括": "生产环境中产生的有害物质",
    "“三早”健康管理的理念指的是": "早筛查，早评估，早干预",
    "以1家三级医院为牵头单位，联合若干城市二级医院、康复医院、护理院以及社区卫生服务中心，构建“1+X”医联体，纵向整合医疗资源，形成资源共享、分工协作的管理模式是（）": "城市医疗集团",
    "以“县医院为龙头，乡镇卫生院为枢纽，村卫生室为基础”的县乡一体化管理，并与乡村一体化有效衔接，充分发挥县医院的城乡纽带作用和县域龙头作用的管理模式是（）": "县域医疗共同体",
    "根据区域内医疗机构优势专科资源，以一所医疗机构特色专科为主，联合其他医疗机构相同专科技术力量，形成区域内若干特色专科中心的管理模式是（）": "专科联盟",
    "分级诊疗制度的内容，错误的是（）": "密切协作",
    "医联体建设的四种组织模式是（）": "以上均是",
    "可改变的行为因素（）": "饮食",
    "下列哪项措施不能有效预防冠心病（）": "多吃动物脂肪和高胆固醇血食物",
    "不是慢性病风险因素的是哪项（）": "高血压",
    "慢性病特点，不包括（）": "治疗简单",
    "四种健康状态除外（）": "BMI:25kg/m2",
    "xxxxx四种健康状态除外（）": "BMI:25kg/m2",
    "建立医防融合工作的机制不包括": "利益融合",
    "实施健康中国战略提出的是": "中共十九届一中全会",
    "制定绩效考核的指标体系不应包含": "服务收入",
    "全生命周期的健康服务包括": "以上都包括",
    "新时代卫生与健康工作方针": "以上全是",
    "二级医院在骨质疏松分级诊疗中的职责不包括（）": "对于辖区内居住的中、老年居民进行骨质疏松的筛查",
    "下面哪一类药物不属于骨质疏松常用治疗药物（）": "糖皮质激素，如泼尼松、地塞米松",
    "社区骨质疏松管理对象可分为（）": "以上都是",
    "三级医院在骨质疏松分级诊疗中的职责包括（）": "以上都是",
    "一级医院在骨质疏松筛查时如遇到以下情况，可转诊至上级医院（）": "以上都是",
    "以下何为老年高血压最主要的特点（）": "以单纯收缩压升高多见",
    "男性，61岁，患高血压，同时伴有2型糖尿病，尿蛋白（+），最佳降压药物是（）": "ACEI",
    "下列哪一类药不属于降压药 （）": "阿司匹林",
    "下列哪项不是缓解高血压的有效措施（）": "适量有规律的无氧运动",
    "某病人初测血压为180/110mmHg,应建议在什么时间内随诊处理 （）": "立即处理",
    "创伤现场急救止血最常用的方法是（）": "直接压迫止血",
    "创伤性休克失代偿期的表现不包括（）": "发热",
    "治疗感染性休克时，强的松的用量不要超过（）": "300mg/d",
    "过敏性休克的临床表现中最为危急的是（）": "声门水肿",
    "以下哪项不是休克的诊断标准之一（）": "尿量增多",
    "药物过敏反应占所有不良反应的（）": "10%--15%",
    "引起迟发型药物过敏反应的药物不包括（）": "内酰胺类抗生素",
    "门诊患者出现药物不良反应占（）": "0.25",
    "速发型药物过敏反应不包括（）": "固定性药疹",
    "药物过敏中药物相关因素不包括（）": "既往的药物反应",
    "发生药物过敏性休克，注射肾上腺素成人最大给药剂量不超过（）": "0.5mg",
    "对青霉素过敏的病人，其发生过敏反应的机理是由于青霉素进入人体，刺激机体产生（），使再次接触青霉素后发生过敏反应": "IgE",
    "发生药物过敏性休克的呼吸道阻塞症状临床表现不包括（）": "呕吐",
    "（）是药物过敏性休克最早出现的征兆": "皮肤粘膜表现",
    "各种类型休克基本病理变化是（）": "有效循环血量锐减",
    "药物过敏反应属于（）": "B型不良反应",
    "感染性休克的感染诊断指标不包括（）": "BNP",
    "下列不是心源性休克诱发因素的是（）": "痛风",
    "药物过敏性休克可以引起的症状不包括（）": "神情激动、血压升高",
    "下列药物中，那个不能用来治疗过敏（）": "西洛他唑",
    "接受青霉素治疗的病人，如果停药（）天以上，必须重新做过敏试验": "3",
    "去甲肾上腺素静脉滴注外漏时应选用的药物是（）": "酚妥拉明",
    "使用破伤风抗毒素（）天以上，再次使用时，需要再次做过敏试验": "7",
    "下述哪个药物属于抗过敏平喘（）": "色甘酸钠",
    "青霉素引起过敏性休克时首选药物是（）": "肾上腺素",
    "过敏性休克最常见的临床表现是（）": "呼吸道梗阻",
    "过敏性休克最早出现的临床表现是（）": "皮肤黏膜表现",
    "过敏性休克首选的特效药物是（）": "肾上腺素",
    "下述药物一般不会引起过敏性休克的是（）": "降压药",
    "过敏性休克的抢救措施，错误的是（）": "补液要缓慢",
    "模糊控制的核心思想是？": "模仿人类思维处理模糊信息",
    "生成式人工智能AGI的核心功能是？": "生成新的文本、图像、音频等数据",
    "质量预测的核心目标是？": "通过数据建模预测产品或服务的质量水平",
    "过拟合现象的主要原因是？": "模型在训练集上过度学习噪声",
    "ChatGPT或DeepSeek的本质是？": "具备大规模参数的函数表达式",
    "深度学习在缺陷检测中的核心突破是?": "自动提取特征",
    "在人工神经网络模型中，以下属于神经网络基本组成结构的是?": "神经元",
    "下列属于传统教育体制弊端的是哪些？": "忽视学生个性化差异&偏重理论知识考核&缺乏实践能力培养",
    "工业机器人的分类依据包括？": " 结构形式&驱动方式&应用领域",
    "机器学习的基本流程包括构造一个机器学习系统，主要步骤包括？": "模型设计&模型训练&模型测试&模型选择",
    "课程中提到的AI赋能制造业的场景包括哪些？": "智能排产与视觉质检&设备预测性维护&动态需求预测与库存优化&智能工厂制造流程动态优化",
    "下列关于图灵测试的说法中，正确的是？": "可以判断机器是否具有人类的思维能力&是一种假想实验&可以判断机器是否具有智能",
    "随机森林算法的特点有？": "基于集成学习思想&对高维数据友好",
    "在机器学习中，过拟合会导致模型在训练集和测试集上的性能差异很大。": "判断题Y",
    "智能控制技术是单一学科领域，与人工智能无关。": "判断题N",
    "数据可视化需要以精确可靠的变量编程进行映射和动态关联，实现各种数据与变量之间一对一的同步显示。": "判断题Y",
    "数字孪生能够将智能产线的所有工序都进行细致拆解。将这些工序按照工艺要求和时间先后顺序，精确规划每个工序的开始和结束时间。": "判断题Y",
    "视觉识别能够让机器理解和解释视觉信息，能够识别和分类图像中的物体，从复杂场景中抽象出有用的信息。": "判断题Y",
    "虚拟协同设计是指人与机器人之间在虚拟场景下协同进行的智能自动设计。": "判断题N",
    "模板匹配算法适合检测形状不规则的表面划痕缺陷。": "判断题N"
  }
  let examAnAnswer = localStorage.getItem("examAnAnswer");
  if (examAnAnswer) {
    examAnAnswer = JSON.parse(examAnAnswer);
  } else {
    examAnAnswer = {};
  }
  examAnAnswer = {...examAnAnswer, ...localExamAnAnswer};
  localStorage.setItem("examAnAnswer", JSON.stringify(examAnAnswer));
  // 当前考试选择的题目和答案，如果全部正确需要把examAnAnswerTemp中的数据合并到examAnAnswer中
  let examAnAnswerTemp = localStorage.getItem("examAnAnswerTemp");
  if (examAnAnswerTemp) {
    examAnAnswerTemp = JSON.parse(examAnAnswerTemp);
  } else {
    examAnAnswerTemp = {};
  }
  // 获取尝试过的单选题答案
  let examAnSelect = localStorage.getItem("examAnSelect");
  if (examAnSelect) {
    examAnSelect = JSON.parse(examAnSelect);
  } else {
    examAnSelect = {};
  }

  function checkEnabledAndExecute() {
    // 再次确认功能是否启用，然后执行相关操作
    try {
      // 对于content script，我们使用chrome.storage.sync
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.get(['isEnabled'], function(result) {
          // 处理可能的错误
          if (chrome.runtime.lastError) {
            console.error('读取配置时出错:', chrome.runtime.lastError);
            // 出错时默认启用
            checkAndExecute();
            return;
          }
          const isEnabled = result.isEnabled !== undefined ? result.isEnabled : true; // 默认启用
          console.log('华医网助手：功能状态为', isEnabled ? '启用' : '禁用');
          
          if (isEnabled) {
            checkAndExecute();
          } else {
            console.log('华医网助手功能已关闭');
          }
        });
      } else {
        // 如果无法访问chrome.storage，默认执行
        console.log('华医网助手：无法访问存储，默认执行');
        checkAndExecute();
      }
    } catch (error) {
      console.error('检查功能状态时发生错误:', error);
      // 出错时默认执行
      checkAndExecute();
    }
  }

  function checkAndExecute() {
    if (checkIfCoursePage()) {
      courseMainHandle();
    } else if (checkIfPlayPage()) {
      // 播放课程页面，执行检查和处理
      executePlay();
    } else if (checkIfExamPage()) {
      // 考试页面，执行检查和处理
      executeExam();
    } else if (checkIfExamResultPage()) {
      // 考试结果页面，执行检查和处理
      executeExamResult();
    } else if (checkIfExamVerifyPage()) {
      // 考试验证页面，执行检查和处理
      examVerifyHandle();
    } else if (checkIfGxExamPage()) {
      // 公需课考试页面，执行处理
       executeGxExam();
    } else {
      // 其他页面，不执行任何操作
      return;
    }
  }

  // 检查当前页面是否为课程主页面
  function checkIfCoursePage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://cme28.91huayi.com/pages/course.aspx?cid');
  }

  // 检查当前页面是否为播放课程页面
  function checkIfPlayPage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://cme28.91huayi.com/course_ware/course_ware_polyv.aspx');
  }
  
  // 检查当前页面是否为考试页面
  function checkIfExamPage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://cme28.91huayi.com/pages/exam.aspx?cwid');
  }
  
  // 检查当前页面是否为考试结果页面
  function checkIfExamResultPage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://cme28.91huayi.com/pages/exam_result.aspx');
  }

  // 检查当前页面是否为考试验证页面
  function checkIfExamVerifyPage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://cme28.91huayi.com/pages/exam_code.aspx');
  }

  // 检查当前页面是否为公需课考试页面
  function checkIfGxExamPage() {
    const currentUrl = window.location.href;
    return currentUrl.includes('https://sdnew.91huayi.com/ExamInterface/ComputerExamIndex');
  }

  // 课程主页面处理函数
  function courseMainHandle() {
    // 提取课程ID
    const urlParams = new URLSearchParams(window.location.search);
    var cid = urlParams.get('cid');
    if (!cid) {
      console.error('华医网助手：课程ID提取失败');
      return;
    }
    console.log(`华医网助手：检测到课程ID为${cid}`);
    localStorage.setItem("curCid", cid);
    // 点击继续下一个课程
    var spans = document.querySelectorAll("#containter > div.main > div.colm_mid > div.course > h3 > span:nth-child(1)")
    var wxxSpans = Array.from(spans).filter(function(span) {
      return span.textContent.includes("未学习") || span.textContent.includes("播放至");
    });
    if (wxxSpans.length > 0) {
      console.log('华医网助手：找到继续下一个课程按钮，准备点击');
      wxxSpans[0].parentElement.querySelector("a").click();
    } else {
      console.log('华医网助手：未找到继续下一个课程按钮，全部课程学习完成！');
      var dksSpans = Array.from(spans).filter(function(span) {
        return span.textContent.includes("待考试");
      });
      if (dksSpans.length > 0) {
        console.log('华医网助手：找到待考试课程按钮，准备点击');
        var examUrl = dksSpans[0].parentElement.querySelector("a").href;
        examUrl = "https://cme28.91huayi.com/pages/exam.aspx?cwid=" + examUrl.split("cwid=")[1];
        window.location.href = examUrl;
      } else {
        console.log('华医网助手：未找到待考试课程按钮，全部课程考试完成！');
      }
    }
  }

  // 检查功能是否启用
  function executePlay() {
    processLocalStorage();
  }

  // 处理localStorage的函数
  // 注意：此函数必须与popup.js中的processLocalStorage函数保持同步
  // 由于Chrome扩展的安全限制，无法直接共享函数定义，需要手动保持同步
  function processLocalStorage() {
    // 调用来源标识，用于日志区分
    const source = 'content';
    console.log(`华医网助手：${source === 'popup' ? '通过配置界面触发' : '开始'}处理localStorage`);
    // 获取所有localStorage的key
    const keys = Object.keys(localStorage);
    let modifiedCount = 0;
    
    // 遍历所有key
    keys.forEach(key => {
      // 检查key的长度是否大于80
      if (key.length > 80) {
        try {
          // 修改对应的value为99999
          localStorage.setItem(key, '99999');
          modifiedCount++;
          console.log(`已将长度为${key.length}的${key}值修改为99999`);
        } catch (error) {
          console.error(`修改localStorage key: ${key}时出错:`, error);
        }
      }
    });
    console.log(`华医网助手：共修改了${modifiedCount}个localStorage项`);

    setInterval(() => {
      // 隐藏温馨提示
      if (document.querySelector("#div_processbar_tip")) {
        document.querySelector("#div_processbar_tip").style.display = "none";
      }
      // 跳过答题
      var ask = document.querySelector("#video > div > div.pv-ask-modal-wrap > div > div.pv-ask-foot > button.pv-ask-skip.pv-hide");
      if (ask) {
        ask.click();
      }
    }, 500);
  }
  
  // 执行考试
  function executeExam() {
    autoAnswerAndSubmitExam();
  }

  // 处理考试结果
  function executeExamResult() {
    processExamResult();
  }

  // 自动答题交卷功能
  function autoAnswerAndSubmitExam() {
    const source = 'content';
    console.log(`华医网助手：${source}检测到考试页面，开始自动答题`);
    // 等待题目加载完成
    setTimeout(() => {
      try {
        // 尝试选择所有单选题答案
        let question = document.querySelectorAll('.tablestyle');
        for (var i = 0; i < question.length; i++) {
          let q_name = question[i].querySelector('.q_name').innerText;
          // 移除前两位
          q_name = q_name.replace(/\s+/g, '').substring(2);
          let question_option = question[i].querySelectorAll("input[type='radio']");
          let selected_qo = '';
          if (examAnAnswer[q_name]) {
            // 已经有答案，直接选择
            selected_qo = examAnAnswer[q_name];
            for (var j = 0; j < question_option.length; j++) {
              let option_text = question_option[j].parentElement.innerText.replace(/\s+/g, '').substring(2);
              if (option_text == selected_qo) {
                question_option[j].checked = true;
                // 触发change事件
                const event = new Event('change', { bubbles: true });
                question_option[j].dispatchEvent(event);
              }
            }
          } else {
            // 没有答案，默认选择第一个选项，依次往下选择
            let selected_no = 0;
            if (examAnSelect[q_name]) {
              selected_no = examAnSelect[q_name];
            }
            if(selected_no >= question_option.length) {
              selected_no = 0;
            }
            question_option[selected_no].checked = true;
            // 触发change事件
            const event = new Event('change', { bubbles: true });
            question_option[selected_no].dispatchEvent(event);
            examAnSelect[q_name] = selected_no + 1;
            localStorage.setItem("examAnSelect", JSON.stringify(examAnSelect));
            // 记录当前选择的选项文本
            let option_text = question_option[selected_no].parentElement.innerText.replace(/\s+/g, '').substring(2);
            examAnAnswerTemp[q_name] = option_text;
            localStorage.setItem("examAnAnswerTemp", JSON.stringify(examAnAnswerTemp));
          }
        }
        console.log('华医网助手：已尝试自动选择单选题答案');
        
        // 尝试选择所有多选题答案（简单选择第一个选项）

        // 等待几秒后自动提交试卷
        setTimeout(() => {
          // 尝试找到并点击交卷按钮
          const submitButton = document.querySelector('#btn_submit');
          if (submitButton) {
            console.log('华医网助手：找到交卷按钮，准备点击');
            submitButton.click();
          } else {
            console.log('华医网助手：未找到交卷按钮，请手动交卷');
          }
        }, 50);
        
      } catch (error) {
        console.error('华医网助手：自动答题过程中出错:', error);
      }
    }, 10); // 等待2秒让页面加载完成
  }

  // 处理考试结果页面
  function processExamResult() {
    const source = 'content';
    console.log(`华医网助手：${source}检测到考试结果页面`);
    
    // 等待页面加载完成
    setTimeout(() => {
      try {
        // 判断考试是否通过（通过查找页面上的关键字，如"通过"、"及格"等）
        const pageContent = document.querySelector("#ctl00 > div.container > div > div.cent_box > div.state_tips > p.tips_text").innerText;
        if (pageContent.includes('已学习完毕')) {
          console.log('华医网助手：已学习完毕，跳转到课程首页');
          window.location.href = `https://cme28.91huayi.com/pages/course.aspx?cid=${localStorage.getItem("curCid")}`;
        } else {
          const isPassed = pageContent.includes('考试通过');
          console.log(`华医网助手：考试${isPassed ? '通过' : '未通过'}`);

          // 如果考试通过，继续下一个考试，如果考试未通过，尝试重新考试
          if (isPassed) {
            console.log('华医网助手：继续下一个考试');
            // 把examAnAnswerTemp中的数据复制到examAnAnswer
            examAnAnswer = {...examAnAnswer, ...examAnAnswerTemp};
            localStorage.setItem("examAnAnswer", JSON.stringify(examAnAnswer));
            // 删除examAnSelect中的examAnAnswerTemp中的数据
            for (const key in examAnAnswerTemp) {
              if (examAnSelect.hasOwnProperty(key)) {
                delete examAnSelect[key];
              }
            }
            localStorage.setItem("examAnSelect", JSON.stringify(examAnSelect));
            // 跳转到课程首页
            window.location.href = `https://cme28.91huayi.com/pages/course.aspx?cid=${localStorage.getItem("curCid")}`;
          } else {
            // 记录正确的题目和答案
            recordCorrectAnswers();
            console.log('华医网助手：开始自动重新考试');
            // 尝试找到并点击重新考试按钮
            const retryButton = document.querySelector("#ctl00 > div.container > div > div.cent_box > div.state_foot > input:nth-child(2)");
            const elementText = retryButton.value || '';
            if (elementText.includes('重新考试') || elementText.includes('再次考试') || elementText.includes('重考') || elementText.includes('再考')) {
              console.log('华医网助手：找到重新考试按钮，准备点击');
              retryButton.click();
            }
          }
        }
        // 清除examAnAnswerTemp
        examAnAnswerTemp = {};
        localStorage.removeItem("examAnAnswerTemp");
      } catch (error) {
        console.error('华医网助手：处理考试结果时出错:', error);
      }
    }, 100); // 等待1秒让页面加载完成
  }
  
  // 记录正确的题目和答案
  function recordCorrectAnswers() {
    try {
      // 查找页面上显示的题目和正确答案
      const questionElements = document.querySelectorAll('#ctl00 > div.container > div > div.cent_box > ul > li');
      
      if (questionElements.length > 0) {
        for (const question of questionElements) {
          // 如果img元素src包含bar_img.png则是正确答案，否则跳过
          const imgElement = question.querySelector('img');
          if (!imgElement || !imgElement.src.includes('bar_img.png')) {
            continue;
          }
          
          // 获取题目文本
          let questionText = '';
          const qNameElement = question.querySelector('p:nth-child(2)');
          if (qNameElement) {
            questionText = qNameElement.title.replace(/\s+/g, '');
          }
          
          // 获取正确答案
          let correctAnswer = '';
          // 方法1：查找标记为正确的选项
          const correctOptions = question.querySelector('p:nth-child(3)');
          if (correctOptions) {
            correctAnswer = correctOptions.title.replace(/\s+/g, '').substring(2);
          }
          
          // 如果找到题目和答案，保存到localStorage，并移除examAnSelect中的题目
          if (questionText && correctAnswer) {
            examAnAnswer[questionText] = correctAnswer;
            console.log(`华医网助手：记录正确答案 - 题目: ${questionText}, 答案: ${correctAnswer}`);
            // 从examAnSelect中移除已记录的题目
            delete examAnSelect[questionText];
          }
        }
        
        // 保存更新后的正确答案数据
        localStorage.setItem("examAnAnswer", JSON.stringify(examAnAnswer));
        // 保存更新后的尝试过的单选题答案
        localStorage.setItem("examAnSelect", JSON.stringify(examAnSelect));
        console.log('华医网助手：共记录了', Object.keys(examAnAnswer).length, '道题目的正确答案');
      } else {
        console.log('华医网助手：未找到题目元素，可能页面结构不匹配');
      }
    } catch (error) {
      console.error('华医网助手：记录正确答案时出错:', error);
    }
  }

  // 考试验证码页面处理函数
  function examVerifyHandle() {
    // 图片验证码
    const codeImg = document.querySelector("#imgCheckCode");
    //识别图片验证码
    recognizeImageCode(codeImg).then(codeText => {
      // 输入验证码
      const codeInput = document.querySelector("#txtCheckCode");
      codeInput.value = codeText;
      // 点击确认按钮
      document.querySelector("#btnYes").click();
    });
  }

  // 识别图片验证码 - 使用background script处理跨域API调用
  function recognizeImageCode(captchaImg) {
    return new Promise((resolve, reject) => {
      try {
        console.log('华医网助手：开始处理验证码');
        // 将图片转换为Base64格式
        function imageToBase64(img) {
          return new Promise((resolve, reject) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            if (img instanceof HTMLCanvasElement) {
              canvas.width = img.width;
              canvas.height = img.height;
              ctx.drawImage(img, 0, 0);
              resolve(canvas.toDataURL('image/png'));
              return;
            }
            
            const image = new Image();
            // 注意：这里不使用crossOrigin，避免跨域问题
            
            image.onload = () => {
              canvas.width = image.width;
              canvas.height = image.height;
              ctx.drawImage(image, 0, 0);
              resolve(canvas.toDataURL('image/png'));
            };
            
            image.onerror = (error) => {
              reject(new Error('图片加载失败'));
            };
            
            if (typeof img === 'string') {
              image.src = img;
            } else if (img && img.src) {
              image.src = img.src;
            } else {
              reject(new Error('无效的图片源'));
            }
          });
        }
        
        // 通过background script调用豆包API进行OCR识别
        async function callDoubaoAPI(base64Image) {
          return new Promise((resolve, reject) => {
            try {
              chrome.runtime.sendMessage(
                {
                  type: 'recognize_captcha',
                  imageData: base64Image
                },
                (response) => {
                  if (chrome.runtime.lastError) {
                    console.error('华医网助手：发送消息到background失败:', chrome.runtime.lastError);
                    // 通信失败时使用备用方案
                    resolve(generateRandomCode());
                    return;
                  }
                  
                  if (response && response.success) {
                    resolve(response.result);
                  } else {
                    console.error('华医网助手：验证码识别失败:', response?.error || '未知错误');
                    // API调用失败时返回随机验证码
                    resolve(generateRandomCode());
                  }
                }
              );
            } catch (error) {
              console.error('华医网助手：与background通信失败:', error);
              resolve(generateRandomCode());
            }
          });
        }
        
        // 生成随机验证码（备用方案）
        function generateRandomCode() {
          let code = '';
          for (let i = 0; i < 5; i++) {
            code += Math.floor(Math.random() * 10);
          }
          console.log('华医网助手：生成随机验证码：' + code);
          return code;
        }
        
        // 修复和验证验证码
        function fixAndValidateCode(code) {
          // 只保留数字字符
          let cleanCode = code.replace(/[^0-9]/g, '');
          // 确保验证码长度为5位
          if (cleanCode.length < 5) {
            // 不足5位，补充随机数字
            while (cleanCode.length < 5) {
              cleanCode += Math.floor(Math.random() * 10);
            }
          } else if (cleanCode.length > 5) {
            // 超过5位，截取前5位
            cleanCode = cleanCode.substring(0, 5);
          }
          return cleanCode;
        }
        
        // 主处理流程
        async function processCaptcha() {
          try {
            // 转换图片为Base64
            const base64Image = await imageToBase64(captchaImg);
            console.log('华医网助手：图片已转换为Base64');
            
            // 调用豆包API进行识别
            let recognizedCode = await callDoubaoAPI(base64Image);
            
            // 修复和验证识别结果
            const validatedCode = fixAndValidateCode(recognizedCode);
            
            console.log('华医网助手：识别到验证码：' + validatedCode);
            resolve(validatedCode);
          } catch (error) {
            console.error('华医网助手：验证码处理出错:', error);
            // 出错时生成随机验证码作为备用
            const randomCode = generateRandomCode();
            resolve(randomCode);
          }
        }
        // 开始处理
        processCaptcha();
        
      } catch (error) {
        console.error('华医网助手：验证码识别过程中发生错误:', error);
        // 出错时使用随机验证码作为备用
        let randomCode = '';
        for (let i = 0; i < 5; i++) {
          randomCode += Math.floor(Math.random() * 10);
        }
        resolve(randomCode);
      }
    });
  }

  // 公需课考试页面处理函数
  async function executeGxExam() {
    // 总题数
    let questionCount = document.querySelector("body > div.box > div.test_rightbox > div.right_part02 > div.left_box.leftitem > div:nth-child(2) > span.span01.qTotalCount").innerText;
    for (let i = 1; i <= questionCount; i++) {
      fillGxExamAnswers();
      await nextQuestion()
    }
    // 提交考试
    
  }

  // 点击下一题
  async function nextQuestion() {
    await new Promise(res => setTimeout(res, 200));
    let nextQuestionButton = document.querySelector("#btnNext:not([style*='display: none;'])");
    if (nextQuestionButton) {
      nextQuestionButton.click();
    }
  }

  // 填写公需课考试答案
  function fillGxExamAnswers() {
    // 单选题、多选题、判断题作答
    let questionTypeText = document.querySelector("#exampage > dl > dt.big-title > span.big_type").innerText;
    // 1 : 单选题, 2 : 多选题, 3 : 判断题
    let questionType = questionTypeText.includes('单选题') ? '1' : questionTypeText.includes('多选题') ? '2' : '3';
    if (questionType != "1" && questionType != "2" && questionType != "3") {
      console.log("华医网助手：暂不支持" + questionTypeText);
      alert("华医网助手：暂不支持" + questionTypeText);
      return;
    }
    let questionName = document.querySelector("#exampage > dl > dd.dd_01").innerText;
    // 移除前两位
    questionName = questionName.replace(/\s+/g, '').substring(1);
    let answerTextOptions = document.querySelectorAll("#exampage > dl > dd.dd_02");
    if (examAnAnswer[questionName]) {
      console.log(examAnAnswer[questionName]);
      // 已经有答案，直接选择
      let answerText = examAnAnswer[questionName];
      if (questionType == "3" && answerText.includes('判断题')) {
        answerText = answerText.replace('判断题', '').trim();
        let answerOption = document.querySelector("#exampage > dl > dd.dd_03 > span > input[value='" + answerText + "']");
        answerOption.click();
      } else {
        for (var j = 0; j < answerTextOptions.length; j++) {
          let optionText = answerTextOptions[j].innerText.replace(/\s+/g, '').substring(1);
          if (questionType == "1") {
            if (answerText == optionText) {
              let answerOptions = document.querySelectorAll("#exampage > dl > dd.dd_03 > span > input");
              answerOptions[j].click();
              break;
            }
          } else if (questionType == "2") {
            if (answerText.includes(optionText)) {
              let answerOptions = document.querySelectorAll("#exampage > dl > dd.dd_03 > span > input");
              answerOptions[j].click();
            }
          }
        }
      }
    } else {
      console.log("华医网助手：未找到答案：" + questionName);
      alert('华医网助手：未找到答案：' + questionName);
    }
  }

  // 检查并执行相关操作
  checkEnabledAndExecute()

});