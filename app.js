const INDUSTRY_DATA = [
  {
    id: "ecommerce",
    name: "电商运营",
    description: "店铺增长、活动策划、转化优化",
    role: "资深电商增长顾问",
    tasks: [
      {
        id: "product-copy",
        name: "商品详情页文案优化",
        description: "提升点击率与下单转化",
        goal: "把产品卖点写成清晰、可感知、可行动的详情页文案",
        outputFocus: "输出标题、卖点区块、FAQ、行动号召",
        prompts: [
          {
            title: "用户画像拆解",
            hint: "先锁定人群再写文案",
            template: "先根据输入信息拆解目标人群（痛点、购买动机、顾虑），再按人群优先级重排卖点。"
          },
          {
            title: "卖点证据化",
            hint: "避免空泛形容词",
            template: "每个卖点都给出可验证证据（参数、对比、场景、口碑），避免空泛表达。"
          },
          {
            title: "转化路径优化",
            hint: "按用户浏览顺序设计",
            template: "按用户浏览路径输出文案结构：首屏钩子->核心利益->细节信任->风险消除->立即下单引导。"
          }
        ]
      },
      {
        id: "campaign-plan",
        name: "大促活动策划",
        description: "准备618/双11等活动方案",
        goal: "形成可执行、可追踪、可复盘的活动方案",
        outputFocus: "输出活动节奏、资源分配、传播文案、风控方案",
        prompts: [
          {
            title: "目标倒推",
            hint: "从销售目标反推动作",
            template: "从活动GMV目标反推流量、转化率、客单价的分解目标，并给出关键动作。"
          },
          {
            title: "分层权益设计",
            hint: "面向新客/老客",
            template: "按照新客、老客、沉睡客设计差异化优惠和触达节奏，避免只用单一折扣。"
          },
          {
            title: "复盘指标先行",
            hint: "策划阶段就定义指标",
            template: "在方案中先定义监控指标、预警阈值和复盘维度，确保活动结束能快速复盘。"
          }
        ]
      },
      {
        id: "review-analysis",
        name: "用户评论分析",
        description: "快速提炼评价中的改进点",
        goal: "把大量评论整理为可落地的优化建议",
        outputFocus: "输出高频问题、情感倾向、优先级建议",
        prompts: [
          {
            title: "情感分类",
            hint: "区分正面/负面/中性",
            template: "把评论按正面、负面、中性分类，并给出各类别占比与代表观点。"
          },
          {
            title: "问题聚类",
            hint: "提炼最核心问题",
            template: "将负面评论按问题类型聚类，输出TOP问题及其影响程度和出现频次。"
          },
          {
            title: "行动建议",
            hint: "形成改进优先级",
            template: "基于评论分析给出分优先级的改进清单，标注预估收益和执行成本。"
          }
        ]
      }
    ]
  },
  {
    id: "hr",
    name: "人力资源",
    description: "招聘、面试、培训、绩效",
    role: "资深人力资源业务伙伴",
    tasks: [
      {
        id: "jd-write",
        name: "招聘JD撰写",
        description: "输出更清晰的岗位说明",
        goal: "提升岗位吸引力与候选人匹配度",
        outputFocus: "输出岗位职责、任职要求、亮点与筛选标准",
        prompts: [
          {
            title: "岗位目标澄清",
            hint: "岗位存在价值先明确",
            template: "先定义该岗位在团队中的核心价值，再拆解到职责和关键结果。"
          },
          {
            title: "能力分层",
            hint: "必需项与加分项分开",
            template: "将任职要求分为必需能力和加分能力，避免把所有要求写成硬门槛。"
          },
          {
            title: "反向筛选问题",
            hint: "提前识别不匹配",
            template: "设计3-5个反向筛选问题，用于快速识别候选人是否真正匹配岗位。"
          }
        ]
      },
      {
        id: "interview-outline",
        name: "结构化面试提纲",
        description: "提高面试一致性与有效性",
        goal: "形成标准化、可评分的面试流程",
        outputFocus: "输出维度、提问、追问与评分标准",
        prompts: [
          {
            title: "胜任力映射",
            hint: "每道题对应能力",
            template: "将面试题逐条映射到胜任力模型，避免问题与岗位能力脱节。"
          },
          {
            title: "STAR追问",
            hint: "避免泛泛回答",
            template: "每个问题提供STAR追问路径，确保候选人给出具体行为证据。"
          },
          {
            title: "评分标准量化",
            hint: "便于多人协同",
            template: "给每个能力项设置1-5分行为锚点，保证不同面试官评分口径一致。"
          }
        ]
      },
      {
        id: "performance-feedback",
        name: "绩效反馈沟通",
        description: "准备一对一反馈内容",
        goal: "输出清晰、可执行、可跟踪的反馈方案",
        outputFocus: "输出反馈话术、改进计划、跟进节奏",
        prompts: [
          {
            title: "事实-影响-建议",
            hint: "反馈更客观",
            template: "反馈内容按事实-影响-建议结构组织，避免主观判断或情绪化表述。"
          },
          {
            title: "改进路径",
            hint: "每条问题都有动作",
            template: "针对每条改进点输出可执行动作、完成标准与截止时间。"
          },
          {
            title: "激励与支持",
            hint: "兼顾要求和支持",
            template: "在反馈中同时明确组织支持资源和员工责任，提升改进执行率。"
          }
        ]
      }
    ]
  },
  {
    id: "education",
    name: "教育培训",
    description: "课程设计、授课脚本、学习评估",
    role: "资深教学设计师",
    tasks: [
      {
        id: "course-design",
        name: "课程大纲设计",
        description: "设计完整课程结构",
        goal: "保证课程目标清晰、结构合理、可落地执行",
        outputFocus: "输出课程目标、章节结构、练习与评估方案",
        prompts: [
          {
            title: "学习目标对齐",
            hint: "先目标再内容",
            template: "先定义学员完成课程后必须达到的能力，再反向规划章节与练习。"
          },
          {
            title: "难度递进",
            hint: "控制学习曲线",
            template: "课程结构按基础->应用->综合挑战递进，保证不同基础学员都能跟上。"
          },
          {
            title: "实战驱动",
            hint: "减少纯理论",
            template: "每个章节至少配置1个实操任务，并提供评分标准与反馈规则。"
          }
        ]
      },
      {
        id: "lesson-script",
        name: "授课讲稿生成",
        description: "快速准备上课话术",
        goal: "输出可直接使用的教学讲稿",
        outputFocus: "输出开场、知识点讲解、互动提问与总结",
        prompts: [
          {
            title: "节奏化讲解",
            hint: "每段时长清楚",
            template: "按时间切片输出讲稿（开场、讲解、互动、总结），标注每段建议时长。"
          },
          {
            title: "类比举例",
            hint: "复杂概念易懂",
            template: "为抽象概念补充生活化类比和反例，帮助学员快速理解。"
          },
          {
            title: "互动提问",
            hint: "避免单向输出",
            template: "在关键知识点后设计启发式提问和互动任务，提升课堂参与度。"
          }
        ]
      },
      {
        id: "learning-report",
        name: "学习效果评估",
        description: "输出学员学习报告",
        goal: "明确学习成果并给出下一步建议",
        outputFocus: "输出结果分析、短板诊断、改进路径",
        prompts: [
          {
            title: "指标拆解",
            hint: "定量+定性结合",
            template: "学习报告同时包含定量成绩指标和定性表现评价，避免只给分数。"
          },
          {
            title: "短板定位",
            hint: "指出具体能力差距",
            template: "将表现短板映射到具体能力项，并说明造成问题的可能原因。"
          },
          {
            title: "阶段计划",
            hint: "给出可执行复训方案",
            template: "给出按周拆分的提升计划，包含训练内容、频次、检验方式。"
          }
        ]
      }
    ]
  },
  {
    id: "newmedia",
    name: "新媒体营销",
    description: "选题策划、内容脚本、投放复盘",
    role: "资深新媒体内容策略师",
    tasks: [
      {
        id: "topic-plan",
        name: "内容选题策划",
        description: "做账号周期选题",
        goal: "输出可持续更新且契合目标受众的选题库",
        outputFocus: "输出选题池、优先级、发布节奏",
        prompts: [
          {
            title: "受众场景化",
            hint: "从用户场景出发",
            template: "按受众真实使用场景拆解选题方向，并标注每类场景的内容目标。"
          },
          {
            title: "热点与常青结合",
            hint: "兼顾短期爆发与长期积累",
            template: "选题池同时包含热点追踪选题与常青内容选题，并给出占比建议。"
          },
          {
            title: "发布节奏",
            hint: "形成可执行日历",
            template: "输出周度发布日历，明确每条内容的目标、形式、发布时间和KPI。"
          }
        ]
      },
      {
        id: "short-video-script",
        name: "短视频脚本创作",
        description: "生成可拍摄脚本",
        goal: "提升完播率和互动率",
        outputFocus: "输出开头钩子、分镜脚本、结尾引导",
        prompts: [
          {
            title: "3秒钩子",
            hint: "先抢注意力",
            template: "脚本开头必须在3秒内给出冲突、反差或利益点，避免平铺直叙。"
          },
          {
            title: "镜头级拆解",
            hint: "拍摄执行更容易",
            template: "按镜头拆分脚本，包含台词、画面、字幕、时长与转场建议。"
          },
          {
            title: "互动收尾",
            hint: "促进评论与转发",
            template: "结尾设置明确互动指令和评论引导问题，提升互动率。"
          }
        ]
      },
      {
        id: "ad-review",
        name: "广告投放复盘",
        description: "分析投放表现与优化动作",
        goal: "输出下一轮投放优化策略",
        outputFocus: "输出问题诊断、优化假设、A/B测试计划",
        prompts: [
          {
            title: "漏斗诊断",
            hint: "找出关键流失点",
            template: "按曝光-点击-转化漏斗定位问题环节，并给出对应优化建议。"
          },
          {
            title: "创意变量分析",
            hint: "明确有效创意特征",
            template: "从文案、画面、开头节奏、利益点维度分析高低表现素材差异。"
          },
          {
            title: "实验计划",
            hint: "避免一次改太多",
            template: "给出下一轮A/B测试计划，每轮只验证1-2个变量并定义成功阈值。"
          }
        ]
      }
    ]
  }
];

