/**
 * ====================================================================
 * 学术主页核心数据配置文件 (Academic Homepage Core Data)
 * ====================================================================
 * 维护指南：
 * 只需修改本文件即可更新个人资料、科研动态、论文成果、配图及 BibTeX，
 * 无需触碰任何 HTML / CSS 代码。留空或设为 "#" 的链接会自动隐藏。
 */

window.ACADEMIC_DATA = {
  // 1. 个人基本信息
  profile: {
    name: "张溥 / Pu Zhang",
    name_zh: "张溥",
    name_en: "Pu Zhang",
    pinyin: "Pu Zhang",
    avatar: "assets/images/avatar.jpg",
    title: "研究助理 (RA) · 2027 春季博士入学",
    title_en: "Research Assistant · Incoming Ph.D. (Spring 2027)",
    department: "信息枢纽",
    department_en: "Information Hub",
    institution: "数据科学与分析学域 (DSA)",
    institution_en: "Data Science and Analytics (DSA) Thrust",
    university: "香港科技大学（广州）",
    university_en: "HKUST(GZ)",
    location: "广州, 中国",
    location_en: "Guangzhou, China",
    email: "pu.zhang.work@outlook.com",

    // 学术与社交链接（留空 "" 或 "#" 将自动隐藏，避免死链；可按需补充 Google Scholar / GitHub 等）
    links: {
      scholar: "",
      github: "",
      arxiv: "",
      lab: "https://github.com/SusCom-Lab",
      orcid: "",
      twitter: "",
      cv: "", // 放入简历 PDF 后可填写路径，如 "assets/cv.pdf"
      email: "mailto:pu.zhang.work@outlook.com"
    },

    // 个人简介（支持 **加粗** 语法）
    bio: [
      "我自 **2025 年**起在**香港科技大学（广州） (HKUST(GZ)) 信息枢纽·数据科学与分析学域 (DSA)** **Sustainable Computing Lab (SusCom-Lab)** 担任研究助理 (RA)，指导教师为**唐国明 (Guoming Tang)** 助理教授，并将于 **2027 年春季** 正式入学攻读哲学博士 (Ph.D.) 学位；本科（**2020 – 2024**）毕业于**西安理工大学**机器人工程专业，获工学学士学位。",
      "我的研究聚焦于**绿色与可持续计算系统 (Sustainable Computing)**、**人工智能数据中心电力控制平面 (Power Control Plane for AI Data Centers)** 以及**高效视觉语言模型推理优化 (Efficient VLM Inference)**。",
      "近期关于人工智能数据中心电力控制平面的愿景论文 **WattOS** 已被云计算领域重要国际会议 **ACM SoCC 2026** 接收为 **Vision Paper**，并曾在多模态视觉 Token 压缩方面提出免训练方法 **ZSPAPrune (arXiv:2510.17197)**。"
    ],
    bio_en: [
      "I have been working as a **Research Assistant (RA)** since **2025** in the **Sustainable Computing Lab (SusCom-Lab)**, **Data Science and Analytics (DSA) Thrust, Information Hub** at **The Hong Kong University of Science and Technology (Guangzhou) (HKUST(GZ))**, advised by **Prof. Guoming Tang**, where I will begin my **Ph.D. studies in Spring 2027**. Prior to this, I earned my **B.Eng. in Robotics Engineering** (2020–2024) from **Xi'an University of Technology**.",
      "My research focuses on **Sustainable Computing**, **Power Control Planes for AI Data Centers**, and **Efficient Vision-Language Model Inference**.",
      "Our recent paper **WattOS**, proposing a power control plane for AI data centers, has been accepted by **ACM SoCC 2026** as a **Vision Paper**. Previously, I proposed **ZSPAPrune (arXiv:2510.17197)**, a zero-shot prompt-aware token pruning framework for Vision-Language Models."
    ],

    // 研究方向关键词（中文模式展示中文主标签 + 英文副标签；英文模式切换为纯英文主标签）
    researchInterests: [
      "AI 数据中心电力调度 (AI Data Center Power Control)",
      "可持续计算系统 (Sustainable Computing)",
      "高效多模态大模型推理 (Efficient VLM Inference)",
      "提示感知 Token 剪枝 (Prompt-Aware Token Pruning)"
    ],
    researchInterests_en: [
      "AI Data Center Power Control",
      "Sustainable Computing Systems",
      "Efficient VLM Inference",
      "Prompt-Aware Token Pruning"
    ]
  },

  // 2. 学术动态 (News)
  news: [
    {
      date: "2026.11",
      content: "论文 <strong>WattOS: Toward a Power Control Plane for AI Data Centers</strong> 正式发表于 <strong>ACM SoCC 2026</strong>（Proceedings of the 2026 ACM Symposium on Cloud Computing Volume 2, pp. 210–216, DOI: 10.1145/3828161.3857863，Vision Paper）。",
      content_en: "Paper <strong>WattOS: Toward a Power Control Plane for AI Data Centers</strong> is published in <strong>ACM SoCC 2026</strong> (Proceedings of the 2026 ACM Symposium on Cloud Computing Volume 2, pp. 210–216, DOI: 10.1145/3828161.3857863, Vision Paper)."
    },
    {
      date: "2025.10",
      content: "论文 <strong>ZSPAPrune: Zero-Shot Prompt-Aware Token Pruning for Vision-Language Models</strong> 预印本发布于 <strong>arXiv (2510.17197)</strong>。",
      content_en: "Preprint <strong>ZSPAPrune: Zero-Shot Prompt-Aware Token Pruning for Vision-Language Models</strong> is now public on <strong>arXiv (2510.17197)</strong>."
    },
    {
      date: "2025.04",
      content: "加入<strong>香港科技大学（广州）(HKUST(GZ))</strong> 信息枢纽数据科学与分析学域 (DSA) <strong>Sustainable Computing Lab (SusCom-Lab)</strong> 担任研究助理 (RA)，师从唐国明助理教授。",
      content_en: "Joined the <strong>Sustainable Computing Lab (SusCom-Lab)</strong>, DSA Thrust, Information Hub at <strong>HKUST(GZ)</strong> as a Research Assistant (RA), advised by Prof. Guoming Tang."
    }
  ],

  // 3. 学术论文列表 (Publications)
  papers: [
    {
      id: "wattos-socc2026",
      title: "WattOS: Toward a Power Control Plane for AI Data Centers",
      title_zh: "WattOS：面向人工智能数据中心的电力控制平面",
      authors: [
        { name: "Pu Zhang", highlight: true, note: "第一作者", note_en: "First Author" },
        { name: "Guoming Tang", highlight: false }
      ],
      venue: "Proceedings of the 2026 ACM Symposium on Cloud Computing Volume 2 (SoCC '26), pp. 210–216",
      venue_short: "ACM SoCC 2026",
      venueLogo: "assets/images/venues/acm-socc-2026.png",
      venueLogoAlt: "ACM SoCC 2026",
      year: 2026,
      category: "conference", // 'conference' | 'journal' | 'preprint'
      badges: ["Vision Paper", "Open Access"],
      teaserImage: "",
      tldr: "提出面向 AI 数据中心的软件定义电力控制平面愿景 WattOS，通过 PowerDomain/Budget/Policy/State/Actuator 抽象协同设施、设备与负载层；在 V100 平台动态 PSU 重配置降低 57.6% 待机与 17.3% 空闲输入功耗，并在 RTX 5090 平台验证 GPU 限功与 PSU 重配置双执行器安全协同。",
      tldr_en: "Proposes WattOS, a software-defined power control plane for AI data centers with PowerDomain, PowerBudget, PowerPolicy, PowerState, and PowerActuator abstractions; dynamic PSU reconfiguration cuts standby and idle input power by 57.6% and 17.3% on V100, with safe GPU-cap + PSU two-actuator coordination demonstrated on RTX 5090.",

      highlights: [
        "**软件定义电力控制平面抽象**：将电力视为可调度、可编程且关乎安全的一等系统资源，定义 `PowerDomain`、`PowerBudget`、`PowerPolicy`、`PowerState` 与 `PowerActuator` 五类核心抽象，在显式物理约束下以期望状态调和（desired-state reconciliation）方式协同基础设施、设备与负载层。",
        "**动态 PSU 重配置原型（V100 测试平台）**：相对于四 PSU 基线，动态调整活跃 PSU 数量可使典型待机（standby）与空闲（idle）输入功耗分别降低 **57.6%** 与 **17.3%**，且最优活跃 PSU 数量随工作负载阶段动态变化。",
        "**双执行器安全协同（RTX 5090 测试平台）**：将 GPU 功耗上限控制与 PSU 重配置协同联动——在缩减供电容量前先通过 GPU 限功与工作节点准入控制约束需求，并在确认 PSU 激活后再放开功率限制，保障切换过程的物理安全。"
      ],
      highlights_en: [
        "**Software-Defined Power Control Plane Abstractions**: Treats power as a schedulable, programmable, and safety-critical resource via five abstractions (`PowerDomain`, `PowerBudget`, `PowerPolicy`, `PowerState`, `PowerActuator`), coordinating infrastructure, device, and workload layers through desired-state reconciliation under explicit physical constraints.",
        "**Dynamic PSU Reconfiguration Prototype (V100 Testbed)**: Dynamically adjusting active PSU count reduces representative standby and idle input power by **57.6%** and **17.3%**, respectively, relative to the four-PSU baseline, while the preferred count adapts across workload phases.",
        "**Two-Actuator Safe Coordination (RTX 5090 Testbed)**: Coordinates GPU power capping with PSU reconfiguration by applying GPU caps and worker admission to constrain demand before capacity reduction, and verifying PSU activation before relaxing constraints."
      ],

      abstract: "AI data centers are turning power from a static facility envelope into a first-order systems constraint. GPU-dense clusters exhibit high, bursty, and phase-dependent power demand, yet today's cloud software stack lacks a control plane that can reconcile power budgets, device-level limits, infrastructure states, and workload priorities. This paper presents WattOS, a vision for a software-defined power control plane for AI data centers. WattOS treats power as a schedulable, programmable, and safety-critical resource, exposing abstractions such as PowerDomain, PowerBudget, PowerPolicy, PowerState, and PowerActuator. Rather than relying on isolated power knobs, WattOS coordinates heterogeneous mechanisms across infrastructure, device, and workload layers through desired-state reconciliation under explicit physical constraints. As a concrete instance, we prototype dynamic PSU reconfiguration. On the V100 testbed, adjusting the active PSU count reduces representative standby and idle input power by 57.6% and 17.3%, respectively, relative to the four-PSU baseline, while the preferred count varies across workload phases. A two-actuator experiment on the RTX 5090 testbed coordinates GPU power capping with PSU reconfiguration, using GPU caps and worker admission to constrain demand before capacity reduction and verifying PSU activation before relaxing these constraints.",
      abstract_zh: "人工智能数据中心正将电力从静态基础设施包络转变为一等系统约束。GPU 密集型集群呈现出高强度、突发且随阶段剧烈变化的功率需求，然而当前的云软件栈缺乏能够统一调和功率预算、设备级限制、基础设施状态与工作负载优先级的控制平面。本文提出 WattOS——一种面向 AI 数据中心的软件定义电力控制平面愿景。WattOS 将电力视为可调度、可编程且关乎安全的关键资源，对外暴露 PowerDomain、PowerBudget、PowerPolicy、PowerState 与 PowerActuator 等核心抽象。WattOS 并非依赖孤立的功耗调节旋钮，而是在显式物理约束下通过期望状态调和机制，跨基础设施层、设备层与负载层协同异构调控手段。作为具体实例，我们原型实现了动态 PSU（电源单元）重配置：在 V100 测试平台上，相对四 PSU 基线，动态调整活跃 PSU 数量可将典型待机与空闲输入功耗分别降低 57.6% 与 17.3%，且最优 PSU 数量随工作负载阶段变化；在 RTX 5090 测试平台上的双执行器实验进一步将 GPU 功耗限制与 PSU 重配置协同，先借助 GPU 限功与工作节点准入控制压低功率需求再缩减供电容量，并在确认 PSU 激活后再解除限制。",
      pendingNote: "",
      pendingNote_en: "",

      figures: [
        {
          image: "assets/images/papers/wattos-fig1.png",
          wide: true,
          title: "论文原文 Figure 1：WattOS 电力控制平面架构与期望状态调和闭环",
          title_en: "Original Figure 1: WattOS Power Control Plane & Reconciliation Loop",
          caption: "展示 WattOS 的 Observe–Compare–Act 期望状态调和闭环：左侧汇总 PDU、BMC、GPU/CPU 与调度器的 PowerState 遥测；中间结合 PowerPolicy、PowerBudget 与 PowerDomain 抽象模型；右侧跨基础设施、设备与工作负载三层协同 PowerActuator。",
          caption_en: "WattOS uses an observe–compare–act reconciliation loop to coordinate PowerPolicy, PowerBudget, and PowerDomain abstractions across PowerState telemetry and heterogeneous PowerActuator layers (infrastructure, device, and workload)."
        },
        {
          image: "assets/images/papers/wattos-fig2.png",
          title: "论文原文 Figure 2：WattOS 硬件原型测试平台（4-PSU GPU 服务器与智能 PDU）",
          title_en: "Original Figure 2: WattOS Prototype Testbed (4-PSU GPU Server & Intelligent PDU)",
          caption: "左侧为机架实拍，右侧为供电与控制流拓扑：配备 4 颗 NVIDIA Tesla V100 GPU 与 4 个 2-kW PSU 的 GPU 服务器接入单台支持分口计量与通断控制的智能 PDU，独立管理服务器通过 SNMP/HTTP 以 1 Hz 采集功耗并运行 WattOS。",
          caption_en: "Physical rack setup (left) and power/control topology (right): a four-PSU GPU server connected to an intelligent PDU with per-outlet metering and switching, managed by a separate server running WattOS."
        },
        {
          image: "assets/images/papers/wattos-fig3.png",
          title: "论文原文 Figure 3：YOLOv5 单轮训练期间的自适应 PSU 动态重配置轨迹",
          title_en: "Original Figure 3: Adaptive PSU Reconfiguration During One YOLOv5 Epoch",
          caption: "在约 1000 s 的 YOLOv5 训练周期中，WattOS 随负载阶段自动执行 4 PSUs → 1 PSU → 2 PSUs → 1 PSU 切换，并通过配置保持与观测窗口避免短时波动触发频繁抖动。",
          caption_en: "Adaptive PSU reconfiguration during one YOLOv5 epoch (~1000 s): active PSUs transition 4 → 1 → 2 → 1 as workload demand shifts while avoiding repeated switching on brief fluctuations."
        },
        {
          image: "assets/images/papers/wattos-fig4.png",
          wide: true,
          title: "论文原文 Figure 4：RTX 5090 平台 GPU 功耗上限与 PSU 重配置双执行器协同",
          title_en: "Original Figure 4: Coordinated GPU Power Capping & PSU Reconfiguration (RTX 5090)",
          caption: "在 600 s 定速 BF16 Transformer（10,680 训练步）任务中，(a) 为 PSU2–4 交流输入功耗（实线）与四卡 GPU 总限功（虚线），(b) 为活跃 PSU 数量按 3+1 → 1+1 → 2+1 → 3+1 → 1+1 安全切换，PSU2–4 能耗较静态配置降低 15.9%、较纯 GPU 限功降低 12.4%，整机能耗降低 4.8%。",
          caption_en: "600 s paced BF16 Transformer trace (10,680 steps) on the 4× RTX 5090 testbed: (a) PSU2–4 AC input (solid) and total four-GPU power limit (dashed); (b) active PSUs following 3+1 → 1+1 → 2+1 → 3+1 → 1+1, reducing PSU2–4 energy by 15.9% vs. static provisioning (12.4% vs. GPU capping) and whole-node energy by 4.8%."
        }
      ],

      links: {
        pdf: "https://dl.acm.org/doi/pdf/10.1145/3828161.3857863",
        code: "",
        project: "https://doi.org/10.1145/3828161.3857863"
      },

      bibtex: `@inproceedings{zhang2026wattos,
  title     = {WattOS: Toward a Power Control Plane for AI Data Centers},
  author    = {Zhang, Pu and Tang, Guoming},
  booktitle = {Proceedings of the 2026 ACM Symposium on Cloud Computing Volume 2 (SoCC '26)},
  pages     = {210--216},
  year      = {2026},
  publisher = {Association for Computing Machinery},
  doi       = {10.1145/3828161.3857863},
  url       = {https://doi.org/10.1145/3828161.3857863}
}`,

      fullArticle: {
        background: [
          "在大规模人工智能数据中心中，高密度 GPU 集群正在打破“电力只是静态机房供电包络”的传统假设：单颗 NVIDIA H100 SXM GPU 的 TDP 达 700 W，8 卡 H100 节点额定功耗约 10 kW，机架级 AI 参考设计已达 132 kW/rack，且实际训练负载呈现高强度、突发与阶段相关（phase-dependent）的功率波动。",
          "然而，现有云软件栈（如 Kubernetes、Borg、Slurm）虽具备成熟的计算资源控制平面，却缺乏面向物理电力的统一控制平面：设备级限功（DVFS/RAPL/GPU Capping）缺少机架与供电拓扑上下文，DCIM 缺少工作负载语义与调度协同，调度器则将电力视为外部黑盒。论文 Table 1 系统对比了现有方案在负载感知、拓扑感知、基础设施执行与安全控制四个维度的碎片化缺口。"
        ],
        methodology: [
          "**WattOS** 提出面向 AI 数据中心的软件定义电力控制平面，遵循**安全关键控制（Safety-critical control）**、**期望状态控制（Desired-state control）**与**跨层多时间尺度协同（Cross-layer, timescale-aware actuation）**三项设计原则，对外暴露五类核心抽象：`PowerDomain`（嵌套域与供电拓扑图）、`PowerBudget`（静态/动态功率预算）、`PowerPolicy`（能效、优先级、冗余与碳约束策略）、`PowerState`（观测态与期望态）以及 `PowerActuator`（统一封装基础设施、设备与工作负载三类执行器）。",
          "在执行层面，WattOS 通过 **Observe–Compare–Act** 闭环按「规划 → 前置检查 → 执行 → 遥测验证 → 提交/回滚」的受保护生命周期运行，并解耦三个交互控制环：**设备环（毫秒–秒级）**通过 GPU/CPU 限功快速抵御突发峰值；**负载环（秒–小时级）**通过限流、迁移与延迟重塑需求；**基础设施环（秒–分钟级）**执行 PSU 重配置等持久切换。容量收缩前先施加 GPU 限功与准入约束并回读确认，容量恢复时须先激活 PSU 并连续两次状态验证通过后才解除限制。"
        ],
        resultsDiscussion: [
          "论文在两套真实四卡 GPU 服务器平台上原型验证了动态 PSU 重配置（Figure 2–4）：在 **4× NVIDIA Tesla V100（4× 2-kW PSU + 智能 PDU）**测试平台上，Table 2 实测显示单活跃 PSU 相对默认四 PSU 基线可将待机输入功耗从 **128.42 W 降至 54.46 W（−57.6%）**、空闲输入功耗从 **372.97 W 降至 308.51 W（−17.3%）**；在 YOLOv5 单 epoch 训练中（Figure 3），活跃 PSU 按 `4 → 1 → 2 → 1` 自适应切换。实测单次 PSU 指令耗时 `120–130 ms`、查询 4 路状态约 `200 ms`、输入功率稳定需 `2–3 s`、完整配置扫描需 `5–7 s`。",
          "在 **4× RTX 5090（4× 2-kW PSU，带外 Redfish 控制）**测试平台上，600 s 定速 BF16 Transformer（10,680 步）双执行器协同实验（Figure 4）以单 PSU 额定容量的 80% 核算可用预算并预留一颗 PSU 冗余容量，所有四次切换（`3+1 → 1+1 → 2+1 → 3+1 → 1+1`）均通过时序与容量校验；**PSU2–4 累计能耗较静态配置降低 15.9%、较纯 GPU 限功降低 12.4%，整机总能耗较静态配置降低 4.8%**。"
        ],
        tables: [
          {
            id: "wattos-tab1",
            caption: "Table 1（论文原文）：不同电力管理架构的能力对比（✓ 完整支持；△ 部分支持；× 无显式支持）",
            columns: ["Approach", "Workload", "Topology", "Infra. actuation", "Safety control"],
            rows: [
              { cells: ["Device-level power management", "△", "×", "×", "△"] },
              { cells: ["DCIM and facility systems", "×", "✓", "△", "△"] },
              { cells: ["Cluster schedulers", "✓", "×", "×", "×"] },
              { cells: ["Carbon-aware scheduling", "✓", "×", "×", "×"] },
              { isHighlight: true, cells: ["**WattOS (Proposed)**", "**✓**", "**✓**", "**✓**", "**✓**"] }
            ],
            note: "原文 Table 1（ACM SoCC '26 Vol. 2, p. 211）：WattOS 是唯一同时打通负载感知、供电拓扑、基础设施执行与安全关键控制的统一控制平面设计。"
          },
          {
            id: "wattos-tab2",
            caption: "Table 2（论文原文）：V100 测试平台待机与空闲状态下的静态 PSU 输入功耗测量（相对 4-PSU 基线）",
            columns: ["Active PSUs", "Standby Power (W)", "Idle Power (W)", "Static comparison"],
            rows: [
              { isHighlight: true, cells: ["**1**", "**54.46 (−57.6%)**", "**308.51 (−17.3%)**", "Largest reduction"] },
              { cells: ["2", "80.34 (−37.4%)", "329.45 (−11.7%)", "Moderate reduction"] },
              { cells: ["3", "104.01 (−19.0%)", "346.62 (−7.1%)", "Smallest reduction"] },
              { cells: ["4", "128.42", "372.97", "Default baseline"] }
            ],
            note: "原文 Table 2（ACM SoCC '26 Vol. 2, p. 214）：输入功耗随活跃 PSU 数量单调上升，表明低负载阶段静态全开冗余电源存在显著能效开销。"
          },
          {
            id: "wattos-tab3",
            align: "left",
            caption: "表 3：双硬件测试平台控制延迟与跨层协同能耗实证汇总（Sections 4.2–4.4）",
            columns: ["测试平台 / 场景", "硬件与控制机制", "核心量化指标"],
            rows: [
              { cells: ["**V100 Testbed**（PSU 执行延迟）", "4× V100, 4× 2-kW PSU, 智能 PDU (SNMP/HTTP 1 Hz)", "单次切换指令 **120–130 ms**；4 路状态查询约 **200 ms**；功率稳定 **2–3 s**；全扫 **5–7 s**"] },
              { isHighlight: true, cells: ["**RTX 5090 Testbed**（双执行器协同）", "4× RTX 5090, 4× 2-kW PSU (Redfish), 600 s / 10,680 步 BF16 Transformer", "4 次切换（3+1→1+1→2+1→3+1→1+1）全部通过安全校验；PSU2–4 能耗 **−15.9%**（vs 静态）/ **−12.4%**（vs GPU 限功）；整机能耗 **−4.8%**"] }
            ],
            note: "数据来源：Pu Zhang & Guoming Tang, ACM SoCC '26 Vol. 2, pp. 214–215 (DOI: 10.1145/3828161.3857863)。"
          }
        ]
      },
      fullArticle_en: {
        background: [
          "In modern AI data centers, GPU-dense clusters break the assumption that power is a static facility envelope: an NVIDIA H100 SXM GPU reaches 700 W TDP, an 8-GPU H100 node draws ~10 kW rated power, and rack-scale AI reference designs reach 132 kW per rack with bursty, phase-dependent power signatures.",
          "While Kubernetes, Borg, and Slurm provide mature control planes for compute, physical power remains fragmented across device knobs (DVFS, RAPL, GPU capping), facility DCIM systems, and cluster schedulers. Table 1 summarizes this four-way architectural gap across workload awareness, power topology, infrastructure actuation, and safety-critical control."
        ],
        methodology: [
          "**WattOS** defines a software-defined power control plane guided by three principles—**safety-critical control**, **desired-state control**, and **cross-layer, timescale-aware actuation**—exposing five core abstractions: `PowerDomain`, `PowerBudget`, `PowerPolicy`, `PowerState`, and `PowerActuator`.",
          "Execution follows a guarded **observe–compare–act** lifecycle (plan, pre-check, execute, verify, and commit/rollback) across three interacting timescales: a **device loop** (ms–s, GPU/CPU capping), a **workload loop** (s–hours, throttling/migration/deferral), and an **infrastructure loop** (s–min, PSU reconfiguration). Before reducing PSU capacity, GPU caps and admission budgets are lowered and verified; before relaxing constraints, newly activated PSUs pass two consecutive state confirmations."
        ],
        resultsDiscussion: [
          "We prototype dynamic PSU reconfiguration on two GPU server testbeds (Figures 2–4). On the **4× NVIDIA Tesla V100 testbed** (4× 2-kW PSUs + intelligent PDU at 1 Hz), Table 2 shows one active PSU reduces standby input power from **128.42 W to 54.46 W (−57.6%)** and idle power from **372.97 W to 308.51 W (−17.3%)** relative to the 4-PSU baseline. During one YOLOv5 epoch (Figure 3), active PSUs adapt along `4 → 1 → 2 → 1`. PSU commands average `120–130 ms`, querying four states takes ~`200 ms`, input power stabilizes in `2–3 s`, and a full sweep takes `5–7 s`.",
          "On the **4× RTX 5090 testbed** (4× 2-kW PSUs controlled via out-of-band Redfish), a 600 s paced BF16 Transformer workload (10,680 steps, Figure 4) coordinates GPU capping with PSU reconfiguration under an 80% per-PSU capacity budget with one reserved PSU. All four transitions (`3+1 → 1+1 → 2+1 → 3+1 → 1+1`) pass logged ordering and capacity checks, cutting **PSU2–4 energy by 15.9%** vs. static provisioning (**12.4%** vs. GPU capping) and **whole-node energy by 4.8%** vs. static provisioning."
        ],
        tables: [
          {
            id: "wattos-tab1",
            caption: "Table 1 (Original): Architectural comparison; ✓: full support; △: partial support; ×: no explicit support",
            columns: ["Approach", "Workload", "Topology", "Infra. actuation", "Safety control"],
            rows: [
              { cells: ["Device-level power management", "△", "×", "×", "△"] },
              { cells: ["DCIM and facility systems", "×", "✓", "△", "△"] },
              { cells: ["Cluster schedulers", "✓", "×", "×", "×"] },
              { cells: ["Carbon-aware scheduling", "✓", "×", "×", "×"] },
              { isHighlight: true, cells: ["**WattOS (Proposed)**", "**✓**", "**✓**", "**✓**", "**✓**"] }
            ],
            note: "Original Table 1 (ACM SoCC '26 Vol. 2, p. 211)."
          },
          {
            id: "wattos-tab2",
            caption: "Table 2 (Original): Static PSU power measurements under standby and idle conditions (vs. 4-PSU baseline)",
            columns: ["Active PSUs", "Standby Power (W)", "Idle Power (W)", "Static comparison"],
            rows: [
              { isHighlight: true, cells: ["**1**", "**54.46 (−57.6%)**", "**308.51 (−17.3%)**", "Largest reduction"] },
              { cells: ["2", "80.34 (−37.4%)", "329.45 (−11.7%)", "Moderate reduction"] },
              { cells: ["3", "104.01 (−19.0%)", "346.62 (−7.1%)", "Smallest reduction"] },
              { cells: ["4", "128.42", "372.97", "Default baseline"] }
            ],
            note: "Original Table 2 (ACM SoCC '26 Vol. 2, p. 214)."
          },
          {
            id: "wattos-tab3",
            align: "left",
            caption: "Table 3: Prototype Actuation Latencies & Coordinated Energy Results (Sections 4.2–4.4)",
            columns: ["Testbed / Evaluation", "Hardware & Control Setup", "Verified Quantitative Results"],
            rows: [
              { cells: ["**V100 Testbed** (PSU Actuation)", "4× V100, 4× 2-kW PSUs, Intelligent PDU (SNMP/HTTP 1 Hz)", "Command latency **120–130 ms**; 4-state query ~**200 ms**; power settling **2–3 s**; full sweep **5–7 s**"] },
              { isHighlight: true, cells: ["**RTX 5090 Testbed** (Two-Actuator)", "4× RTX 5090, 4× 2-kW PSUs (Redfish), 600 s / 10,680-step BF16 Transformer", "All 4 transitions (3+1→1+1→2+1→3+1→1+1) verified; PSU2–4 energy **−15.9%** (vs. static) / **−12.4%** (vs. GPU cap); whole-node **−4.8%**"] }
            ],
            note: "Source: Pu Zhang & Guoming Tang, ACM SoCC '26 Vol. 2, pp. 214–215 (DOI: 10.1145/3828161.3857863)."
          }
        ]
      }
    },

    {
      id: "zspaprune-arxiv2025",
      title: "ZSPAPrune: Zero-Shot Prompt-Aware Token Pruning for Vision-Language Models",
      title_zh: "ZSPAPrune：面向视觉语言模型的零样本提示感知 Token 剪枝",
      authors: [
        { name: "Pu Zhang", highlight: true, note: "第一作者", note_en: "First Author" },
        { name: "Yuwei Li", highlight: false },
        { name: "Xingyuan Xian", highlight: false },
        { name: "Guoming Tang", highlight: false }
      ],
      venue: "arXiv preprint arXiv:2510.17197",
      venue_short: "arXiv 2025",
      venueLogo: "assets/images/venues/arxiv.svg",
      venueLogoAlt: "arXiv",
      year: 2025,
      category: "preprint",
      badges: ["Preprint", "cs.CV / cs.AI"],
      teaserImage: "",
      tldr: "提出即插即用的免训练提示感知分层视觉 Token 剪枝方法，在 90% 剪枝率下保留约 90% 原始精度，同时平均降低端到端推理延迟 101.4 ms。",
      tldr_en: "A zero-shot, plug-and-play hierarchical visual token pruning framework balancing task relevance and information diversity, retaining ~90% of original accuracy at a 90% pruning rate while reducing end-to-end latency by 101.4 ms on average.",

      highlights: [
        "**提示感知分层过滤**：通过查询文本提示聚合高层语义表征（均值池化最优），先选取与任务高度相关的核心视觉 Token，再补充多样性 Token 以保留上下文覆盖。",
        "**零样本即插即用**：无需抽取视觉编码器注意力分数或重新微调模型，已成功适配 LLaVA-1.5、LLaVA-NeXT-7B 与 Qwen2.5-VL 等多类架构。",
        "**延迟与显存双重收益**：即使在高剪枝率（90% 剪枝 / 仅保留 10% Token）下仍能保留约 90% 原始精度，平均端到端推理延迟降低 101.4 ms，并在 MMMU 样本中减少 172–234 MB 峰值显存。"
      ],
      highlights_en: [
        "**Prompt-Aware Hierarchical Filtering**: Aggregates query prompt embeddings via mean pooling into a global semantic vector, selecting task-relevant core visual tokens first and supplementing them with diversity tokens to retain scene context.",
        "**Zero-Shot & Plug-and-Play**: Requires no vision-encoder attention extraction or model retraining, seamlessly generalizing across LLaVA-1.5, LLaVA-NeXT-7B, and Qwen2.5-VL.",
        "**Latency & Memory Efficiency**: Retains roughly 90% of original accuracy at an aggressive 90% pruning rate (10% tokens kept), lowering average end-to-end latency by 101.4 ms and peak GPU memory by 172–234 MB on MMMU samples."
      ],

      abstract: "As the capabilities of Vision-Language Models (VLMs) advance, they can process increasingly large inputs, which, unlike in LLMs, generates significant visual token redundancy and leads to prohibitive inference costs. While many methods aim to reduce these costs by pruning visual tokens, existing approaches, whether based on attention or diversity, typically neglect the guidance of the text prompt and thus fail to prioritize task relevance. In this work, we propose a novel, zero-shot method that reframes the problem by introducing a prompt-aware perspective, explicitly modeling visual token pruning as a balance between task relevance and information diversity. Our hierarchical approach first selects a core set of task-relevant visual tokens and then supplements them with diversity tokens to preserve broader context. Experiments across multiple models and benchmarks show that our method achieves performance that matches or surpasses the state-of-the-art with only minimal accuracy loss, even when pruning up to 90% of the tokens. Furthermore, these gains are accompanied by significant reductions in GPU memory footprint and inference latency.",
      abstract_zh: "随着视觉语言模型（VLM）能力不断提升，模型需要处理规模日益庞大的多模态输入；与纯文本大模型不同，图像与视频编码会产生大量视觉 Token 冗余，带来高昂的推理成本。尽管已有多种工作通过剪枝视觉 Token 降低推理开销，但基于注意力或多样性的现有方法往往忽视了文本提示（text prompt）的引导，因而难以突出任务相关性。为此，本文从提示感知视角重新审视该问题，提出一种无需训练（zero-shot）的新型方法 ZSPAPrune，将视觉 Token 剪枝显式建模为任务相关性与信息多样性之间的可调权衡。通过分层筛选机制，方法首先挑选出一组核心的任务相关视觉 Token，随后补充多样性 Token 以保留更广泛的全局上下文。跨多模型与多基准的实验表明，即便在剪去高达 90% 视觉 Token 的情况下，本方法仍能取得达到或优于现有领先方法的精度表现，同时显著降低 GPU 显存占用与推理延迟。",

      figures: [
        {
          image: "assets/images/papers/zspaprune-fig1.png",
          wide: true,
          title: "Figure 1: Trade-off between task relevance and information diversity",
          title_en: "Figure 1: Trade-off between task relevance and information diversity",
          caption: "论文原文 Figure 1：不同剪枝准则（Original 原图、Information Diversity 信息多样性、Task Relevance 任务相关性与 Trade-off 权衡策略）在两个示例查询上的视觉 Token 选择效果对比，兼顾目标聚焦与上下文覆盖。",
          caption_en: "Figure 1 from the paper: Visual comparison across Original tokens, Information Diversity, Task Relevance, and the Trade-off strategy on two sample queries, capturing both task-salient regions and surrounding scene context."
        },
        {
          image: "assets/images/papers/zspaprune-fig2.png",
          wide: true,
          title: "Figure 2: ZSPAPrune",
          title_en: "Figure 2: ZSPAPrune",
          caption: "论文原文 Figure 2：ZSPAPrune 整体架构。左侧为总体输入输出流程，右侧展示三阶段机制：Prompt Simplification（提示均值聚合）、Prompt-Aware（核心视觉 Token 筛选）与 Diversity Balance（多样性互补扩展）。",
          caption_en: "Figure 2 from the paper: Overview of ZSPAPrune (left) and its three decoupled stages (right): Prompt Simplification via mean pooling, Prompt-Aware relevance selection, and Diversity Balance augmentation."
        },
        {
          image: "assets/images/papers/zspaprune-fig3.png",
          wide: true,
          title: "Figure 3: Comparison results of different k on Qwen2.5-VL-7B-Instruct",
          title_en: "Figure 3: Comparison results of different k (core-diversity ratio) on Qwen2.5-VL-7B-Instruct across MMMU, GQA and POPE",
          caption: "论文原文 Figure 3：在 Qwen2.5-VL-7B-Instruct（90% 剪枝率）下不同核心—多样性比例参数 k 在 MMMU、GQA 与 POPE 基准上的准确率曲线。MMMU 在 k = 0.4 达到峰值，而 GQA 与 POPE 分别在 k = 0.1 与 k = 0.2 取得最佳表现。",
          caption_en: "Figure 3 from the paper: Sensitivity to the core-diversity balancing coefficient k on Qwen2.5-VL-7B-Instruct (90% pruning rate) across MMMU, GQA, and POPE. MMMU peaks at k = 0.4, whereas GQA and POPE perform best at k = 0.1 and k = 0.2."
        }
      ],

      links: {
        pdf: "https://arxiv.org/pdf/2510.17197",
        code: "",
        project: "https://arxiv.org/abs/2510.17197"
      },

      bibtex: `@article{zhang2025zspaprune,
  title   = {ZSPAPrune: Zero-Shot Prompt-Aware Token Pruning for Vision-Language Models},
  author  = {Zhang, Pu and Li, Yuwei and Xian, Xingyuan and Tang, Guoming},
  journal = {arXiv preprint arXiv:2510.17197},
  year    = {2025}
}`,

      fullArticle: {
        background: [
          "随着多模态视觉语言模型（VLM）向高分辨率图像与长视频序列演进，ViT/CLIP 等视觉编码器会输出数百至数千个投影视觉 Token（Ẽᵥ = p(Eᵥ), |Ẽᵥ| = n）。与纯文本大模型相比，空间相邻或背景图像块之间存在大量像素级与语义级冗余，使 LLM 解码器 Y = f_φ([Eₜ; p(Eᵥ)]) 的前向计算与显存占用急剧膨胀。",
          "现有免训练剪枝工作主要沿两个极端展开：（1）纯信息多样性驱动方法（如 DivPrune）仅在视觉 Token 集合内部降低特征冗余，虽能覆盖全局背景，但对用户查询语义完全无感知；（2）纯任务相关性筛选（All-in Task-Relevance）容易过度聚集于少数局部图像块，在需要完整场景图或文字上下文的基准上产生严重退化（例如 LLaVA-1.5-7B 在 GQA 上跌至 43.2、在 TextVQA 上骤降至 11.6）。因此，如何在不依赖重新微调的前提下显式平衡任务相关性与信息多样性，成为高效 VLM 推理的关键问题。"
        ],
        methodology: [
          "ZSPAPrune 面向投影后的视觉 Token 序列 Ẽᵥ 与文本提示序列 Eₜ，采用零样本、免访问视觉编码器注意力头的三阶段解耦架构：",
          "（1）提示语义简化（Prompt Simplification）：直接逐一与提示词每个 Token 计算相似度易受局部功能词干扰，方法首先通过均值池化将长度为 m 的文本提示嵌入聚合为单一全局语义向量 t̄ ∈ ℝᵈ（见式 4）。",
          "（2）提示感知核心 Token 筛选（Prompt-Aware Core Selection）：计算全局提示向量 t̄ 与每个视觉 Token vⱼ 的余弦相似度分数 sⱼ，并选取得分最高的 k 个核心视觉 Token 组成任务核心子集 Ẽ_core（见式 5–7）。",
          "（3）信息多样性互补扩展（Diversity Balance）：为避免过度聚焦单一局部而丢失背景关系，从剩余候选池 Ẽ_pool 中迭代挑选与当前已选集合最大相似度最低（即信息增益最大）的 k̃ 个 Token，使最终保留集合满足总预算 budget = k + k̃（见式 8–9）。"
        ],
        resultsDiscussion: [
          "表 1 至表 4 汇总了在 LLaVA 1.5-7B、LLaVA-NeXT-7B 与 Qwen2.5-VL-7B-Instruct 三大主流 VLM 架构以及六个多模态基准（MMMU、GQA、AI2D、POPE、TextVQA、ChartQA）上高达 **90% 视觉 Token 剪枝率**的系统评测结果。",
          "主对比结果（表 1）表明：ZSPAPrune 在 90% 剪枝率下普遍维持约 90% 甚至超越未剪枝模型的准确率（如 Qwen2.5-VL-7B-Instruct 在 MMMU 达 43.9 / 91.1%、ChartQA 达 73.8 / 100.0%，显著优于纯相关性剪枝的 41.9 与 69.3）；效率分析（表 3，900 条 MMMU 样本）表明平均端到端推理延迟由 365.6 ms 降至 264.2 ms（↓ 101.4 ms），三条评测样本视觉 Token 从 576 压缩至 58 且峰值显存分别下降 172.0 MB、234.0 MB 与 174.0 MB；比例系数消融（表 2）揭示跨学科推理任务（MMMU）在核心—多样性比 k = 0.4 取得峰值，而全局场景与判别任务（GQA、POPE）则在 k = 0.1、0.2 时表现最优；提示聚合消融（表 4）进一步验证均值池化（Mean Pooling）显著优于无池化（None）与最大池化（Max Pooling）。"
        ],
        equations: [
          {
            num: "Eq. (4)",
            title: "Prompt Simplification — 全局提示向量均值聚合",
            title_en: "Prompt Simplification — Mean Pooling of Query Tokens",
            mathml: `<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>t</mi><mo stretchy="false">&#x00AF;</mo></mover><mo>=</mo><mfrac><mn>1</mn><mi>m</mi></mfrac><munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>m</mi></munderover><msub><mi>t</mi><mi>i</mi></msub><mo>,</mo><mspace width="1.2em"/><mover><mi>t</mi><mo stretchy="false">&#x00AF;</mo></mover><mo>&#x2208;</mo><msup><mi>&#x211D;</mi><mi>d</mi></msup></mrow></math>`
          },
          {
            num: "Eq. (5)",
            title: "Prompt-Visual Task Relevance — 提示—视觉余弦相关性计算",
            title_en: "Prompt-Visual Task Relevance Score",
            mathml: `<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>s</mi><mi>j</mi></msub><mo>=</mo><mfrac><mrow><mover><mi>t</mi><mo stretchy="false">&#x00AF;</mo></mover><mo>&#x22C5;</mo><msub><mi>v</mi><mi>j</mi></msub></mrow><mrow><msub><mrow><mo>&#x2016;</mo><mover><mi>t</mi><mo stretchy="false">&#x00AF;</mo></mover><mo>&#x2016;</mo></mrow><mn>2</mn></msub><mo>&#x22C5;</mo><msub><mrow><mo>&#x2016;</mo><msub><mi>v</mi><mi>j</mi></msub><mo>&#x2016;</mo></mrow><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="1.2em"/><mo>&#x2200;</mo><mi>j</mi><mo>&#x2208;</mo><mrow><mo stretchy="false">{</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>&#x2026;</mo><mo>,</mo><mi>n</mi><mo stretchy="false">}</mo></mrow></mrow></math>`
          },
          {
            num: "Eq. (6)–(7)",
            title: "Top-k Core Token Selection — 核心视觉 Token 子集提取",
            title_en: "Top-k Core Visual Token Selection",
            mathml: `<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi mathvariant="bold-italic">I</mi><mtext>core</mtext></msub><mo>=</mo><mi>arg</mi><mtext>Top-</mtext><mi>k</mi><mrow><mo stretchy="false">(</mo><msub><mi>s</mi><mi>j</mi></msub><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo></mrow><mo>,</mo><mspace width="1.4em"/><msub><mover><mi mathvariant="bold-italic">E</mi><mo stretchy="false">~</mo></mover><mtext>core</mtext></msub><mo>=</mo><mrow><mo stretchy="false">{</mo><msub><mi>v</mi><mi>j</mi></msub><mo>&#x2223;</mo><mi>j</mi><mo>&#x2208;</mo><msub><mi mathvariant="bold-italic">I</mi><mtext>core</mtext></msub><mo stretchy="false">}</mo></mrow></mrow></math>`
          },
          {
            num: "Eq. (8)–(9)",
            title: "Diversity Balance — 最小冗余多样性增量选择与集合更新",
            title_en: "Iterative Diversity Balance & Subset Update",
            mathml: `<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>v</mi><mo>*</mo></msup><mo>=</mo><mi>arg</mi><munder><mi>min</mi><mrow><msub><mi>v</mi><mi>x</mi></msub><mo>&#x2208;</mo><msub><mover><mi>E</mi><mo stretchy="false">~</mo></mover><mtext>pool</mtext></msub></mrow></munder><mrow><mo maxsize="1.2em" minsize="1.2em">(</mo><munder><mi>max</mi><mrow><msub><mi>v</mi><mi>y</mi></msub><mo>&#x2208;</mo><msub><mover><mi>E</mi><mo stretchy="false">~</mo></mover><mtext>selected</mtext></msub></mrow></munder><mtext>sim</mtext><mrow><mo stretchy="false">(</mo><msub><mi>v</mi><mi>x</mi></msub><mo>,</mo><msub><mi>v</mi><mi>y</mi></msub><mo stretchy="false">)</mo></mrow><mo maxsize="1.2em" minsize="1.2em">)</mo></mrow><mo>,</mo><mspace width="1.2em"/><mtext>budget</mtext><mo>=</mo><mi>k</mi><mo>+</mo><mover><mi>k</mi><mo stretchy="false">~</mo></mover></mrow></math>`
          }
        ],
        tables: [
          {
            id: "table-1",
            caption: "Table 1（原文主实验）：在 LLaVA 1.5-7B、LLaVA-NeXT-7B 与 Qwen2.5-VL-7B-Instruct 上 90% 剪枝率下的各基准精度 / 保留率对比。",
            caption_en: "Table 1: Comparison of ZSPAPrune and baselines across LLaVA 1.5-7B, LLaVA-NeXT-7B, and Qwen2.5-VL-7B-Instruct (90% pruning rate; score / relative retention).",
            columns: ["Method / Model", "MMMU", "GQA", "AI2D", "POPE", "TextVQA", "ChartQA"],
            rows: [
              { isGroup: true, label: "LLaVA 1.5-7B" },
              { cells: ["**Original**", "25.4 / 100.0%", "58.7 / 100.0%", "29.1 / 100.0%", "85.6 / 100.0%", "39.5 / 100.0%", "44.0 / 100.0%"] },
              { cells: ["All-in Task-Relevance", "25.3 / 99.6%", "43.2 / 73.6%", "28.0 / 96.2%", "71.7 / 83.8%", "11.6 / 29.4%", "50.3 / 114.3%"] },
              { cells: ["DivPrune", "25.4 / 100.0%", "52.4 / 89.3%", "28.7 / 98.6%", "84.7 / 98.9%", "33.2 / 84.1%", "51.5 / 117.0%"] },
              { isHighlight: true, cells: ["**ZSPAPrune**", "**25.4 / 100.0%**", "**52.4 / 89.3%**", "**28.8 / 99.0%**", "**84.7 / 98.9%**", "33.0 / 83.5%", "**54.0 / 122.7%**"] },
              { isGroup: true, label: "LLaVA-NeXT-7B" },
              { cells: ["**Original**", "34.0 / 100.0%", "60.0 / 100.0%", "58.9 / 100.0%", "87.4 / 100.0%", "51.3 / 100.0%", "61.6 / 100.0%"] },
              { cells: ["All-in Task-Relevance", "31.9 / 93.8%", "41.3 / 68.8%", "56.7 / 96.3%", "33.0 / 37.8%", "9.3 / 18.1%", "54.1 / 90.2%"] },
              { cells: ["DivPrune", "33.8 / 99.4%", "41.0 / 68.3%", "59.1 / 100.3%", "87.0 / 99.5%", "43.7 / 85.2%", "60.5 / 98.2%"] },
              { isHighlight: true, cells: ["**ZSPAPrune**", "**33.8 / 99.4%**", "**41.0 / 68.3%**", "**59.2 / 100.5%**", "**87.6 / 100.2%**", "41.9 / 81.7%", "**60.8 / 98.7%**"] },
              { isGroup: true, label: "Qwen2.5-VL-7B-Instruct" },
              { cells: ["**Original**", "48.2 / 100.0%", "57.7 / 100.0%", "80.6 / 100.0%", "85.8 / 100.0%", "77.9 / 100.0%", "73.8 / 100.0%"] },
              { cells: ["All-in Task-Relevance", "41.9 / 86.9%", "39.8 / 69.0%", "64.7 / 80.3%", "49.5 / 57.7%", "50.8 / 65.2%", "69.3 / 93.9%"] },
              { cells: ["DivPrune", "42.6 / 88.4%", "48.2 / 83.5%", "66.3 / 82.3%", "65.7 / 76.6%", "57.3 / 73.6%", "73.7 / 99.9%"] },
              { isHighlight: true, cells: ["**ZSPAPrune**", "**43.9 / 91.1%**", "**49.0 / 85.0%**", "65.3 / 81.0%", "**69.0 / 80.4%**", "54.9 / 70.5%", "**73.8 / 100.0%**"] }
            ]
          },
          {
            id: "table-2",
            caption: "Table 2（核心—多样性比例消融）：Qwen2.5-VL-7B-Instruct 在 90% 剪枝率下不同核心—多样性比例 k 对比（O 表示未剪枝基线）。",
            caption_en: "Table 2: Effect of varying the core-diversity ratio k on Qwen2.5-VL-7B-Instruct (90% pruning rate; O denotes Original unpruned baseline).",
            columns: ["Metric", "O", "0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7", "0.8", "0.9"],
            rows: [
              { cells: ["**MMMU Acc**", "**48.2**", "42.9", "43.3", "43.4", "**43.9**", "43.6", "43.1", "43.2", "43.0", "41.6"] },
              { cells: ["**GQA Acc**", "**57.7**", "**49.0**", "48.5", "48.2", "47.9", "47.0", "46.6", "45.5", "44.1", "42.8"] },
              { cells: ["**POPE F1**", "**85.8**", "68.2", "**69.0**", "65.3", "66.4", "65.7", "63.7", "61.9", "58.0", "53.9"] }
            ]
          },
          {
            id: "table-3",
            caption: "Table 3（效率与显存分析）：LLaVA 1.5-7B 在 MMMU 基准（900 条样本）上的平均端到端延迟与峰值 GPU 显存开销对比。",
            caption_en: "Table 3: Efficiency analysis on LLaVA 1.5-7B across MMMU (900 samples) comparing E2E latency and peak GPU memory.",
            columns: ["Metric (LLaVA 1.5-7B)", "Original", "DivPrune", "ZSPAPrune"],
            rows: [
              { cells: ["**Average E2E Latency (ms)**", "365.6", "256.9 / **↓ 108.7**", "264.2 / **↓ 101.4**"] },
              { isGroup: true, label: "Sample 1 (576 → 58 visual tokens)" },
              { cells: ["Peak GPU Memory (MB)", "14336.8", "14164.8 / **↓ 172.0**", "14164.8 / **↓ 172.0**"] },
              { isGroup: true, label: "Sample 2 (576 → 58 visual tokens)" },
              { cells: ["Peak GPU Memory (MB)", "14398.8", "14164.8 / **↓ 234.0**", "14164.8 / **↓ 234.0**"] },
              { isGroup: true, label: "Sample 3 (576 → 58 visual tokens)" },
              { cells: ["Peak GPU Memory (MB)", "14318.8", "14144.8 / **↓ 174.0**", "14144.8 / **↓ 174.0**"] }
            ]
          },
          {
            id: "table-4",
            caption: "Table 4（提示聚合策略消融）：在 Qwen2.5-VL-7B-Instruct（90% 剪枝率）上对比无池化（None）、最大池化（Max）与均值池化（Mean）。",
            caption_en: "Table 4: Comparison of prompt pooling strategies on Qwen2.5-VL-7B-Instruct across MMMU and POPE (90% pruning rate).",
            columns: ["Metric", "O", "None", "Max", "Mean"],
            rows: [
              { cells: ["**MMMU Acc**", "**48.2**", "43.3", "42.0", "**43.9**"] },
              { cells: ["**POPE F1**", "**85.8**", "68.2", "67.3", "**69.0**"] }
            ]
          }
        ]
      },
      fullArticle_en: {
        background: [
          "As Vision-Language Models (VLMs) process increasingly rich high-resolution image and video inputs, vision encoders such as ViT and CLIP emit hundreds to thousands of projected visual tokens (Ẽᵥ = p(Eᵥ), |Ẽᵥ| = n). Substantial redundancy across spatial patches drives prohibitive decoding latency and GPU memory consumption in Y = f_φ([Eₜ; p(Eᵥ)]).",
          "Prior training-free pruning approaches sit at two extremes: diversity-only methods (e.g., DivPrune) ignore guidance from the text query, whereas All-in Task-Relevance selection over-concentrates on narrow regions and degrades sharply on context-dependent QA such as GQA (43.2 vs. 52.4) and TextVQA (11.6 vs. 33.0 on LLaVA-1.5-7B). Bridging both criteria without retraining is therefore essential for efficient VLM inference."
        ],
        methodology: [
          "ZSPAPrune operates directly on projected visual token embeddings Ẽᵥ and text prompt embeddings Eₜ in a zero-shot, three-stage decoupled pipeline without extracting vision-encoder attention scores:",
          "(1) Prompt Simplification applies mean pooling over the m query prompt tokens to produce a single semantic vector t̄ ∈ ℝᵈ capturing holistic query intent (Eq. 4).",
          "(2) Prompt-Aware Core Selection computes cosine similarity scores sⱼ between t̄ and every visual token vⱼ, selecting the top-k core visual tokens Ẽ_core most relevant to the prompt (Eq. 5–7).",
          "(3) Diversity Balance iteratively expands the selected set with k̃ diversity tokens from the remaining candidate pool Ẽ_pool by minimizing maximum similarity to already selected tokens under budget = k + k̃ (Eq. 8–9)."
        ],
        resultsDiscussion: [
          "Tables 1–4 report comprehensive zero-shot evaluations at a **90% visual token pruning rate** across LLaVA 1.5-7B, LLaVA-NeXT-7B, and Qwen2.5-VL-7B-Instruct on MMMU, GQA, AI2D, POPE, TextVQA, and ChartQA.",
          "In Table 1, ZSPAPrune preserves roughly 90% or more of original accuracy across benchmarks (reaching 43.9 / 91.1% on MMMU and 73.8 / 100.0% on ChartQA for Qwen2.5-VL-7B-Instruct). Table 3 (900 MMMU samples on LLaVA 1.5-7B) shows average end-to-end latency dropping from 365.6 ms to 264.2 ms (↓ 101.4 ms) with 576 → 58 visual tokens and peak GPU memory reductions of 172.0 MB, 234.0 MB, and 174.0 MB across evaluated samples. Ablations confirm dataset-dependent k optima in Table 2 and the consistent advantage of Mean pooling in Table 4."
        ]
      }
    }
  ],

  // 4. 教育经历 (Education) — 可按需继续补充本硕阶段与起止年份
  education: [
    {
      degree: "哲学博士 (Ph.D.) · 拟入学",
      degree_en: "Incoming Ph.D. Student in Data Science and Analytics",
      school: "香港科技大学（广州）",
      school_en: "The Hong Kong University of Science and Technology (Guangzhou) (HKUST(GZ))",
      period: "2027 春季入学",
      period_en: "Spring 2027",
      department: "信息枢纽 · 数据科学与分析学域 (DSA)",
      department_en: "Information Hub · Data Science and Analytics (DSA) Thrust",
      details: "所属团队：Sustainable Computing Lab (SusCom-Lab)。指导教师：唐国明 (Guoming Tang) 助理教授。研究方向：AI 数据中心电力控制与高效多模态推理。",
      details_en: "Group: Sustainable Computing Lab (SusCom-Lab). Advisor: Prof. Guoming Tang. Research Focus: Power Control for AI Data Centers & Efficient Multimodal Inference."
    },
    {
      degree: "研究助理 (Research Assistant)",
      degree_en: "Research Assistant (RA)",
      school: "香港科技大学（广州）",
      school_en: "The Hong Kong University of Science and Technology (Guangzhou) (HKUST(GZ))",
      period: "2025 – 至今",
      period_en: "2025 – Present",
      department: "信息枢纽 · 数据科学与分析学域 (DSA)",
      department_en: "Information Hub · Data Science and Analytics (DSA) Thrust",
      details: "所属团队：Sustainable Computing Lab (SusCom-Lab)。指导教师：唐国明 (Guoming Tang) 助理教授。",
      details_en: "Group: Sustainable Computing Lab (SusCom-Lab). Advisor: Prof. Guoming Tang."
    },
    {
      degree: "工学学士",
      degree_en: "Bachelor of Engineering (B.Eng.)",
      school: "西安理工大学",
      school_en: "Xi'an University of Technology",
      period: "2020 – 2024",
      period_en: "2020 – 2024",
      department: "机器人工程专业（2020 级）",
      department_en: "Robotics Engineering"
    }
  ],

  // 5. 学术服务 (Academic Services) — 留空将自动隐藏，可按需补充审稿人/助教经历
  services: [],

  // 6. 荣誉与奖项 (Honors & Awards) — 留空将自动隐藏，可按需补充个人奖项记录
  awards: []
};