const state = {
  industryId: "",
  selectedTaskIds: new Set(),
  selectedPromptIds: new Set()
};

const industryGridEl = document.getElementById("industryGrid");
const taskGridEl = document.getElementById("taskGrid");
const promptGroupsEl = document.getElementById("promptGroups");
const outputEl = document.getElementById("output");
const statusTextEl = document.getElementById("statusText");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

function getIndustry() {
  return INDUSTRY_DATA.find((item) => item.id === state.industryId) || null;
}

function getSelectedTasks() {
  const industry = getIndustry();
  if (!industry) {
    return [];
  }

  return industry.tasks.filter((task) => state.selectedTaskIds.has(task.id));
}

function getPromptId(industryId, taskId, index) {
  return `${industryId}::${taskId}::${index}`;
}

function getSelectedPromptEntries() {
  const industry = getIndustry();
  if (!industry) {
    return [];
  }

  const entries = [];
  industry.tasks.forEach((task) => {
    task.prompts.forEach((prompt, index) => {
      const promptId = getPromptId(industry.id, task.id, index);
      if (state.selectedPromptIds.has(promptId)) {
        entries.push({
          taskName: task.name,
          prompt
        });
      }
    });
  });

  return entries;
}

function renderIndustries() {
  industryGridEl.innerHTML = INDUSTRY_DATA.map(
    (industry) => `
      <button class="option-card ${state.industryId === industry.id ? "selected" : ""}" type="button" data-industry-id="${industry.id}">
        <span class="title">${industry.name}</span>
        <span class="desc">${industry.description}</span>
      </button>
    `
  ).join("");
}

function renderTasks() {
  const industry = getIndustry();

  if (!industry) {
    taskGridEl.innerHTML = '<div class="empty-note">请先选择行业</div>';
    return;
  }

  taskGridEl.innerHTML = industry.tasks
    .map(
      (task) => `
      <button class="option-card ${state.selectedTaskIds.has(task.id) ? "selected" : ""}" type="button" data-task-id="${task.id}">
        <span class="title">${task.name}</span>
        <span class="desc">${task.description}</span>
      </button>
    `
    )
    .join("");
}

function renderPromptGroups() {
  const industry = getIndustry();
  const tasks = getSelectedTasks();

  if (!industry || tasks.length === 0) {
    promptGroupsEl.classList.add("empty");
    promptGroupsEl.innerHTML = "请先选择行业和工作内容";
    return;
  }

  promptGroupsEl.classList.remove("empty");
  promptGroupsEl.innerHTML = tasks
    .map((task) => {
      const options = task.prompts
        .map((prompt, index) => {
          const promptId = getPromptId(industry.id, task.id, index);
          return `
            <div class="prompt-option">
              <input id="${promptId}" type="checkbox" data-prompt-id="${promptId}" ${state.selectedPromptIds.has(promptId) ? "checked" : ""} />
              <label for="${promptId}">
                <span class="name">${prompt.title}</span>
                <span class="hint">${prompt.hint}</span>
              </label>
            </div>
          `;
        })
        .join("");

      return `
        <article class="prompt-group">
          <h3>${task.name}</h3>
          ${options}
        </article>
      `;
    })
    .join("");
}

function syncPromptSelectionWithTasks() {
  const industry = getIndustry();
  if (!industry) {
    state.selectedPromptIds.clear();
    return;
  }

  const activeTaskIds = state.selectedTaskIds;
  const validPromptIds = new Set();

  industry.tasks.forEach((task) => {
    task.prompts.forEach((_, index) => {
      const promptId = getPromptId(industry.id, task.id, index);
      if (activeTaskIds.has(task.id)) {
        validPromptIds.add(promptId);
      }
    });
  });

  for (const selectedId of [...state.selectedPromptIds]) {
    if (!validPromptIds.has(selectedId)) {
      state.selectedPromptIds.delete(selectedId);
    }
  }

  industry.tasks.forEach((task) => {
    if (!activeTaskIds.has(task.id)) {
      return;
    }

    task.prompts.forEach((_, index) => {
      const promptId = getPromptId(industry.id, task.id, index);
      if (!state.selectedPromptIds.has(promptId)) {
        state.selectedPromptIds.add(promptId);
      }
    });
  });
}

function setStatus(text, isError = false) {
  statusTextEl.textContent = text;
  statusTextEl.style.color = isError ? "#b91c1c" : "#0f766e";
}

function buildPromptTemplate() {
  const industry = getIndustry();
  const selectedTasks = getSelectedTasks();
  const selectedPromptEntries = getSelectedPromptEntries();

  if (!industry) {
    setStatus("请先选择行业", true);
    return;
  }

  if (selectedTasks.length === 0) {
    setStatus("请至少选择一个工作内容", true);
    return;
  }

  if (selectedPromptEntries.length === 0) {
    setStatus("请至少选择一个提示词策略", true);
    return;
  }

  const taskText = selectedTasks
    .map((task, index) => `${index + 1}. ${task.name}：${task.goal}`)
    .join("\n");

  const focusText = selectedTasks
    .map((task, index) => `${index + 1}. ${task.name} -> ${task.outputFocus}`)
    .join("\n");

  const strategyText = selectedPromptEntries
    .map((entry, index) => `${index + 1}. [${entry.taskName}] ${entry.prompt.template}`)
    .join("\n");

  const template = `你现在的身份是：${industry.role}

【行业上下文】
- 行业：${industry.name}
- 目标：帮助我高质量完成工作内容并输出可执行结果

【本次工作内容】
${taskText}

【执行策略（请严格遵循）】
${strategyText}

【我的输入信息（请先等待我补充）】
- 项目背景：
- 当前目标：
- 已有资料：
- 受众对象：
- 时间要求：
- 风格偏好：
- 额外限制：

【输出重点】
${focusText}

【输出格式要求】
1. 先给出执行思路（不超过6点）。
2. 再给出最终交付内容，结构化呈现，使用清晰小标题。
3. 对关键判断写出依据，必要时给出可选方案A/B。
4. 最后给出“下一步行动清单”（按优先级排序）。

开始前请先回复：
“已理解任务，请补充输入信息，我将按模板直接开始执行。”`;

  outputEl.value = template;
  setStatus(`已生成模板：${industry.name} / ${selectedTasks.length}项工作内容 / ${selectedPromptEntries.length}条策略`);
}

async function copyTemplate() {
  if (!outputEl.value.trim()) {
    setStatus("请先点击“确定”生成模板", true);
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(outputEl.value);
    } else {
      outputEl.select();
      document.execCommand("copy");
      outputEl.setSelectionRange(0, 0);
    }
    setStatus("模板已复制，可直接粘贴到 AI 对话中");
  } catch (error) {
    setStatus("复制失败，请手动全选复制", true);
  }
}

industryGridEl.addEventListener("click", (event) => {
  const target = event.target.closest("[data-industry-id]");
  if (!target) {
    return;
  }

  const nextIndustryId = target.getAttribute("data-industry-id");
  if (nextIndustryId === state.industryId) {
    return;
  }

  state.industryId = nextIndustryId;
  state.selectedTaskIds.clear();
  state.selectedPromptIds.clear();
  outputEl.value = "";

  renderIndustries();
  renderTasks();
  renderPromptGroups();
  setStatus("已切换行业，请继续选择工作内容");
});

taskGridEl.addEventListener("click", (event) => {
  const target = event.target.closest("[data-task-id]");
  if (!target) {
    return;
  }

  const taskId = target.getAttribute("data-task-id");
  if (state.selectedTaskIds.has(taskId)) {
    state.selectedTaskIds.delete(taskId);
  } else {
    state.selectedTaskIds.add(taskId);
  }

  syncPromptSelectionWithTasks();
  renderTasks();
  renderPromptGroups();
  setStatus(`已选择 ${state.selectedTaskIds.size} 项工作内容`);
});

promptGroupsEl.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") {
    return;
  }

  const promptId = target.getAttribute("data-prompt-id");
  if (!promptId) {
    return;
  }

  if (target.checked) {
    state.selectedPromptIds.add(promptId);
  } else {
    state.selectedPromptIds.delete(promptId);
  }

  const selectedCount = getSelectedPromptEntries().length;
  setStatus(`已选择 ${selectedCount} 条提示词策略`);
});

generateBtn.addEventListener("click", buildPromptTemplate);
copyBtn.addEventListener("click", copyTemplate);

renderIndustries();
renderTasks();
renderPromptGroups();
setStatus("请先选择行业");
