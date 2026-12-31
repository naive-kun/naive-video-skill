window.MOTION_LIBRARY = {
  "notes": [
    {
      "id": "R20",
      "title": "鼠标动效 · 箭尖按下再让开",
      "category": "录屏",
      "source": "屏幕操作",
      "date": "2026-12-31",
      "tags": "屏幕操作 鼠标动效 光标 鼠标 点击 箭头 弧线 回弹 录屏 输入 按钮 让位",
      "use": "演示点哪个按钮，随后要让观众看清新出现的选项。",
      "motion": "指针走弧线靠近加号，箭尖在按下时留在原位，箭身回弹，菜单打开后光标退到留白。",
      "adapt": "可编辑示意用 move、click 和 feedback 锚定同一落点，按钮跟随按压。菜单出现后让开文字。",
      "sound": "示范静音。实录优先保留原声和已有点击声。",
      "limit": "录屏里已有指针就只做取景。不要重画第二只鼠标或补造结果。",
      "evidence": "用本项目屏幕操作模块绘制的五秒示范。",
      "links": [
        {
          "label": "参考工程 · 守拙",
          "url": "https://github.com/Shouzhuo03/Shouzhuo-Video-Projects/tree/8ac27265e81f66957fcfd596894dec312110e709"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R21",
      "title": "智能运镜 · 入口和菜单一起入镜",
      "category": "运镜",
      "source": "屏幕操作",
      "date": "2026-12-31",
      "tags": "屏幕操作 智能运镜 自动取景 镜头 推近 放大 拉回 跟随 录屏 导出 界面 反馈 菜单",
      "use": "按钮很小，点击后还要让人找到新面板。",
      "motion": "先给全景，鼠标靠近导出按钮时推近。按钮和格式面板同时留在画面，等选项可读再拉回。",
      "adapt": "标出目标和反馈的矩形、真实点击与读完帧，用同一画面层取景。人物和字幕留在外面。",
      "sound": "示范静音。实录优先保留原声和已有点击声。",
      "limit": "没有可靠落点或结果区域时保留全景。不要把已合成的整幅口播底片一起放大。",
      "evidence": "用本项目屏幕操作模块绘制的五秒示范。",
      "links": [
        {
          "label": "参考工程 · 守拙",
          "url": "https://github.com/Shouzhuo03/Shouzhuo-Video-Projects/tree/8ac27265e81f66957fcfd596894dec312110e709"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R22",
      "title": "相对时间轴 · 多六个字，动作顺延一秒",
      "category": "节奏",
      "source": "屏幕操作",
      "date": "2026-12-31",
      "tags": "屏幕操作 相对时间轴 事件 联动 改字 打字 输入 文字 录屏 延时 帧 时间 对比 字幕",
      "use": "演示文字改长，后续的移镜和按下也要跟着调整。",
      "motion": "两条时间轴从同一起点输入。长文案多六个字，每字五帧，推近和点击都顺延三十帧。",
      "adapt": "可编辑示意中用输入结束帧安排移动，再用移动峰值带动推近。点击跟着到达帧走，锁住下一句的开头。",
      "sound": "示范静音。实录优先保留原声和已有点击声。",
      "limit": "每秒三十帧是本段的示意帧率。真实录屏保留实际操作时刻，来不及就精简示意。",
      "evidence": "用本项目屏幕操作模块绘制的五秒示范。",
      "links": [
        {
          "label": "参考工程 · 守拙",
          "url": "https://github.com/Shouzhuo03/Shouzhuo-Video-Projects/tree/8ac27265e81f66957fcfd596894dec312110e709"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R12",
      "title": "人物身后的字随手势拉开",
      "category": "口播",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 动态人物蒙版 蒙版 遮挡 手势 身后大字 文字 拉开 后景 口播 头后",
      "use": "双手分开时，两个词跟着拉开距离。",
      "motion": "前后两字先从人像背后露出，手势打开时向两侧分开，结尾收走。",
      "adapt": "标出起音和手势最大处。让手指和发梢遮住边上的笔画，停稳时能读全词。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "不要用人脸框冒充人物蒙版。无可靠分割时改用两侧留白。",
      "evidence": "独立绘制的动作示意。",
      "links": [],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R13",
      "title": "飞散的单据切到机械翻牌",
      "category": "数据",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 口播 单据 票据 数据 数字 翻牌器 机械翻牌 转场 计数器",
      "use": "第一句和第二句都有数字，需要让观众分清数量与单位。",
      "motion": "纸片越过镜头，切到机械翻牌，读数落定后留住单位。",
      "adapt": "只换成已核实的数字，沿用上一镜纸片的运动方向。最后一位翻完再留出读数时间。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "128 份为示例。翻动中的数字不代表实际统计过程。",
      "evidence": "独立绘制的动作示意。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R14",
      "title": "传送带上的单据直接通过",
      "category": "产品",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 3D 三维 模型 B-roll 口播 运镜 传送带 机械滚轴 自动化 流程 直通",
      "use": "观众需要看懂一件东西从哪里来、到哪里去。",
      "motion": "工作室与仓库由滚轴连接，纸单跟着传送带通过。",
      "adapt": "用实物、实拍或三维模型建立起点和终点，跟拍同一张单据。后面要谈复核时保留这个机位。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "桌面模型是流程示意。展示真实操作时请换成可用的实拍或脱敏录屏。",
      "evidence": "独立绘制的动作示意。三维版见 examples/desk-3d。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R15",
      "title": "同一张单据停在复核闸前",
      "category": "对比",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 3D 三维 模型 B-roll 机械 传送带 闸杆 对比 人工复核 确认 拦截",
      "use": "讲清多加一道确认到底改变了哪一步。",
      "motion": "沿用直通镜头，闸杆落下，第一张单停在闸前，后面的纸张依次停下。",
      "adapt": "与 R14 共用机位、物件和行进方向。杆先落，单再停，确认前保持等待。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "不要把待核的单据画成已通过，也不要让票据穿过落下的杆。",
      "evidence": "独立绘制的动作示意。三维版见 examples/desk-3d。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R16",
      "title": "拨杆换档，桌面由亮转暗",
      "category": "转场",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 3D 三维 拨杆 转折 日转夜 变光 切换 风险 转场 光效",
      "use": "同一场景里的情绪或条件发生变化。",
      "motion": "拨杆换档，桌面从亮转暗，局部提示灯带出转折。",
      "adapt": "让拨杆先动作，转折词到来时再改变照明。保持文字与台面有足够对比。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "灯光只表达语气。不要借红灯伪造故障或真实警告。",
      "evidence": "独立绘制的动作示意。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R17",
      "title": "手掌从前景托起一个字",
      "category": "口播",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 人物蒙版 遮挡 动态 手势 掌心 身后大字 文字 托字 口播 手指",
      "use": "一个重音正好落在抬手、转腕、指向的动作上。",
      "motion": "单字从身后滑向掌心，手指短暂遮住笔画，手落下后露出全字。",
      "adapt": "先找手掌停顿的位置，反向蒙版只裁字。抬手时字跟随掌心，落手后再给读字时间。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "手指有残影时先核帧率和时间基。没有合适手势就让字靠边。",
      "evidence": "独立绘制的动作示意。",
      "links": [],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R18",
      "title": "三张散页从滚轴变成表格",
      "category": "产品",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 3D 三维 B-roll 文件 散页 表格 办公 进纸 整理 滚轴 运镜",
      "use": "用进纸和出纸说明输入、处理和输出的关系。",
      "motion": "散页进入滚轴，镜头转到出口，整理后的表格露出来。",
      "adapt": "把资料、处理动作与结果对到各自的口播，输入和输出共享同一台机器。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "示意表格不能当成真实结果。需要证明数据时另给原始依据。",
      "evidence": "独立绘制的动作示意。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R19",
      "title": "三枚按键依次落下，拉远看确认键",
      "category": "收尾",
      "source": "人物与机械桌面",
      "date": "2026-12-29",
      "tags": "机械桌面 3D 三维 机械 按键 重音 逐项 列表 拍板 人工确认 结尾 收尾 运镜",
      "use": "说完几个例子后，还有一个共同的决定。",
      "motion": "三枚键跟随重音依次下压亮灯，镜头拉远，让最后的确认键进入画面。",
      "adapt": "把每个动作换成短动词。分别校准起音、按下与回弹，最后把决定交回给人。",
      "sound": "示意静音。剪辑时跟随原声重音，保留口播。",
      "limit": "动作键只表示列举，不代表已经执行。不要显示虚构的发送或付款回执。",
      "evidence": "独立绘制的动作示意。",
      "links": [
        {
          "label": "桌面镜头参考 · 老坛 Lab（联网）",
          "url": "https://www.douyin.com/video/7724537817002528009"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R04",
      "title": "一条留言拉开，露出同类问题",
      "category": "开场",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 留言 提问 评论 口播 纸条 同类 卡点 俯拍 开头",
      "use": "观众真的反复问过同一个问题，先让人读完其中一句。",
      "motion": "00:00 手把一条纸条贴上桌，00:00.50 留言占满画面。00:00.87 起多张交错，00:01.87 划出重复词，00:02.37 看到一桌问题。00:03.37 切到人，纸条一起退出。",
      "adapt": "先留一句能读完的问题。说到“也有人问”才拉远补两三条，回答时清空。示范里的问题为改写，不能充当留言凭证。",
      "sound": "原声继续，第一条出现时可留一声纸响。",
      "limit": "只有一条就用一条。匿名化头像、昵称和身份线索，重复留言不能冒充多人。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV1A2bi6UEev?t=0"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R05",
      "title": "背景压暗，只放大出错的那一处",
      "category": "强调",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 开头 口播 录屏 遮罩 亮窗 放大 局部 细节 故障 对比 车 回弹",
      "use": "明明说了哪里不对，观众在手机上还是看不见。",
      "motion": "00:03.37 人指向嘴，00:04.50 画面已收近。约 00:04.64–06.51 周围压暗，嘴部留一条更亮、更大的横窗，00:06.64 回到正常人物。口型和声音的实际延迟没测。",
      "adapt": "先给完整画面，再把同一时间的细节复制到窗口里。示范取车的前轮，给观众看车身压下去又回弹。看到一次完整动作就退窗。",
      "sound": "讲到具体对象才开窗，留原声，不给每次放大都加音效。",
      "limit": "关注点必须在窗内。若原图已很清楚，或需要比较两处，保留全景。窗口不可改变原始证据的时序。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV1A2bi6UEev?t=4"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R06",
      "title": "桌面不动，把省掉的步骤逐个拿走",
      "category": "录屏",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 固定机位 减法 消失 跳切 流程 自动化 省步骤 键盘 俯拍 口播",
      "use": "说工具省了几步，让观众一眼看出还要自己做什么。",
      "motion": "00:28.13 俯拍键盘和双手，桌面四周有光盘、遥控器等。00:28.50–30.13 物件分批减少，手仍在打字。00:30.50 换到抽屉。无法从成片确认抠像还是分次实拍。",
      "adapt": "固定笔记本和光线。依次拿掉确实已省去的流程卡，留下“核对原文”。实拍时每次只挪一件，固定曝光，保留干净底板。",
      "sound": "用同段打字底声跨切，最后一件消失就停。",
      "limit": "先走通流程再演。没省的环节不能拿走，别把人工核验说成全自动。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV1ymux6BEFU?t=27"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R07",
      "title": "一张工作台退开，同题结果并排",
      "category": "对比",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 同题 多格 任务 网格 验收 对比 数据",
      "use": "先看单个结果，只有并排时才知道好在哪里、缺了什么。",
      "motion": "00:02.36 先看一双手。00:08.00 边缘出现新桌子，00:10.76 形成九格，00:11.64 换成画。00:15.24 换六台设备，约 00:20.76 从文字切到模糊画面，00:23.12 可看清多份结果。",
      "adapt": "先把第一张结果展示清楚，再拉远到三次核对的结果。分母和条件保持一致，示意数据不可当成实测。",
      "sound": "每列说到再出现，留出读数字的时间。",
      "limit": "没有同一任务和口径就不要排成性能对比。竖屏两列看不清时分两拍。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV1QMSjBREzr?t=7"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R08",
      "title": "上下两行先到，中间补上问题",
      "category": "文字",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 留白 反问 开场 口播 创业 观点 字幕 停顿 提问 商业",
      "use": "把听起来顺理成章的两件事变成一个待回答的问题。",
      "motion": "00:01.00 上行已有公司，00:02.00 下行是团队，00:03.24 中间仍空，00:03.64 才补关系问句，整组轻微放大。00:05.88 字变淡，00:06.52 只剩暗场和小字幕。约 00:13 人后答字另见 R01。",
      "adapt": "示范先出“做出原型”和“拿到订单？”，再在中间补“就等于”。回真人时先给一个判断依据，别再铺一次背景。",
      "sound": "关系词跟着语意落下，不给每个字配撞击声。",
      "limit": "只适合观众能一眼读懂的两个短语。已有具体操作可直接证明时先展示操作。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV17u411E7UK?t=0"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R09",
      "title": "数字顺着实物轮廓出现",
      "category": "纪实",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 Vlog 城市 走拍 跟踪 数字 弧形字 贴物 物价 碗沿 骰子 实拍",
      "use": "同一画面里有两个人和一件东西，让人知道数字说的是谁。",
      "motion": "00:09.88 鹅颈上还没有数字，00:10.11 大而虚的数字进画，00:10.24 已沿颈部排好。00:12.61 仍可读，00:13.25 变淡，00:13.51 基本退净。数额来自片中对话，非市价核验。",
      "adapt": "让说明数字沿碗的弧线逐字出现，跟随同一组位移、角度和缩放。留出阅读时间，避免遮住实物细节。",
      "sound": "保持同期声，落定时可借一次真实碰撞。",
      "limit": "物件太小、快速遮挡或数字无法证实时，改用口头说明。画面测的是相对位置，原工程跟踪方式未知。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.bilibili.com/video/BV1st7G6WEYR?t=9"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R10",
      "title": "切了镜头，小标题仍留在原位",
      "category": "口播",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 章节 纪实 静止 跨切 标题 现场 复盘 Vlog 数据",
      "use": "多个现场镜头都在讲一件事，观众只需要认一次章节名。",
      "motion": "00:30.50 先见数据屏。00:31.65 标题开始出现，00:32.13 有短标签和主标题，00:33.27 换到会议室仍保留，00:34.73 已进入电脑画面。与 S06 的大标题缩角不同。",
      "adapt": "选几个镜头都留空的角落。示范把键盘、模拟折线与笔记连在一起，小标题只入场一次。",
      "sound": "保留连续讲述，让画面切换。",
      "limit": "挡住数字或字幕就换位置或放弃。跨镜头不重复弹出标题，演示数据不可当成实绩。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.douyin.com/video/7519420524439620876"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R11",
      "title": "旧记录转正，停在要核对的一行",
      "category": "证据",
      "source": "影视飓风 · 镜头练习",
      "date": "2026-12-27",
      "tags": "影视飓风 简约包装 历史 录屏 时间 回看 版本 档案 屏幕 透视 转场 复盘 迭代",
      "use": "从“当时是什么样”切进旧证据，明确何时停下来给观众读。",
      "motion": "00:34.73 黑底电脑接近侧面，00:35.74–37.50 屏幕逐渐朝向观众。00:37.50 和 00:38.24 页面内容带纵向模糊，约 00:39.74–41.24 旧投稿接近铺满画面，字幕给出时间。",
      "adapt": "先在斜屏里交代资料出处，转正后才停在一行。示范用虚构测试记录再加一层浅绿标记，原片没有这个绿色标记。",
      "sound": "页面停好再读关键数字，翻页时不抢说结论。",
      "limit": "禁止用假界面顶替本人证据。真实数据保留年月和口径，小字转正仍读不清就直接放大。",
      "evidence": "画面与片内字幕参考。播放的是独立绘制的无声示意。",
      "links": [
        {
          "label": "原作（联网）",
          "url": "https://www.douyin.com/video/7519420524439620876"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R01",
      "title": "先推近再拉回，让大字从人后露出",
      "category": "运镜",
      "source": "口播镜头练习",
      "date": "2026-12-18",
      "tags": "真人 口播 运镜 人物蒙版 遮挡 抠像 景别 大字 推近 拉远 缩小 文字 差距",
      "use": "用讲述人的动作把观众的注意力带到一个关键词上。",
      "motion": "先推近人物，再慢慢拉回。关键词从肩后露出，随重读向两侧展开。",
      "adapt": "底片和前景蒙版同步缩放，大字放在两层之间，字幕单独固定。先露出完整字形，再让手势短暂遮住字边。",
      "sound": "保留口播原声，用重读和停顿带动镜头。",
      "limit": "以脸、发梢、手指实际遮挡为准。亮墙换深色字。若蒙版闪边，就改为左右留白排字。不能通过缩小整张底片露出空边。",
      "evidence": "独立绘制的示意动画，画面和数字仅用于解释动作。",
      "links": [],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R02",
      "title": "提问看人，给出证据时人退到角落",
      "category": "运镜",
      "source": "口播镜头练习",
      "date": "2026-12-18",
      "tags": "口播 运镜 人物缩小 抠像 退到角落 数据 反问 回推 蒙版 画中画 让位",
      "use": "从讲述人切换到数据或操作，让人仍然在场，同时给演示留足阅读空间。",
      "motion": "提问时让人留在画面中央。数据出现后，人物缩到侧边，解释结束时再回到原景别。",
      "adapt": "先铺证据画面，再把讲述人平滑移到空白一侧。跟随口播揭示两组数据，讲到结论时回到讲述人。",
      "sound": "保留口播原声，用重读和停顿带动镜头。",
      "limit": "人物单独缩放时用干净的替代背景，避免留下第二个自己。人像底边接画幅，避开主字幕。画面是示例就标明，不能包装成客户实测。",
      "evidence": "独立绘制的示意动画，画面和数字仅用于解释动作。",
      "links": [],
      "recipe": "",
      "clip": false
    },
    {
      "id": "R03",
      "title": "话说到哪一边，哪边才出现",
      "category": "对比",
      "source": "口播镜头练习",
      "date": "2026-12-18",
      "tags": "口播 文字 人物左右 两侧 分拍 对比 判断 结论 代价 节奏",
      "use": "让观众先理解第一件事，再看两件事是什么关系。",
      "motion": "先展示第一个选项，等讲到第二个选项再揭晓另一边，最后并排停留。",
      "adapt": "把两个短词排在人脸两侧，各自对齐起音。若人物偏向一侧就改成上下排列，避免压住手势。",
      "sound": "保留口播原声，用重读和停顿带动镜头。",
      "limit": "原片有确定结论才显示大于号。问客户取舍时不加大小符号、对错或打分。留住底部主字幕。",
      "evidence": "独立绘制的示意动画，画面和数字仅用于解释动作。",
      "links": [],
      "recipe": "",
      "clip": false
    },
    {
      "id": "S01",
      "title": "光标先到，镜头再跟",
      "category": "录屏",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "鼠标 跟随 点击 教程 小程序 界面 特写 放大",
      "use": "让观众在密集的操作界面里找到下一步要点的按钮。",
      "motion": "示例每站 44 帧。指针先走 16 帧，镜头晚 2 帧出发、走 20 帧，第 22 帧按下。微小的先后差给视线指路。",
      "adapt": "先留一眼全页。按真实录屏标记目标中心，画面推近时光标保持等大。点击后停到状态变化，下一句再走。",
      "sound": "有原始点击声就保留。需要补声时，把短促的按键声对齐按下瞬间。",
      "limit": "已有明显指针时别叠第二个。界面没回应就如实保留，不能补画成功。",
      "evidence": "配方与源码",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/camera/cursor-flyover.md"
        },
        {
          "label": "示例源码",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/camera/cursor-flyover/CursorFlyover.tsx#L13-L23"
        }
      ],
      "recipe": "cursor-flyover",
      "clip": false
    },
    {
      "id": "S02",
      "title": "口播每说一点，清单才长一行",
      "category": "口播",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "清单 教程 分步 条目 流程 方法 三点 步骤 毛玻璃",
      "use": "把一长串步骤拆开，让观众跟得上正在讲的这一项。",
      "motion": "原例每行用 24 帧完成回弹、缩放和去模糊。下一行只隔 10 帧就开始，动作有重叠。",
      "adapt": "第一项和清单底板一起出现。后续行跟各自的口播起音，底板随内容长高。上一行留着方便回看。",
      "sound": "只给第一项或最终落点一个轻音。后面的节拍交给人声。",
      "limit": "别让整张空卡等人说话。已有同一句主字幕时，卡上只留短词。",
      "evidence": "配方与源码",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/ui-entrance/list-reveal.md"
        },
        {
          "label": "示例源码",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/ui-entrance/list-reveal/ListReveal.tsx#L45-L49"
        }
      ],
      "recipe": "list-reveal",
      "clip": false
    },
    {
      "id": "S03",
      "title": "长截图滚到证据处停住",
      "category": "证据",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "账单 数据 截图 后台 评论 证据 消息 列表 急停 脱敏",
      "use": "从长记录里指出一条关键消息，同时让人看见它的上下文。",
      "motion": "取 changelog-scroll-brake。第 14–64 帧减速到目标行，第 68–82 帧轻提到 1.03 倍，84 帧后约留 66 帧阅读。",
      "adapt": "在脱敏长图上标记目标行和日期。按讲到这句话的时刻反推滚动起点，停稳时清除模糊，读完才退。",
      "sound": "保留停顿。需要提示时只在停稳那一帧加一下轻扣。",
      "limit": "只露一张短截图就直接给静帧。不要裁掉指标范围、说话人关系或否定词。",
      "evidence": "配方与源码",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/scroll-brake-moves.md"
        },
        {
          "label": "示例源码",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/data/scroll-brake-moves/ChangelogScrollBrake.tsx#L16-L24"
        }
      ],
      "recipe": "scroll-brake-moves",
      "clip": false
    },
    {
      "id": "S04",
      "title": "同一画面拉开前后差别",
      "category": "对比",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "对照 前后 AI修图 原图 成品 对比 滑杆 比较 修复",
      "use": "让人亲眼看清工具到底改了画面里的哪一处。",
      "motion": "示例先用 12 帧把分界线推至 76%，再用 12 帧回到 70%，停 18 帧，最后用 48 帧慢扫到 40%。",
      "adapt": "先将原图和结果按固定参照物对齐。用同一个进度控制裁切边界和拉杆，把慢扫留给最明显的差异。",
      "sound": "快速横扫可给一次轻擦，慢扫时只保留讲解。",
      "limit": "机位、比例或内容对不上时改用明确标注的并列画面。缺一版就不用。",
      "evidence": "配方与源码",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/data/before-after-slider-scrub.md"
        },
        {
          "label": "示例源码",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/data/before-after-slider-scrub/BeforeAfterSliderScrub.tsx#L16-L24"
        }
      ],
      "recipe": "before-after-slider-scrub",
      "clip": false
    },
    {
      "id": "S05",
      "title": "用路过的前景藏住切点",
      "category": "纪实",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "课程 课堂 现场 纪实 遮挡 转场 过肩 门框 换景",
      "use": "把进教室的跟拍接到学员实操，保留走进去的方向感。",
      "motion": "取 invisible-cut。示例前景在第 32–46 帧横穿画幅，遮满画面的第 39 帧切到下个镜头。",
      "adapt": "找真实的肩背或门框。逐帧看遮满的一刻，让下一镜沿同方向露出，检查边缘、速度和场景关系。",
      "sound": "用连续环境声接住切点。换了地点就保留声音变化，避免误导。",
      "limit": "两边没有合适的遮挡时直接切。跨时间、跨人物的发言要把归属说清。",
      "evidence": "配方与源码",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/transition/transition-hidden-cut.md"
        },
        {
          "label": "示例源码",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/demos/transition/transition-hidden-cut/InvisibleCut.tsx#L32-L37"
        }
      ],
      "recipe": "transition-hidden-cut",
      "clip": false
    },
    {
      "id": "S06",
      "title": "章节标题缩成角标",
      "category": "口播",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "标题 角标 章节 教程 分节 过渡",
      "use": "一段教程要从讲概念切到实操，观众需要知道现在演示第几步。",
      "motion": "原卡示例让大字站稳约 20 帧，再用一次 26 帧的补间同步缩小和移位。移到第 12 帧时，下面的正文已开始出现。",
      "adapt": "标题只写本节动作。用同一元素缩到安全区的小标签，录屏提前接入，等关键操作开始再撤标签。",
      "sound": "适合留白。落位和下一句起音重合时，优先让人听清动词。",
      "limit": "真实界面上方有导航或人物时换位置。只讲一个动作的短片通常用不上。",
      "evidence": "配方说明",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/title-demote-to-label.md"
        }
      ],
      "recipe": "title-demote-to-label",
      "clip": false
    },
    {
      "id": "S07",
      "title": "说话时起伏，停顿时收成点",
      "category": "声音",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "语音 录音 波形 声纹 麦克风 语音输入 转写",
      "use": "让人分辨语音输入中的说话、等待和提交。",
      "motion": "原卡用 64 根竖条和预设的说停节奏模拟波形，历史采样向左滚，提交时用 12 帧收拢。",
      "adapt": "实拍演示优先用原屏。做讲解示意时从实际声音提取短时能量，停顿降到点线，提交时再收束。",
      "sound": "跟人声走。背景音乐不驱动波形，已有发送声就留原声。",
      "limit": "示例的合成波形无法证明产品正在监听。示意图需标明，录音与文字先脱敏。",
      "evidence": "配方说明",
      "links": [
        {
          "label": "原配方",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/interaction/voice-waveform-live.md"
        }
      ],
      "recipe": "voice-waveform-live",
      "clip": false
    },
    {
      "id": "S08",
      "title": "让声音最响的那一下对齐动作",
      "category": "声音",
      "source": "Shotcraft",
      "date": "2026-12-13",
      "tags": "钉帧 点击声 剪辑 拟音 音效 音画同步 卡点",
      "use": "解决按钮已经按下、声音却像慢半拍的问题。",
      "motion": "音效文件开头可能有留白。先在波形上找出动作对应的声音峰值，再检查导出后是否另有偏移。",
      "adapt": "若按钮在 4.00 秒按下，音效开始后 0.08 秒才到咔哒声的峰值，可先把音效放在 3.92 秒。导出复听确认，其他轨道不动。",
      "sound": "一处动作只留一个清楚的重音。鼓点已够明确时，先试去掉重复撞击。",
      "limit": "例子假设导出无额外延迟。多次敲击要逐次听，下载音效前单独核对素材许可。",
      "evidence": "声音设计文档",
      "links": [
        {
          "label": "声音设计",
          "url": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/sound-design.md"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "H01",
      "title": "点击之后，等到回执再切",
      "category": "录屏",
      "source": "HeyGen",
      "date": "2026-12-13",
      "tags": "产品 发布片 点击 完成 提交 回执 复制 链接 录屏 成功",
      "use": "让用户看到一次操作确实完成，尤其适合分享、导出、生成文件。",
      "motion": "Figma 片 35.95–41.15 秒走完选中、分享和复制。三个点击声设在 37.30、38.75、39.75 秒，约 40.05 秒出现完成提示。",
      "adapt": "先标出真实回执出现的帧，再往前找最短必要操作。竖屏把按钮和反馈区都保住，回执留到文字能读完再切。",
      "sound": "原例光标按下用 0.10 秒，弹回用 0.18 秒。声音跟按下走，别等弹回才响。",
      "limit": "没有回执时改给真实文件或下一步页面。有等待剪除就避免暗示实际耗时。",
      "evidence": "时间轴与源码",
      "links": [
        {
          "label": "原片",
          "url": "https://hyperframes.dev/viewer/58fdce81-6ef0-4860-899d-d6b3da692a54"
        },
        {
          "label": "操作源码",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/figma-launch/compositions/act6.html#L158-L198"
        },
        {
          "label": "声音时间轴",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/figma-launch/index.html#L62-L82"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "H02",
      "title": "从操作窗口直接推入成品",
      "category": "产品",
      "source": "HeyGen",
      "date": "2026-12-13",
      "tags": "开场 发布片 输入 生成 AI 展示 结果 转场 推近 演示",
      "use": "在“我输入了这句话”和“出来是这样”之间省掉无效等待。",
      "motion": "Figma 片 52.60–52.95 秒把工作窗推至 1.22 倍。52.95 秒切到已在播放的结果，约半秒内从 0.75 倍继续放到正常大小。",
      "adapt": "两镜先对齐一个共同焦点，如预览窗里的主角。上一镜加速推近，切点不叠化，下一镜沿同一方向缓停。就地展示成果。",
      "sound": "把转折留给成品第一声或讲解停顿。已有明确声音就省掉额外转场音。",
      "limit": "结果必须来自这次操作。没有共用焦点时直接切全屏，避免二次缩放造成跳动。",
      "evidence": "时间轴与源码",
      "links": [
        {
          "label": "原片",
          "url": "https://hyperframes.dev/viewer/58fdce81-6ef0-4860-899d-d6b3da692a54"
        },
        {
          "label": "推镜源码",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/figma-launch/compositions/act9.html#L172-L181"
        },
        {
          "label": "切换时间轴",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/figma-launch/index.html#L93-L110"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "H03",
      "title": "调一个参数，同时看到结果",
      "category": "产品",
      "source": "HeyGen",
      "date": "2026-12-13",
      "tags": "演示 调色 设置 控件 因果 联动 UI 分区 双窗",
      "use": "让人弄明白某个开关、参数或选色器具体改变了哪里。",
      "motion": "Inspector 片 5.90 秒框选，6.52 秒面板出现，选区和文字一起让位。7.45 秒选色，7.78–8.24 秒控件与预览连续同步变色。",
      "adapt": "同一段实录做两处裁切，上方放结果、下方放操作，两区共享时间轴。先给一次全图交代位置，再看局部联动。",
      "sound": "给选中动作一声短触感即可。结果连续变化时无需重复提示。",
      "limit": "保留真实响应延迟。两区都太小时，先给操作特写，再给对应的结果特写。",
      "evidence": "时间轴与源码",
      "links": [
        {
          "label": "原片",
          "url": "https://hyperframes.dev/viewer/87889a4c-cc67-4e4a-b576-b57dd892fee3"
        },
        {
          "label": "联动源码",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/inspector-launch/index.html#L2836-L2862"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "H04",
      "title": "同一段回放，只改变声音",
      "category": "声音",
      "source": "HeyGen",
      "date": "2026-12-13",
      "tags": "对比 音效 配乐 BGM 混音 产品 试听 A/B",
      "use": "让观众听出加了哪一层声音，适合展示剪辑前后或配音工具。",
      "motion": "SFX 片开头 0–4.9 秒先给按键动作，在 16.05、24.09 秒安排同段回放，分次引出音效和音乐。",
      "adapt": "截一小段自己的操作，锁定同一帧范围、画面和人声音量。第一轮原声，第二轮加拟音，确有必要再放加音乐版。",
      "sound": "轮次之间留一点安静，不用更大的总音量冒充效果提升。口播主轨始终不动。",
      "limit": "源码里的混音不能当作可拆取的授权分轨。相同片段必须采用同一处理基线。",
      "evidence": "时间轴与源码",
      "links": [
        {
          "label": "原片",
          "url": "https://hyperframes.dev/viewer/1adcf040-9df5-46b9-ab56-8e33795b5f84"
        },
        {
          "label": "回放安排",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/sfx-music-launch/index.html#L52-L97"
        },
        {
          "label": "声音安排",
          "url": "https://github.com/heygen-com/hyperframes-launches/blob/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/sfx-music-launch/index.html#L164-L183"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "V01",
      "title": "聚光灯扫到关键词就停",
      "category": "强调",
      "source": "Vibe Motion",
      "date": "2026-12-13",
      "tags": "扫光 高亮 灯光 聚光灯 关键词 大字 标题 数字",
      "use": "只强调一句话里最值得记住的那个词，或结果页上的一个数。",
      "motion": "示例把文字分成暗底和亮字两层。灯形 SVG 蒙版扫过时才露出上层辉光，默认左右约 26°，往返约 2 秒。",
      "adapt": "在额外的结果字卡上只扫一次，跟重读字落点对齐。底字全程可读，停住后留出辨认时间。",
      "sound": "默认让重读承担强调。需要声音时，试一次很短的轻擦。",
      "limit": "保留主字幕的对比度，真实截图的正文保持清晰，避免同时强调多个位置。",
      "evidence": "模板与参数",
      "links": [
        {
          "label": "动图示例",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/light-spotlight-render/assets/demo.gif"
        },
        {
          "label": "遮罩源码",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/light-spotlight-render/assets/light_spotlight_template.html#L52-L120"
        },
        {
          "label": "默认参数",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/light-spotlight-render/scripts/render_light_spotlight.py#L12-L21"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "V02",
      "title": "数据按时间顺序长出来",
      "category": "证据",
      "source": "Vibe Motion",
      "date": "2026-12-13",
      "tags": "K线 K 线 柱状图 增长 趋势 数据 播放量 复盘 折线图",
      "use": "解释一段时间内的变化，把观众注意力留给转折处。",
      "motion": "蜡烛图示例把入场时间分给各个数据点，单项约 22 帧完成从低位长出和淡入。相邻项可以交叠。",
      "adapt": "用核过的数据和相同单位。播放量或粉丝数用折线或柱形图，借逐点出现的节奏，讲到转折时停住并显示日期与数值。",
      "sound": "不要每个点都响。转折处有口播重音就留白。",
      "limit": "只有实际开、高、低、收四价齐全才画 K 线。缺失值不补零，不用示例数字冒充实绩。",
      "evidence": "配方说明",
      "links": [
        {
          "label": "动图示例",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/remotion-candlestick/sp500-kline-demo.gif"
        },
        {
          "label": "原说明",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/remotion-candlestick/SKILL.md#L135-L162"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "V03",
      "title": "从一个城市飞到下一个现场",
      "category": "纪实",
      "source": "Vibe Motion",
      "date": "2026-12-13",
      "tags": "3D 地球 三维 地图 城市 航线 出差 路线 地点 课程",
      "use": "在两地实拍之间交代空间关系，观众先认清地点再进入现场。",
      "motion": "原方案用 Three.js 按指定帧生成地球与弧线，再合成视频。演示 GIF 宽 448 像素，只适合看构图。",
      "adapt": "先给起点，弧线延伸时带动视角，终点落稳后接当地实拍。竖屏重排地名，复杂三维层可单独生成后再按口播合成。",
      "sound": "可以提前带入下一场的环境声，让地点变化听得出来。",
      "limit": "只有一个地点时用现场地标即可。规划路线要标为计划，不拿地图证明去过某地。",
      "evidence": "流程说明",
      "links": [
        {
          "label": "动图示例",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/threejs-earth-render/assets/earth.gif"
        },
        {
          "label": "渲染说明",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/threejs-earth-render/SKILL.md#L44-L59"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "V04",
      "title": "让声音带动粒子聚散",
      "category": "声音",
      "source": "Vibe Motion",
      "date": "2026-12-13",
      "tags": "音乐 节拍 声音 可视化 音频驱动 波形 三维 粒子 声沙",
      "use": "适合演示“这段声音能生成什么画面”，亮点在听觉和视觉的对应。",
      "motion": "3D Chladni 示例读取音频驱动粒子，可固定随机种子复现变化，透明层可输出 ProRes MOV。",
      "adapt": "从自己的声音找起音、峰值和停顿。只在这段展示局部粒子，让同一声响对应同一组运动，退场接回实景。",
      "sound": "预渲染若带原音，合成时静音效果层，确保人声只播一次。",
      "limit": "原预览署名 Lykno，标为 CC BY-NC 4.0。这里只学方法。单条语音指令通常用 S07 更清楚。",
      "evidence": "流程与素材说明",
      "links": [
        {
          "label": "原说明",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/3d-chladni-render/SKILL.md#L45-L103"
        },
        {
          "label": "动图示例",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/3d-chladni-render/assets/3d-chladni-cosmic.gif"
        }
      ],
      "recipe": "",
      "clip": false
    },
    {
      "id": "V05",
      "title": "产品短片每一拍只讲一个动作",
      "category": "产品",
      "source": "Vibe Motion",
      "date": "2026-12-13",
      "tags": "发布片 产品宣传片 节奏 分镜 排镜头 开场 商单 功能",
      "use": "把多功能介绍压缩成一条看得懂的操作链。",
      "motion": "原例把 15 秒划成 5–8 拍，辅助信息可比主动作晚 2–6 帧，前后动势可交接 6–12 帧。",
      "adapt": "先挑一个任务。给出真实结果片段，回到输入、执行、反馈，最后完整看一次结果。旁边的小标签等主体动作清楚后再出现。",
      "sound": "把重音放在任务完成的瞬间。已有清楚的口播停顿就沿用。",
      "limit": "拍数只供无旁白短片估节奏。解释、读屏和重要反馈需要更长时就给足时间。",
      "evidence": "节奏说明",
      "links": [
        {
          "label": "动图示例",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/brand-launch-video-star/assets/moonshot-product-hypercut.gif"
        },
        {
          "label": "原说明",
          "url": "https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/brand-launch-video-star/SKILL.md#L125-L166"
        }
      ],
      "recipe": "",
      "clip": false
    }
  ],
  "catalog": {
    "date": "2026-12-13",
    "source": "https://github.com/Vincentwei1021/video-shotcraft/blob/main/gallery/api/library.json",
    "blob": "16aeea65f9708c1d12835b7f3a6f206ac89555d1",
    "license": "Apache-2.0",
    "changes": "按原目录保留名称、分类、文档路径和外部链接。补充中文标题与检索词，离线动画为独立绘制的动作示意。",
    "gallery": "https://vincentwei1021.github.io/video-shotcraft/",
    "categories": {
      "opening": "开场与品牌",
      "typography": "文字与字卡",
      "ui-entrance": "界面登场与陈列",
      "camera": "运镜与空间",
      "data": "数据与指标",
      "interaction": "交互与功能演示",
      "transition": "转场",
      "rhythm": "节奏与蒙太奇",
      "effects": "光效与强调",
      "outro": "收尾"
    },
    "cards": [
      {
        "name": "assemble-then-type-flyin",
        "zh": "搭页面骨架再填字",
        "category": "effects",
        "source": "references/shots/effects/assemble-then-type-flyin.md",
        "previews": [
          [
            "assemble-then-type-flyin",
            "试看",
            "./media/assemble-then-type-flyin.mp4?v=1790980736765"
          ]
        ],
        "directions": {
          "assemble-then-type-flyin": "先搭版面，再按讲解顺序填入文字"
        }
      },
      {
        "name": "aurora-bloom-bg-flip",
        "zh": "极光翻转换底",
        "category": "effects",
        "source": "references/shots/effects/aurora-bloom-bg-flip.md",
        "previews": [
          [
            "aurora-bloom-bg-flip",
            "试看",
            "./media/aurora-bloom-bg-flip.mp4?v=1790980736766"
          ]
        ],
        "directions": {
          "aurora-bloom-bg-flip": "旋转光带，翻到背面时换背景"
        }
      },
      {
        "name": "autolayout-gap-dial",
        "zh": "拨动间距看布局变化",
        "category": "interaction",
        "source": "references/shots/interaction/autolayout-gap-dial.md",
        "previews": [
          [
            "autolayout-gap-dial",
            "试看",
            "./media/autolayout-gap-dial.mp4?v=1790980736767"
          ]
        ],
        "directions": {
          "autolayout-gap-dial": "移动间距控件，同步拉开组件"
        }
      },
      {
        "name": "avatar-bracket-carousel",
        "zh": "头像框内轮换",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/avatar-bracket-carousel.md",
        "previews": [
          [
            "avatar-bracket-carousel",
            "试看",
            "./media/avatar-bracket-carousel.mp4?v=1790980736768"
          ]
        ],
        "directions": {
          "avatar-bracket-carousel": "固定外框，头像在框内依次换位"
        }
      },
      {
        "name": "basic-3d-scene",
        "zh": "镜头穿行立体卡片",
        "category": "camera",
        "source": "references/shots/camera/basic-3d-scene.md",
        "previews": [
          [
            "basic-3d-scene",
            "试看",
            "./media/basic-3d-scene.mp4?v=1790980736769"
          ]
        ],
        "directions": {
          "basic-3d-scene": "把卡片排出前后层次，镜头从间隙穿过"
        }
      },
      {
        "name": "beat-cut-moves",
        "zh": "快门连闪三级特写",
        "category": "rhythm",
        "tags": [
          "rhythm",
          "transition"
        ],
        "source": "references/shots/rhythm/beat-cut-moves.md",
        "previews": [
          [
            "paparazzi-flash",
            "试看",
            "./media/paparazzi-flash.mp4?v=1790980736770"
          ]
        ],
        "directions": {
          "paparazzi-flash": "三次短切逐步靠近同一个细节"
        }
      },
      {
        "name": "beat-step-list-theme-cycle",
        "zh": "逐拍换词换肤",
        "category": "rhythm",
        "tags": [
          "rhythm",
          "typography"
        ],
        "source": "references/shots/rhythm/beat-step-list-theme-cycle.md",
        "previews": [
          [
            "beat-step-list-theme-cycle",
            "试看",
            "./media/beat-step-list-theme-cycle.mp4?v=1790980736771"
          ]
        ],
        "directions": {
          "beat-step-list-theme-cycle": "固定基线，每个重音换词换色"
        }
      },
      {
        "name": "before-after-slider-scrub",
        "zh": "前后对比滑杆",
        "category": "data",
        "tags": [
          "data",
          "interaction"
        ],
        "source": "references/shots/data/before-after-slider-scrub.md",
        "previews": [
          [
            "before-after-slider-scrub",
            "试看",
            "./media/before-after-slider-scrub.mp4?v=1790980736772"
          ]
        ],
        "directions": {
          "before-after-slider-scrub": "前后图对齐，同一进度控制遮罩和拉杆"
        }
      },
      {
        "name": "bezier-source-converge-merge",
        "zh": "多路曲线汇聚",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/bezier-source-converge-merge.md",
        "previews": [
          [
            "bezier-source-converge-merge",
            "试看",
            "./media/bezier-source-converge-merge.mp4?v=1790980736773"
          ]
        ],
        "directions": {
          "bezier-source-converge-merge": "让多路输入沿曲线汇到同一个结果"
        }
      },
      {
        "name": "blur-slide",
        "zh": "逐词虚化入场",
        "category": "typography",
        "source": "references/shots/typography/blur-slide.md",
        "previews": [
          [
            "blur-slide",
            "试看",
            "./media/blur-slide.mp4?v=1790980736774"
          ]
        ],
        "directions": {
          "blur-slide": "每个词从虚到实，读到最后一词时整句清晰"
        }
      },
      {
        "name": "bottom-push-stack-wipe",
        "zh": "新一页从下顶入",
        "category": "transition",
        "source": "references/shots/transition/bottom-push-stack-wipe.md",
        "previews": [
          [
            "bottom-push-stack-wipe",
            "试看",
            "./media/bottom-push-stack-wipe.mp4?v=1790980736775"
          ]
        ],
        "directions": {
          "bottom-push-stack-wipe": "新页面向上顶走旧页，保持共同边缘"
        }
      },
      {
        "name": "brace-expand",
        "zh": "花括号弹开露标题",
        "category": "typography",
        "source": "references/shots/typography/brace-expand.md",
        "previews": [
          [
            "brace-expand",
            "试看",
            "./media/brace-expand.mp4?v=1790980736776"
          ]
        ],
        "directions": {
          "brace-expand": "先展开两侧括号，再显现中间标题"
        }
      },
      {
        "name": "brand-frame-snap",
        "zh": "画框锁住录屏",
        "category": "effects",
        "tags": [
          "effects",
          "transition"
        ],
        "source": "references/shots/effects/brand-frame-snap.md",
        "previews": [
          [
            "brand-frame-snap",
            "试看",
            "./media/brand-frame-snap.mp4?v=1790980736777"
          ]
        ],
        "directions": {
          "brand-frame-snap": "让画框收紧到实际操作区域，停稳后再点击"
        }
      },
      {
        "name": "brand-ink-open",
        "zh": "墨线压印品牌字",
        "category": "opening",
        "tags": [
          "opening",
          "typography"
        ],
        "source": "references/shots/opening/brand-ink-open.md",
        "previews": [
          [
            "brand-ink-open",
            "试看",
            "./media/brand-ink-open.mp4?v=1790980736778"
          ]
        ],
        "directions": {
          "brand-ink-open": "先勾出笔画轮廓，再让印色填满字形"
        }
      },
      {
        "name": "canvas-materialize-moves",
        "zh": "列表变卡片与脑图生成",
        "category": "interaction",
        "tags": [
          "interaction",
          "ui-entrance"
        ],
        "source": "references/shots/interaction/canvas-materialize-moves.md",
        "previews": [
          [
            "panel-to-canvas",
            "行变卡片",
            "./media/panel-to-canvas.mp4?v=1790980736779"
          ],
          [
            "diagram-cascade",
            "级联脑图",
            "./media/diagram-cascade.mp4?v=1790980736780"
          ]
        ],
        "directions": {
          "panel-to-canvas": "保留每行文字的位置关系，展开成独立卡片",
          "diagram-cascade": "从根节点出发，逐层画分支再补标签"
        }
      },
      {
        "name": "card-flip-reveal",
        "zh": "功能卡翻面",
        "category": "transition",
        "tags": [
          "transition",
          "data"
        ],
        "source": "references/shots/transition/card-flip-reveal.md",
        "previews": [
          [
            "card-flip-reveal",
            "试看",
            "./media/card-flip-reveal.mp4?v=1790980736781"
          ]
        ],
        "directions": {
          "card-flip-reveal": "先展示正面，侧面对屏幕时替换背面内容"
        }
      },
      {
        "name": "card-flock-tumble",
        "zh": "侧立卡片排成台阶",
        "category": "transition",
        "source": "references/shots/transition/card-flock-tumble.md",
        "previews": [
          [
            "card-flock-tumble",
            "试看",
            "./media/card-flock-tumble.mp4?v=1790980736782"
          ]
        ],
        "directions": {
          "card-flock-tumble": "卡片依次立起并沿纵深错开"
        }
      },
      {
        "name": "card-stack",
        "zh": "模板卡弹入堆叠",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/card-stack.md",
        "previews": [
          [
            "card-stack",
            "试看",
            "./media/card-stack.mp4?v=1790980736783"
          ]
        ],
        "directions": {
          "card-stack": "每张卡从同一落点弹出，形成有偏移的堆叠"
        }
      },
      {
        "name": "carousel-3d",
        "zh": "环形旋转展台",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/carousel-3d.md",
        "previews": [
          [
            "carousel-3d",
            "试看",
            "./media/carousel-3d.mp4?v=1790980736784"
          ]
        ],
        "directions": {
          "carousel-3d": "把主体沿环形轨道排列，轮到正面时稍停"
        }
      },
      {
        "name": "chart-live-moves",
        "zh": "动态曲线与数据重排",
        "category": "data",
        "source": "references/shots/data/chart-live-moves.md",
        "previews": [
          [
            "oscilloscope-stream",
            "示波曲线",
            "./media/oscilloscope-stream.mp4?v=1790980736785"
          ],
          [
            "unit-dot-swarm-regroup",
            "点群重排",
            "./media/unit-dot-swarm-regroup.mp4?v=1790980736786"
          ],
          [
            "axis-rescale-shock",
            "坐标轴缩放",
            "./media/axis-rescale-shock.mp4?v=1790980736787"
          ]
        ],
        "directions": {
          "oscilloscope-stream": "拉出连续曲线，让标记沿时间轴跟随",
          "unit-dot-swarm-regroup": "点的身份保持不变，按新分组移到目标位置",
          "axis-rescale-shock": "固定数据点，平滑改变坐标范围并同步更新刻度"
        }
      },
      {
        "name": "chip-grid-single-select-blackout",
        "zh": "单选亮起其余退暗",
        "category": "interaction",
        "source": "references/shots/interaction/chip-grid-single-select-blackout.md",
        "previews": [
          [
            "chip-grid-single-select-blackout",
            "试看",
            "./media/chip-grid-single-select-blackout.mp4?v=1790980736788"
          ]
        ],
        "directions": {
          "chip-grid-single-select-blackout": "点亮当前项，其余选项保持可辨认"
        }
      },
      {
        "name": "circle-match-iris",
        "zh": "同心圆光圈转场",
        "category": "transition",
        "source": "references/shots/transition/circle-match-iris.md",
        "previews": [
          [
            "circle-match-iris",
            "试看",
            "./media/circle-match-iris.mp4?v=1790980736789"
          ]
        ],
        "directions": {
          "circle-match-iris": "用同心圆依次扩张，在中心遮满时换景"
        }
      },
      {
        "name": "cloner-depth-echo",
        "zh": "卡片沿纵深复制",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/cloner-depth-echo.md",
        "previews": [
          [
            "cloner-depth-echo",
            "试看",
            "./media/cloner-depth-echo.mp4?v=1790980736790"
          ]
        ],
        "directions": {
          "cloner-depth-echo": "从同一平面向后错开，近处保留主卡"
        }
      },
      {
        "name": "collab-cursor-moves",
        "zh": "多人协作光标",
        "category": "interaction",
        "source": "references/shots/interaction/collab-cursor-moves.md",
        "previews": [
          [
            "cast-ensemble",
            "试看",
            "./media/cast-ensemble.mp4?v=1790980736791"
          ]
        ],
        "directions": {
          "cast-ensemble": "不同光标各自指向目标，避免同时抢焦点"
        }
      },
      {
        "name": "countdown-arc-scatter",
        "zh": "弧形数字倒计时",
        "category": "typography",
        "source": "references/shots/typography/countdown-arc-scatter.md",
        "previews": [
          [
            "countdown-arc-scatter",
            "试看",
            "./media/countdown-arc-scatter.mp4?v=1790980736792"
          ]
        ],
        "directions": {
          "countdown-arc-scatter": "弧线按剩余时间缩短，数字整拍更新"
        }
      },
      {
        "name": "crane-rise-reveal",
        "zh": "数据特写拉升至全景",
        "category": "opening",
        "tags": [
          "opening",
          "camera",
          "data"
        ],
        "source": "references/shots/opening/crane-rise-reveal.md",
        "previews": [
          [
            "crane-rise-reveal",
            "试看",
            "./media/crane-rise-reveal.mp4?v=1790980736793"
          ]
        ],
        "directions": {
          "crane-rise-reveal": "先给局部读数，再拉远到完整图表"
        }
      },
      {
        "name": "crash-zoom-punch",
        "zh": "急推撞停或回弹",
        "category": "camera",
        "tags": [
          "camera",
          "effects"
        ],
        "source": "references/shots/camera/crash-zoom-punch.md",
        "previews": [
          [
            "crash-zoom-punch",
            "试看",
            "./media/crash-zoom-punch.mp4?v=1790980736794"
          ]
        ],
        "directions": {
          "crash-zoom-punch": "快速推向重点，轻微越过后回到目标景别"
        }
      },
      {
        "name": "cursor-flyover",
        "zh": "光标带路，镜头跟上",
        "category": "camera",
        "source": "references/shots/camera/cursor-flyover.md",
        "previews": [
          [
            "cursor-flyover",
            "试看",
            "./media/cursor-flyover.mp4?v=1790980736795"
          ]
        ],
        "directions": {
          "cursor-flyover": "先移动光标再跟镜，点击时停止运镜"
        }
      },
      {
        "name": "dataviz-landscape-open",
        "zh": "支流汇成数据地形",
        "category": "opening",
        "tags": [
          "opening",
          "data",
          "camera"
        ],
        "source": "references/shots/opening/dataviz-landscape-open.md",
        "previews": [
          [
            "dataviz-landscape-open",
            "试看",
            "./media/dataviz-landscape-open.mp4?v=1790980736796"
          ]
        ],
        "directions": {
          "dataviz-landscape-open": "让多条数据支流汇合，连续抬起成曲面"
        }
      },
      {
        "name": "deck-deal-flyin",
        "zh": "实体纸牌飞入屏幕",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/deck-deal-flyin.md",
        "previews": [
          [
            "deck-deal-flyin",
            "试看",
            "./media/deck-deal-flyin.mp4?v=1790980736797"
          ]
        ],
        "directions": {
          "deck-deal-flyin": "纸牌落向屏幕边缘，沿同一轨迹接入界面"
        }
      },
      {
        "name": "depth-layer-moves",
        "zh": "多层视差横移",
        "category": "camera",
        "source": "references/shots/camera/depth-layer-moves.md",
        "previews": [
          [
            "multiplane",
            "试看",
            "./media/multiplane.mp4?v=1790980736798"
          ]
        ],
        "directions": {
          "multiplane": "近景比远景移动得快，主体始终可辨认"
        }
      },
      {
        "name": "doc-park-left-pill-deal",
        "zh": "文档让位给讲解标签",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/doc-park-left-pill-deal.md",
        "previews": [
          [
            "doc-park-left-pill-deal",
            "试看",
            "./media/doc-park-left-pill-deal.mp4?v=1790980736799"
          ]
        ],
        "directions": {
          "doc-park-left-pill-deal": "文档整体平移，空出的区域再放讲解标签"
        }
      },
      {
        "name": "document-typewriter-reveal",
        "zh": "文档逐字生成",
        "category": "typography",
        "tags": [
          "typography",
          "ui-entrance"
        ],
        "source": "references/shots/typography/document-typewriter-reveal.md",
        "previews": [
          [
            "document-typewriter-reveal",
            "试看",
            "./media/document-typewriter-reveal.mp4?v=1790980736800"
          ]
        ],
        "directions": {
          "document-typewriter-reveal": "沿真实输入顺序出现文字，停顿时保留光标"
        }
      },
      {
        "name": "draw-svg-trace",
        "zh": "沿轮廓画线圈重点",
        "category": "ui-entrance",
        "tags": [
          "ui-entrance",
          "typography"
        ],
        "source": "references/shots/ui-entrance/draw-svg-trace.md",
        "previews": [
          [
            "draw-svg-trace",
            "试看",
            "./media/draw-svg-trace.mp4?v=1790980736801"
          ]
        ],
        "directions": {
          "draw-svg-trace": "沿目标外缘画一圈，收笔后短暂停留"
        }
      },
      {
        "name": "element-body-moves",
        "zh": "贴面阴影与卡片浮起",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/element-body-moves.md",
        "previews": [
          [
            "contact-shadow-lift",
            "试看",
            "./media/contact-shadow-lift.mp4?v=1790980736802"
          ]
        ],
        "directions": {
          "contact-shadow-lift": "卡片上浮时阴影同步变软并与卡底分离"
        }
      },
      {
        "name": "flying-words",
        "zh": "关键词迎面飞过",
        "category": "typography",
        "source": "references/shots/typography/flying-words.md",
        "previews": [
          [
            "flying-words",
            "试看",
            "./media/flying-words.mp4?v=1790980736803"
          ]
        ],
        "directions": {
          "flying-words": "让关键词沿视线放大穿过，露出下一层信息"
        }
      },
      {
        "name": "fracture",
        "zh": "碎片拼回海报",
        "category": "opening",
        "source": "references/shots/opening/fracture.md",
        "previews": [
          [
            "fracture",
            "试看",
            "./media/fracture.mp4?v=1790980736804"
          ]
        ],
        "directions": {
          "fracture": "把碎片沿各自的返程轨迹拼回完整构图"
        }
      },
      {
        "name": "fui-hud-moves",
        "zh": "取景框锁定目标",
        "category": "effects",
        "tags": [
          "effects",
          "ui-entrance"
        ],
        "source": "references/shots/effects/fui-hud-moves.md",
        "previews": [
          [
            "reticle-lock-on",
            "试看",
            "./media/reticle-lock-on.mp4?v=1790980736805"
          ]
        ],
        "directions": {
          "reticle-lock-on": "取景框移动并缩小，定位后显示目标信息"
        }
      },
      {
        "name": "gauge-readout-moves",
        "zh": "仪表指针与机械读数",
        "category": "data",
        "source": "references/shots/data/gauge-readout-moves.md",
        "previews": [
          [
            "needle-sweep-selftest",
            "指针自检",
            "./media/needle-sweep-selftest.mp4?v=1790980736806"
          ],
          [
            "tape-scroll-fixed-pointer",
            "刻度带滑动",
            "./media/tape-scroll-fixed-pointer.mp4?v=1790980736807"
          ]
        ],
        "directions": {
          "needle-sweep-selftest": "先做指针回扫，再落到有依据的读数",
          "tape-scroll-fixed-pointer": "中心指示线固定，让刻度带减速到目标值"
        }
      },
      {
        "name": "glass-pill-dictation-typing",
        "zh": "玻璃语音条逐字听写",
        "category": "interaction",
        "source": "references/shots/interaction/glass-pill-dictation-typing.md",
        "previews": [
          [
            "glass-pill-dictation-typing",
            "试看",
            "./media/glass-pill-dictation-typing.mp4?v=1790980736808"
          ]
        ],
        "directions": {
          "glass-pill-dictation-typing": "开启听写时亮起语音条，随实际发音逐字出现"
        }
      },
      {
        "name": "glitch-cycle",
        "zh": "状态文字故障轮换",
        "category": "typography",
        "source": "references/shots/typography/glitch-cycle.md",
        "previews": [
          [
            "glitch-cycle",
            "试看",
            "./media/glitch-cycle.mp4?v=1790980736809"
          ]
        ],
        "directions": {
          "glitch-cycle": "状态切换时短暂错位，正文立刻回到清晰"
        }
      },
      {
        "name": "glow-flyline-moves",
        "zh": "光点与弧形飞线",
        "category": "effects",
        "tags": [
          "effects",
          "data"
        ],
        "source": "references/shots/effects/glow-flyline-moves.md",
        "previews": [
          [
            "glow-orb-ambient",
            "氛围光点",
            "./media/glow-orb-ambient.mp4?v=1790980736810"
          ],
          [
            "flyline-arc",
            "弧线飞过",
            "./media/flyline-arc.mp4?v=1790980736811"
          ],
          [
            "orb-flyline-relay",
            "光球飞线接力",
            "./media/orb-flyline-relay.mp4?v=1790980736812"
          ]
        ],
        "directions": {
          "glow-orb-ambient": "让背景光点缓慢漂移，主信息保持静止",
          "flyline-arc": "光点沿弧线划过，落点触发下一项",
          "orb-flyline-relay": "上一颗光球到达时接力点亮下一段轨迹"
        }
      },
      {
        "name": "gradient-transition",
        "zh": "渐变底色切换",
        "category": "transition",
        "source": "references/shots/transition/gradient-transition.md",
        "previews": [
          [
            "gradient-transition",
            "试看",
            "./media/gradient-transition.mp4?v=1790980736813"
          ]
        ],
        "directions": {
          "gradient-transition": "让背景色在两种状态之间平滑过渡"
        }
      },
      {
        "name": "gradient-word-sweep",
        "zh": "彩光扫亮关键词",
        "category": "typography",
        "tags": [
          "typography",
          "effects"
        ],
        "source": "references/shots/typography/gradient-word-sweep.md",
        "previews": [
          [
            "gradient-word-sweep",
            "试看",
            "./media/gradient-word-sweep.mp4?v=1790980736814"
          ]
        ],
        "directions": {
          "gradient-word-sweep": "扫光只经过关键词一次，落点对准重读"
        }
      },
      {
        "name": "grain-dissolve",
        "zh": "字粒消散重组",
        "category": "outro",
        "source": "references/shots/outro/grain-dissolve.md",
        "previews": [
          [
            "grain-dissolve",
            "试看",
            "./media/grain-dissolve.mp4?v=1790980736815"
          ]
        ],
        "directions": {
          "grain-dissolve": "把字形打散成粒子，沿原轮廓聚成新词"
        }
      },
      {
        "name": "graze-face-tour",
        "zh": "低角度掠过界面",
        "category": "camera",
        "tags": [
          "camera",
          "ui-entrance"
        ],
        "source": "references/shots/camera/graze-face-tour.md",
        "previews": [
          [
            "graze-face-tour",
            "试看",
            "./media/graze-face-tour.mp4?v=1790980736816"
          ]
        ],
        "directions": {
          "graze-face-tour": "低角度沿页面边缘掠过，在操作位置回正"
        }
      },
      {
        "name": "hashtag-to-pill-materialize",
        "zh": "话题词变成标签",
        "category": "interaction",
        "tags": [
          "interaction",
          "typography"
        ],
        "source": "references/shots/interaction/hashtag-to-pill-materialize.md",
        "previews": [
          [
            "hashtag-to-pill-materialize",
            "试看",
            "./media/hashtag-to-pill-materialize.mp4?v=1790980736817"
          ]
        ],
        "directions": {
          "hashtag-to-pill-materialize": "先让关键词出现，再从字边长出标签底色"
        }
      },
      {
        "name": "icon-field-colorize",
        "zh": "图标点阵逐行上色",
        "category": "opening",
        "tags": [
          "opening",
          "ui-entrance",
          "outro"
        ],
        "source": "references/shots/opening/icon-field-colorize.md",
        "previews": [
          [
            "icon-field-colorize",
            "试看",
            "./media/icon-field-colorize.mp4?v=1790980736818"
          ]
        ],
        "directions": {
          "icon-field-colorize": "以行为单位点亮图标，最后突出选中项"
        }
      },
      {
        "name": "icon-performance-moves",
        "zh": "图标弹跳提醒",
        "category": "effects",
        "tags": [
          "effects",
          "interaction"
        ],
        "source": "references/shots/effects/icon-performance-moves.md",
        "previews": [
          [
            "attention-bounce",
            "试看",
            "./media/attention-bounce.mp4?v=1790980736819"
          ]
        ],
        "directions": {
          "attention-bounce": "让图标短促弹起，在原位回弹一次"
        }
      },
      {
        "name": "impact-feedback",
        "zh": "计数与冲击瞬间",
        "category": "effects",
        "source": "references/shots/effects/impact-feedback.md",
        "previews": [
          [
            "hit-counter",
            "连击计数",
            "./media/hit-counter.mp4?v=1790980736820"
          ],
          [
            "anime-impact",
            "冲击帧",
            "./media/anime-impact.mp4?v=1790980736821"
          ]
        ],
        "directions": {
          "hit-counter": "每次动作成功才递增，最后一次放大读数",
          "anime-impact": "碰撞瞬间短暂停住，再让冲击线向外散开"
        }
      },
      {
        "name": "integration-hub-map",
        "zh": "应用图标汇入中心",
        "category": "ui-entrance",
        "tags": [
          "ui-entrance",
          "effects"
        ],
        "source": "references/shots/ui-entrance/integration-hub-map.md",
        "previews": [
          [
            "integration-hub-map",
            "试看",
            "./media/integration-hub-map.mp4?v=1790980736822"
          ]
        ],
        "directions": {
          "integration-hub-map": "图标从四周向中心汇聚，落定后显示结果"
        }
      },
      {
        "name": "lead-word-zoom-assemble",
        "zh": "首词放大再拼成句",
        "category": "typography",
        "tags": [
          "typography",
          "opening"
        ],
        "source": "references/shots/typography/lead-word-zoom-assemble.md",
        "previews": [
          [
            "lead-word-zoom-assemble",
            "试看",
            "./media/lead-word-zoom-assemble.mp4?v=1790980736823"
          ]
        ],
        "directions": {
          "lead-word-zoom-assemble": "先强调首词，缩至基线后接上后半句"
        }
      },
      {
        "name": "letterspace-materialize",
        "zh": "大字距逐笔显影",
        "category": "opening",
        "tags": [
          "opening",
          "typography",
          "outro"
        ],
        "source": "references/shots/opening/letterspace-materialize.md",
        "previews": [
          [
            "letterspace-materialize",
            "试看",
            "./media/letterspace-materialize.mp4?v=1790980736824"
          ]
        ],
        "directions": {
          "letterspace-materialize": "让文字从宽字距逐渐靠拢，依次显出笔画"
        }
      },
      {
        "name": "light-play-moves",
        "zh": "聚光扫字与高光掠过",
        "category": "effects",
        "tags": [
          "effects",
          "typography"
        ],
        "source": "references/shots/effects/light-play-moves.md",
        "previews": [
          [
            "spotlight-sweep",
            "聚光扫字",
            "./media/spotlight-sweep.mp4?v=1790980736825"
          ],
          [
            "sheen-sweep",
            "高光掠过",
            "./media/sheen-sweep.mp4?v=1790980736826"
          ]
        ],
        "directions": {
          "spotlight-sweep": "保持底字可读，圆形亮区跟着讲述扫过",
          "sheen-sweep": "用窄亮带掠过目标材质，结束后恢复原色"
        }
      },
      {
        "name": "line-carry-transition",
        "zh": "线条接力换景",
        "category": "transition",
        "tags": [
          "transition",
          "camera"
        ],
        "source": "references/shots/transition/line-carry-transition.md",
        "previews": [
          [
            "line-carry-transition",
            "试看",
            "./media/line-carry-transition.mp4?v=1790980736827"
          ]
        ],
        "directions": {
          "line-carry-transition": "一根线从上一镜边缘伸出，在下一镜继续"
        }
      },
      {
        "name": "list-reveal",
        "zh": "口播清单逐项出现",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/list-reveal.md",
        "previews": [
          [
            "list-reveal",
            "试看",
            "./media/list-reveal.mp4?v=1790980736828"
          ]
        ],
        "directions": {
          "list-reveal": "跟着每个步骤的起音加一行，读完再退场"
        }
      },
      {
        "name": "list-stack-press",
        "zh": "卡片落下压动整摞",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/list-stack-press.md",
        "previews": [
          [
            "list-stack-press",
            "试看",
            "./media/list-stack-press.mp4?v=1790980736829"
          ]
        ],
        "directions": {
          "list-stack-press": "新卡落下时整摞轻沉，再一起回弹"
        }
      },
      {
        "name": "logo-shrink-wordmark-lockup",
        "zh": "图形收拢成品牌字",
        "category": "outro",
        "source": "references/shots/outro/logo-shrink-wordmark-lockup.md",
        "previews": [
          [
            "logo-shrink-wordmark-lockup",
            "试看",
            "./media/logo-shrink-wordmark-lockup.mp4?v=1790980736830"
          ]
        ],
        "directions": {
          "logo-shrink-wordmark-lockup": "几何元素向内聚拢，为中间的字标让位"
        }
      },
      {
        "name": "magician-card-flourish",
        "zh": "星芒揭示纸牌",
        "category": "opening",
        "tags": [
          "opening",
          "ui-entrance",
          "effects"
        ],
        "source": "references/shots/opening/magician-card-flourish.md",
        "previews": [
          [
            "magician-card-flourish",
            "试看",
            "./media/magician-card-flourish.mp4?v=1790980736831"
          ]
        ],
        "directions": {
          "magician-card-flourish": "星芒沿卡片边缘亮起，随后显出正面"
        }
      },
      {
        "name": "marker-underline-title",
        "zh": "马克笔下划线",
        "category": "typography",
        "source": "references/shots/typography/marker-underline-title.md",
        "previews": [
          [
            "marker-underline-title",
            "试看",
            "./media/marker-underline-title.mp4?v=1790980736832"
          ]
        ],
        "directions": {
          "marker-underline-title": "跟随重读从左到右划出重点，避开字底"
        }
      },
      {
        "name": "mosaic-reframe",
        "zh": "照片墙重排构图",
        "category": "transition",
        "source": "references/shots/transition/mosaic-reframe.md",
        "previews": [
          [
            "mosaic-reframe",
            "试看",
            "./media/mosaic-reframe.mp4?v=1790980736833"
          ]
        ],
        "directions": {
          "mosaic-reframe": "照片沿各自轨迹换位，最后构成完整画面"
        }
      },
      {
        "name": "neon-frame-forerun",
        "zh": "霓虹边框先行",
        "category": "ui-entrance",
        "tags": [
          "ui-entrance",
          "effects"
        ],
        "source": "references/shots/ui-entrance/neon-frame-forerun.md",
        "previews": [
          [
            "neon-frame-forerun",
            "试看",
            "./media/neon-frame-forerun.mp4?v=1790980736834"
          ]
        ],
        "directions": {
          "neon-frame-forerun": "先让边框沿轮廓点亮，再显出内部内容"
        }
      },
      {
        "name": "neon-frame-orbit-drop",
        "zh": "绕框运镜与页面落位",
        "category": "ui-entrance",
        "tags": [
          "ui-entrance",
          "effects",
          "camera"
        ],
        "source": "references/shots/ui-entrance/neon-frame-orbit-drop.md",
        "previews": [
          [
            "neon-frame-orbit-drop",
            "试看",
            "./media/neon-frame-orbit-drop.mp4?v=1790980736835"
          ]
        ],
        "directions": {
          "neon-frame-orbit-drop": "镜头沿画框转向，页面移动到正面后落稳"
        }
      },
      {
        "name": "neon-triple-marquee",
        "zh": "三行反向跑马灯",
        "category": "outro",
        "tags": [
          "outro",
          "typography"
        ],
        "source": "references/shots/outro/neon-triple-marquee.md",
        "previews": [
          [
            "neon-triple-marquee",
            "试看",
            "./media/neon-triple-marquee.mp4?v=1790980736836"
          ]
        ],
        "directions": {
          "neon-triple-marquee": "三行文字交错反向移动，中间一行突出重点"
        }
      },
      {
        "name": "orbit-ring-title-open",
        "zh": "卡片环绕片名",
        "category": "opening",
        "tags": [
          "opening",
          "ui-entrance"
        ],
        "source": "references/shots/opening/orbit-ring-title-open.md",
        "previews": [
          [
            "orbit-ring-title-open",
            "试看",
            "./media/orbit-ring-title-open.mp4?v=1790980736837"
          ]
        ],
        "directions": {
          "orbit-ring-title-open": "卡片绕中心标题运动，留出中央阅读区"
        }
      },
      {
        "name": "outline-word-fill",
        "zh": "空心标题填色",
        "category": "typography",
        "source": "references/shots/typography/outline-word-fill.md",
        "previews": [
          [
            "outline-word-fill",
            "试看",
            "./media/outline-word-fill.mp4?v=1790980736838"
          ]
        ],
        "directions": {
          "outline-word-fill": "先描空心字，再沿重读方向填满轮廓"
        }
      },
      {
        "name": "outro-group-photo-launch",
        "zh": "元素回场合影收尾",
        "category": "outro",
        "source": "references/shots/outro/outro-group-photo-launch.md",
        "previews": [
          [
            "outro-group-photo-launch",
            "试看",
            "./media/outro-group-photo-launch.mp4?v=1790980736839"
          ]
        ],
        "directions": {
          "outro-group-photo-launch": "让出现过的元素回到同一画面，结尾停留"
        }
      },
      {
        "name": "overhead-camera-moves",
        "zh": "俯拍视角揭示",
        "category": "camera",
        "tags": [
          "camera",
          "opening",
          "transition"
        ],
        "source": "references/shots/camera/overhead-camera-moves.md",
        "previews": [
          [
            "tilt-reveal",
            "抬镜揭示",
            "./media/tilt-reveal.mp4?v=1790980736840"
          ],
          [
            "overhead-tabletop-drop",
            "桌面俯拍",
            "./media/overhead-tabletop-drop.mp4?v=1790980736841"
          ]
        ],
        "directions": {
          "tilt-reveal": "镜头逐渐抬起，露出主体和周围环境",
          "overhead-tabletop-drop": "从桌面细节转为俯视，收齐物件边缘"
        }
      },
      {
        "name": "page-turn-transitions",
        "zh": "页面对开转场",
        "category": "transition",
        "source": "references/shots/transition/page-turn-transitions.md",
        "previews": [
          [
            "barn-door-split",
            "试看",
            "./media/barn-door-split.mp4?v=1790980736842"
          ]
        ],
        "directions": {
          "barn-door-split": "页面从中间向两边打开，让下一镜从缝隙出现"
        }
      },
      {
        "name": "page-waterfall-wall",
        "zh": "多列页面瀑布",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/page-waterfall-wall.md",
        "previews": [
          [
            "page-waterfall-wall",
            "试看",
            "./media/page-waterfall-wall.mp4?v=1790980736843"
          ]
        ],
        "directions": {
          "page-waterfall-wall": "多列页面错时滚动，目标列最先停稳"
        }
      },
      {
        "name": "panel-grid-moves",
        "zh": "漫画分格亮相",
        "category": "rhythm",
        "tags": [
          "rhythm",
          "ui-entrance"
        ],
        "source": "references/shots/rhythm/panel-grid-moves.md",
        "previews": [
          [
            "comic-panel-split",
            "试看",
            "./media/comic-panel-split.mp4?v=1790980736844"
          ]
        ],
        "directions": {
          "comic-panel-split": "按讲述顺序逐格展开，每格只保留一个动作"
        }
      },
      {
        "name": "paper-title-card",
        "zh": "纸张逐词压印",
        "category": "typography",
        "tags": [
          "typography",
          "transition",
          "rhythm"
        ],
        "source": "references/shots/typography/paper-title-card.md",
        "previews": [
          [
            "paper-title-card",
            "试看",
            "./media/paper-title-card.mp4?v=1790980736845"
          ]
        ],
        "directions": {
          "paper-title-card": "词语依次压印在纸面，落下后保持清楚"
        }
      },
      {
        "name": "picker-carousel-feature-cycle",
        "zh": "选择器轮换功能",
        "category": "interaction",
        "source": "references/shots/interaction/picker-carousel-feature-cycle.md",
        "previews": [
          [
            "picker-carousel-feature-cycle",
            "试看",
            "./media/picker-carousel-feature-cycle.mp4?v=1790980736846"
          ]
        ],
        "directions": {
          "picker-carousel-feature-cycle": "轮换选择框时同步更换对应功能示例"
        }
      },
      {
        "name": "pill-chip-slot-cycle-handled",
        "zh": "句中胶囊竖向换词",
        "category": "typography",
        "source": "references/shots/typography/pill-chip-slot-cycle-handled.md",
        "previews": [
          [
            "pill-chip-slot-cycle-handled",
            "试看",
            "./media/pill-chip-slot-cycle-handled.mp4?v=1790980736847"
          ]
        ],
        "directions": {
          "pill-chip-slot-cycle-handled": "固定句子两端，让词语在胶囊内上下切换"
        }
      },
      {
        "name": "pill-slot-cycle",
        "zh": "固定句干轮换词尾",
        "category": "typography",
        "source": "references/shots/typography/pill-slot-cycle.md",
        "previews": [
          [
            "pill-slot-cycle",
            "试看",
            "./media/pill-slot-cycle.mp4?v=1790980736848"
          ]
        ],
        "directions": {
          "pill-slot-cycle": "保留句干，只让句尾跟着口播更换"
        }
      },
      {
        "name": "print-texture-transitions",
        "zh": "油墨洇开换页",
        "category": "transition",
        "source": "references/shots/transition/print-texture-transitions.md",
        "previews": [
          [
            "ink-bleed-reveal",
            "试看",
            "./media/ink-bleed-reveal.mp4?v=1790980736849"
          ]
        ],
        "directions": {
          "ink-bleed-reveal": "从墨点向外扩张遮罩，遮满后换到下一页"
        }
      },
      {
        "name": "product-card-progressive-assemble",
        "zh": "详情卡逐字段填充",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/product-card-progressive-assemble.md",
        "previews": [
          [
            "product-card-progressive-assemble",
            "试看",
            "./media/product-card-progressive-assemble.mp4?v=1790980736850"
          ]
        ],
        "directions": {
          "product-card-progressive-assemble": "详情卡先留出结构，再按说明逐项填入"
        }
      },
      {
        "name": "quad-split-parallel-scenes",
        "zh": "四分屏并行演示",
        "category": "rhythm",
        "source": "references/shots/rhythm/quad-split-parallel-scenes.md",
        "previews": [
          [
            "quad-split-parallel-scenes",
            "试看",
            "./media/quad-split-parallel-scenes.mp4?v=1790980736851"
          ]
        ],
        "directions": {
          "quad-split-parallel-scenes": "四个画面共享起点，当前重点所在区域提亮"
        }
      },
      {
        "name": "radial-ripple-phone-chips",
        "zh": "手机周围辐射标签",
        "category": "effects",
        "source": "references/shots/effects/radial-ripple-phone-chips.md",
        "previews": [
          [
            "radial-ripple-phone-chips",
            "试看",
            "./media/radial-ripple-phone-chips.mp4?v=1790980736852"
          ]
        ],
        "directions": {
          "radial-ripple-phone-chips": "先让手机落稳，标签再从对应控件向外展开"
        }
      },
      {
        "name": "radial-wave",
        "zh": "圆点涟漪",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/radial-wave.md",
        "previews": [
          [
            "radial-wave",
            "试看",
            "./media/radial-wave.mp4?v=1790980736853"
          ]
        ],
        "directions": {
          "radial-wave": "点击位置先亮一下，再向外扩散同心涟漪"
        }
      },
      {
        "name": "research-card-stack-scroll",
        "zh": "研究资料卡连续叠放",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/research-card-stack-scroll.md",
        "previews": [
          [
            "research-card-stack-scroll",
            "试看",
            "./media/research-card-stack-scroll.mp4?v=1790980736854"
          ]
        ],
        "directions": {
          "research-card-stack-scroll": "资料依次叠放，保留来源和当前结论可读"
        }
      },
      {
        "name": "rhythm-interrupt-moves",
        "zh": "跳切推近打断节奏",
        "category": "rhythm",
        "source": "references/shots/rhythm/rhythm-interrupt-moves.md",
        "previews": [
          [
            "jump-cut-punch-in",
            "试看",
            "./media/jump-cut-punch-in.mp4?v=1790980736855"
          ]
        ],
        "directions": {
          "jump-cut-punch-in": "在语义转折处切到较近景别，保持视线稳定"
        }
      },
      {
        "name": "riso-print-hits",
        "zh": "套印错位冲击帧",
        "category": "effects",
        "tags": [
          "effects",
          "typography"
        ],
        "source": "references/shots/effects/riso-print-hits.md",
        "previews": [
          [
            "misregistration-hit",
            "试看",
            "./media/misregistration-hit.mp4?v=1790980736856"
          ]
        ],
        "directions": {
          "misregistration-hit": "重音处短暂分离色层，再对齐到完整字形"
        }
      },
      {
        "name": "row-embed",
        "zh": "整行落下嵌进列表",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/row-embed.md",
        "previews": [
          [
            "row-embed",
            "试看",
            "./media/row-embed.mp4?v=1790980736857"
          ]
        ],
        "directions": {
          "row-embed": "整行从上方落到空位，邻近行同步让开"
        }
      },
      {
        "name": "sakuga-timing-shift",
        "zh": "顿帧切换为流畅动作",
        "category": "rhythm",
        "tags": [
          "rhythm",
          "ui-entrance"
        ],
        "source": "references/shots/rhythm/sakuga-timing-shift.md",
        "previews": [
          [
            "sakuga-timing-shift",
            "试看",
            "./media/sakuga-timing-shift.mp4?v=1790980736858"
          ]
        ],
        "directions": {
          "sakuga-timing-shift": "先用几次定格强调阶段，再连成连续运动"
        }
      },
      {
        "name": "scan-bracket-sweep",
        "zh": "光带扫描取景框",
        "category": "effects",
        "source": "references/shots/effects/scan-bracket-sweep.md",
        "previews": [
          [
            "scan-bracket-sweep",
            "试看",
            "./media/scan-bracket-sweep.mp4?v=1790980736859"
          ]
        ],
        "directions": {
          "scan-bracket-sweep": "光带沿取景框扫描，扫到目标时锁定"
        }
      },
      {
        "name": "scanline-annotate-focus",
        "zh": "扫描后逐块标注",
        "category": "effects",
        "source": "references/shots/effects/scanline-annotate-focus.md",
        "previews": [
          [
            "scanline-annotate-focus",
            "试看",
            "./media/scanline-annotate-focus.mp4?v=1790980736860"
          ]
        ],
        "directions": {
          "scanline-annotate-focus": "每扫过一个区域才显示对应标注"
        }
      },
      {
        "name": "scanline-assemble-flyin",
        "zh": "蓝图扫描生成页面",
        "category": "effects",
        "source": "references/shots/effects/scanline-assemble-flyin.md",
        "previews": [
          [
            "scanline-assemble-flyin",
            "试看",
            "./media/scanline-assemble-flyin.mp4?v=1790980736861"
          ]
        ],
        "directions": {
          "scanline-assemble-flyin": "先描线框，再沿扫描方向逐层换成成品"
        }
      },
      {
        "name": "scroll-brake-moves",
        "zh": "长列表滚动急停",
        "category": "data",
        "tags": [
          "data",
          "rhythm"
        ],
        "source": "references/shots/data/scroll-brake-moves.md",
        "previews": [
          [
            "changelog-scroll-brake",
            "更新列表停位",
            "./media/changelog-scroll-brake.mp4?v=1790980736862"
          ],
          [
            "brake-reticle-lock",
            "急停锁定",
            "./media/brake-reticle-lock.mp4?v=1790980736863"
          ]
        ],
        "directions": {
          "changelog-scroll-brake": "让更新列表减速滚到目标行，保留邻近几行",
          "brake-reticle-lock": "快速滚动后在目标行急停，补一个定位框"
        }
      },
      {
        "name": "segmented-thumb-hero",
        "zh": "分段开关放大切换",
        "category": "interaction",
        "source": "references/shots/interaction/segmented-thumb-hero.md",
        "previews": [
          [
            "segmented-thumb-hero",
            "试看",
            "./media/segmented-thumb-hero.mp4?v=1790980736864"
          ]
        ],
        "directions": {
          "segmented-thumb-hero": "先放大分段控件，切换状态后回到完整界面"
        }
      },
      {
        "name": "shot-transitions",
        "zh": "闪白、甩镜与遮罩转场",
        "category": "transition",
        "source": "references/shots/transition/shot-transitions.md",
        "previews": [
          [
            "flash-cut",
            "推进闪白",
            "./media/flash-cut.mp4?v=1784437314733"
          ],
          [
            "whip-pan",
            "甩镜",
            "./media/whip-pan.mp4?v=1790980736865"
          ],
          [
            "mask-wipe",
            "遮罩穿窗",
            "./media/mask-wipe.mp4?v=1790980736866"
          ]
        ],
        "directions": {
          "flash-cut": "推向画面亮部，在短暂亮场里接入下一镜",
          "whip-pan": "快速横摇出画，下一镜沿相同方向减速",
          "mask-wipe": "沿前景窗口推进，窗口铺满时接入下一镜"
        }
      },
      {
        "name": "slam-entrance-moves",
        "zh": "透视砸入与冲击",
        "category": "effects",
        "tags": [
          "effects",
          "ui-entrance"
        ],
        "source": "references/shots/effects/slam-entrance-moves.md",
        "previews": [
          [
            "kanada-perspective-snap",
            "透视突入",
            "./media/kanada-perspective-snap.mp4?v=1790980736867"
          ],
          [
            "score-slam",
            "分数砸入",
            "./media/score-slam.mp4?v=1790980736868"
          ],
          [
            "impact-burst-kit",
            "冲击爆发",
            "./media/impact-burst-kit.mp4?v=1790980736869"
          ]
        ],
        "directions": {
          "kanada-perspective-snap": "主体从远处沿纵深加速靠近，落点后回稳",
          "score-slam": "数字沿透视方向砸入画面，停稳后再读数",
          "impact-burst-kit": "主体抵达时让周围元素沿冲击方向散开"
        }
      },
      {
        "name": "space-camera-moves",
        "zh": "零件拆解与高空俯冲",
        "category": "camera",
        "source": "references/shots/camera/space-camera-moves.md",
        "previews": [
          [
            "exploded-view",
            "爆炸分解",
            "./media/exploded-view.mp4?v=1790980736870"
          ],
          [
            "drone-dive-landing",
            "俯冲落地",
            "./media/drone-dive-landing.mp4?v=1790980736871"
          ]
        ],
        "directions": {
          "exploded-view": "固定中心部件，其余部件向外展开并停留",
          "drone-dive-landing": "从高处接近目标，接地前减速回正"
        }
      },
      {
        "name": "speed-ramp-freeze",
        "zh": "变速定格圈注",
        "category": "rhythm",
        "source": "references/shots/rhythm/speed-ramp-freeze.md",
        "previews": [
          [
            "freeze-annotate",
            "试看",
            "./media/freeze-annotate.mp4?v=1790980736872"
          ]
        ],
        "directions": {
          "freeze-annotate": "速度先快后慢，停帧时再圈出需要看的位置"
        }
      },
      {
        "name": "spotlight-hero-card",
        "zh": "聚光灯锁住主卡",
        "category": "opening",
        "tags": [
          "opening",
          "effects",
          "camera"
        ],
        "source": "references/shots/opening/spotlight-hero-card.md",
        "previews": [
          [
            "spotlight-hero-card",
            "试看",
            "./media/spotlight-hero-card.mp4?v=1790980736873"
          ]
        ],
        "directions": {
          "spotlight-hero-card": "降低周围亮度，让主卡清楚留在亮区"
        }
      },
      {
        "name": "spotlight-sweep-moves",
        "zh": "追光显影",
        "category": "effects",
        "tags": [
          "effects",
          "ui-entrance",
          "transition"
        ],
        "source": "references/shots/effects/spotlight-sweep-moves.md",
        "previews": [
          [
            "glow-wake-sleep-panel",
            "明暗扫过",
            "./media/glow-wake-sleep-panel.mp4?v=1790980736874"
          ],
          [
            "slide-spotlight-pan",
            "贴边横摇",
            "./media/slide-spotlight-pan.mp4?v=1790980736875"
          ],
          [
            "corner-spotlight-reveal",
            "角落显影",
            "./media/corner-spotlight-reveal.mp4?v=1790980736876"
          ]
        ],
        "directions": {
          "glow-wake-sleep-panel": "让光从暗部扫过，依次露出标题和主体",
          "slide-spotlight-pan": "光沿边缘移动，镜头同向平移到细节",
          "corner-spotlight-reveal": "从角落打开亮区，逐步显出完整主体"
        }
      },
      {
        "name": "steep-tilt-glide",
        "zh": "侧立页面倾斜滑行",
        "category": "camera",
        "tags": [
          "camera",
          "ui-entrance"
        ],
        "source": "references/shots/camera/steep-tilt-glide.md",
        "previews": [
          [
            "steep-tilt-glide",
            "试看",
            "./media/steep-tilt-glide.mp4?v=1790980736877"
          ]
        ],
        "directions": {
          "steep-tilt-glide": "保持页面斜角横移，读字时恢复正面"
        }
      },
      {
        "name": "stroke-segment-build",
        "zh": "分散笔画拼成标题",
        "category": "opening",
        "tags": [
          "opening",
          "typography"
        ],
        "source": "references/shots/opening/stroke-segment-build.md",
        "previews": [
          [
            "stroke-segment-build",
            "试看",
            "./media/stroke-segment-build.mp4?v=1790980736878"
          ]
        ],
        "directions": {
          "stroke-segment-build": "笔画从分散位置向字形对齐，拼好后留白"
        }
      },
      {
        "name": "tear-streak-transitions",
        "zh": "撕裂错位切换",
        "category": "transition",
        "tags": [
          "transition",
          "effects"
        ],
        "source": "references/shots/transition/tear-streak-transitions.md",
        "previews": [
          [
            "glitch-displace",
            "试看",
            "./media/glitch-displace.mp4?v=1790980736879"
          ]
        ],
        "directions": {
          "glitch-displace": "用分层错位切开上一镜，在下一镜对齐"
        }
      },
      {
        "name": "tension-camera-moves",
        "zh": "凝固环绕与孤立拉远",
        "category": "camera",
        "source": "references/shots/camera/tension-camera-moves.md",
        "previews": [
          [
            "bullet-time-freeze-orbit",
            "冻结环绕",
            "./media/bullet-time-freeze-orbit.mp4?v=1790980736880"
          ],
          [
            "pull-back-isolation",
            "拉远孤立",
            "./media/pull-back-isolation.mp4?v=1790980736881"
          ]
        ],
        "directions": {
          "bullet-time-freeze-orbit": "主体动作短暂停住，镜头沿弧线绕过",
          "pull-back-isolation": "镜头拉远时周围内容退去，只留下关键对象"
        }
      },
      {
        "name": "terminal-3d",
        "zh": "穿行终端窗口",
        "category": "camera",
        "source": "references/shots/camera/terminal-3d.md",
        "previews": [
          [
            "terminal-3d",
            "试看",
            "./media/terminal-3d.mp4?v=1790980736882"
          ]
        ],
        "directions": {
          "terminal-3d": "沿纵深穿过窗口，最后一层停在关键输出"
        }
      },
      {
        "name": "text-as-mask",
        "zh": "文字镂空透出实拍",
        "category": "opening",
        "tags": [
          "opening",
          "typography"
        ],
        "source": "references/shots/opening/text-as-mask.md",
        "previews": [
          [
            "text-as-mask",
            "试看",
            "./media/text-as-mask.mp4?v=1790980736883"
          ]
        ],
        "directions": {
          "text-as-mask": "以字形为遮罩，让自己的实拍从字里透出"
        }
      },
      {
        "name": "text-column-converge",
        "zh": "对置单词合拢",
        "category": "typography",
        "tags": [
          "typography",
          "outro"
        ],
        "source": "references/shots/typography/text-column-converge.md",
        "previews": [
          [
            "text-column-converge",
            "试看",
            "./media/text-column-converge.mp4?v=1790980736884"
          ]
        ],
        "directions": {
          "text-column-converge": "两个词从两端接近，在中心拼成短语"
        }
      },
      {
        "name": "theme-switch-moves",
        "zh": "主题换肤",
        "category": "interaction",
        "source": "references/shots/interaction/theme-switch-moves.md",
        "previews": [
          [
            "theme-sweep-toggle",
            "斜向扫过",
            "./media/theme-sweep-toggle.mp4?v=1790980736885"
          ],
          [
            "palette-theme-ripple",
            "波纹扩散",
            "./media/palette-theme-ripple.mp4?v=1790980736886"
          ]
        ],
        "directions": {
          "theme-sweep-toggle": "沿斜线揭开新主题，保持控件位置不变",
          "palette-theme-ripple": "以点击处为圆心扩散新主题，边缘跟着变色"
        }
      },
      {
        "name": "timeline-travel",
        "zh": "沿时间轴回顾版本",
        "category": "data",
        "tags": [
          "data",
          "camera"
        ],
        "source": "references/shots/data/timeline-travel.md",
        "previews": [
          [
            "timeline-travel",
            "试看",
            "./media/timeline-travel.mp4?v=1790980736887"
          ]
        ],
        "directions": {
          "timeline-travel": "沿时间轴移动到里程碑，逐项展示版本变化"
        }
      },
      {
        "name": "title-demote-to-label",
        "zh": "大标题缩成章节标签",
        "category": "typography",
        "tags": [
          "typography",
          "transition"
        ],
        "source": "references/shots/typography/title-demote-to-label.md",
        "previews": [
          [
            "title-demote-to-label",
            "试看",
            "./media/title-demote-to-label.mp4?v=1790980736888"
          ]
        ],
        "directions": {
          "title-demote-to-label": "标题缩小后对齐角落，为接下来内容留位置"
        }
      },
      {
        "name": "trailer-grammar-moves",
        "zh": "预告片三连快切",
        "category": "rhythm",
        "tags": [
          "rhythm",
          "opening",
          "transition"
        ],
        "source": "references/shots/rhythm/trailer-grammar-moves.md",
        "previews": [
          [
            "trailer-bumper",
            "试看",
            "./media/trailer-bumper.mp4?v=1790980736889"
          ]
        ],
        "directions": {
          "trailer-bumper": "三次短切依次交代场景、动作与结果"
        }
      },
      {
        "name": "transition-hidden-cut",
        "zh": "借遮挡隐藏切点",
        "category": "transition",
        "source": "references/shots/transition/transition-hidden-cut.md",
        "previews": [
          [
            "invisible-cut",
            "前景挡镜",
            "./media/invisible-cut.mp4?v=1790980736890"
          ],
          [
            "versus-slam",
            "对撞开屏",
            "./media/versus-slam.mp4?v=1790980736891"
          ],
          [
            "light-leak-burn",
            "暖色漏光",
            "./media/light-leak-burn.mp4?v=1790980736892"
          ]
        ],
        "directions": {
          "invisible-cut": "以前景遮住全画面的一刻作为切点",
          "versus-slam": "两块前景从两侧合拢，碰到后打开新场景",
          "light-leak-burn": "在画面边缘升起暖色光，光最亮时切换"
        }
      },
      {
        "name": "transition-travel",
        "zh": "穿过字形换景",
        "category": "transition",
        "tags": [
          "transition",
          "camera"
        ],
        "source": "references/shots/transition/transition-travel.md",
        "previews": [
          [
            "letterform-zoom",
            "试看",
            "./media/letterform-zoom.mp4?v=1790980736893"
          ]
        ],
        "directions": {
          "letterform-zoom": "放大字形空隙，镜头穿过去接入下一镜"
        }
      },
      {
        "name": "type-and-filter",
        "zh": "搜索筛选直达详情",
        "category": "interaction",
        "source": "references/shots/interaction/type-and-filter.md",
        "previews": [
          [
            "type-and-filter",
            "试看",
            "./media/type-and-filter.mp4?v=1790980736894"
          ]
        ],
        "directions": {
          "type-and-filter": "输入关键词、筛出结果、点开详情，逐步对齐实录"
        }
      },
      {
        "name": "type-assembly-moves",
        "zh": "文字沿路径集结",
        "category": "typography",
        "source": "references/shots/typography/type-assembly-moves.md",
        "previews": [
          [
            "split-text-stagger",
            "逐字升起",
            "./media/split-text-stagger.mp4?v=1790980736895"
          ],
          [
            "drift-assembly",
            "漂移合拢",
            "./media/drift-assembly.mp4?v=1790980736896"
          ],
          [
            "text-on-path",
            "沿路径进入",
            "./media/text-on-path.mp4?v=1790980736897"
          ]
        ],
        "directions": {
          "split-text-stagger": "文字按顺序从路径下方升到各自落点",
          "drift-assembly": "让分散的字缓慢漂移，最后对齐到同一行",
          "text-on-path": "各字沿同一条轨迹先后进入，尾字到达后停住"
        }
      },
      {
        "name": "type-entrance-moves",
        "zh": "字符坠落入场",
        "category": "typography",
        "source": "references/shots/typography/type-entrance-moves.md",
        "previews": [
          [
            "letter-drop-physics",
            "试看",
            "./media/letter-drop-physics.mp4?v=1790980736898"
          ]
        ],
        "directions": {
          "letter-drop-physics": "字符从上方错时落下，落到基线后小幅回弹"
        }
      },
      {
        "name": "type-rhythm-sync",
        "zh": "读音同步字重与填色",
        "category": "typography",
        "tags": [
          "typography",
          "rhythm"
        ],
        "source": "references/shots/typography/type-rhythm-sync.md",
        "previews": [
          [
            "font-weight-pump",
            "字重脉冲",
            "./media/font-weight-pump.mp4?v=1790980736899"
          ],
          [
            "karaoke-fill-sync",
            "唱词填色",
            "./media/karaoke-fill-sync.mp4?v=1790980736900"
          ]
        ],
        "directions": {
          "font-weight-pump": "每个音节起音时加粗对应字，读完恢复",
          "karaoke-fill-sync": "按实际发音进度填色，未读字保持可辨认"
        }
      },
      {
        "name": "typewriter-moves",
        "zh": "打字纠错重写",
        "category": "typography",
        "tags": [
          "typography",
          "opening"
        ],
        "source": "references/shots/typography/typewriter-moves.md",
        "previews": [
          [
            "error-retype",
            "试看",
            "./media/error-retype.mp4?v=1790980736901"
          ]
        ],
        "directions": {
          "error-retype": "保留已输入部分，只退删错误段再补正确词"
        }
      },
      {
        "name": "ui-strip-away-outro",
        "zh": "界面逐层收起",
        "category": "outro",
        "source": "references/shots/outro/ui-strip-away-outro.md",
        "previews": [
          [
            "ui-strip-away-outro",
            "试看",
            "./media/ui-strip-away-outro.mp4?v=1790980736902"
          ]
        ],
        "directions": {
          "ui-strip-away-outro": "按操作相反顺序收起页面层级，保留最终状态"
        }
      },
      {
        "name": "ui-to-brand-morph",
        "zh": "控件变成品牌标志",
        "category": "outro",
        "source": "references/shots/outro/ui-to-brand-morph.md",
        "previews": [
          [
            "icon-flip-bloom",
            "图标翻转",
            "./media/icon-flip-bloom.mp4?v=1790980736903"
          ],
          [
            "input-morph-assemble",
            "输入框变形",
            "./media/input-morph-assemble.mp4?v=1790980736904"
          ]
        ],
        "directions": {
          "icon-flip-bloom": "图标转到侧面时替换为自己的标志，再转正",
          "input-morph-assemble": "让输入框沿中心收拢，轮廓逐渐贴合自有标志"
        }
      },
      {
        "name": "value-stagger-gradient",
        "zh": "彩色柱阵错峰增长",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/value-stagger-gradient.md",
        "previews": [
          [
            "value-stagger-gradient",
            "试看",
            "./media/value-stagger-gradient.mp4?v=1790980736905"
          ]
        ],
        "directions": {
          "value-stagger-gradient": "各柱错峰生长到真实高度，共用同一基线"
        }
      },
      {
        "name": "vertical-word-roll-blur-cycle",
        "zh": "句尾滚轮换词",
        "category": "typography",
        "source": "references/shots/typography/vertical-word-roll-blur-cycle.md",
        "previews": [
          [
            "vertical-word-roll-blur-cycle",
            "试看",
            "./media/vertical-word-roll-blur-cycle.mp4?v=1790980736906"
          ]
        ],
        "directions": {
          "vertical-word-roll-blur-cycle": "固定前半句，句尾词跟着重音逐格滚动"
        }
      },
      {
        "name": "voice-waveform-live",
        "zh": "语音输入波形",
        "category": "interaction",
        "source": "references/shots/interaction/voice-waveform-live.md",
        "previews": [
          [
            "voice-waveform-live",
            "试看",
            "./media/voice-waveform-live.mp4?v=1790980736907"
          ]
        ],
        "directions": {
          "voice-waveform-live": "从实际语音提取强弱，停顿时波形回落"
        }
      },
      {
        "name": "wall-reveal-moves",
        "zh": "面板点亮与蓝图描边",
        "category": "ui-entrance",
        "source": "references/shots/ui-entrance/wall-reveal-moves.md",
        "previews": [
          [
            "bento-light-up",
            "逐格亮起",
            "./media/bento-light-up.mp4?v=1790980736908"
          ],
          [
            "wireframe-draw-on",
            "线框成形",
            "./media/wireframe-draw-on.mp4?v=1790980736909"
          ]
        ],
        "directions": {
          "bento-light-up": "面板逐格点亮，最后停在当前操作的一格",
          "wireframe-draw-on": "沿外沿和分区勾线，线框就位后再填入内容"
        }
      },
      {
        "name": "white-flash-logo-simplify-cut",
        "zh": "白闪收束字标",
        "category": "transition",
        "source": "references/shots/transition/white-flash-logo-simplify-cut.md",
        "previews": [
          [
            "white-flash-logo-simplify-cut",
            "试看",
            "./media/white-flash-logo-simplify-cut.mp4?v=1790980736910"
          ]
        ],
        "directions": {
          "white-flash-logo-simplify-cut": "亮度短暂上升后收回，把结尾字标留在正中"
        }
      },
      {
        "name": "wipe-transitions",
        "zh": "几何百叶窗擦除",
        "category": "transition",
        "source": "references/shots/transition/wipe-transitions.md",
        "previews": [
          [
            "blinds-slice",
            "试看",
            "./media/blinds-slice.mp4?v=1790980736911"
          ]
        ],
        "directions": {
          "blinds-slice": "依次闭合几何遮片，切到下一镜后逐片打开"
        }
      },
      {
        "name": "word-relay-filmstrip",
        "zh": "胶片滚动配关键词",
        "category": "typography",
        "tags": [
          "typography",
          "ui-entrance"
        ],
        "source": "references/shots/typography/word-relay-filmstrip.md",
        "previews": [
          [
            "word-relay-filmstrip",
            "试看",
            "./media/word-relay-filmstrip.mp4?v=1790980736912"
          ]
        ],
        "directions": {
          "word-relay-filmstrip": "让画面像胶片一样滚动，在关键词出现时停格"
        }
      },
      {
        "name": "word-relay-geometry",
        "zh": "几何图形接力换词",
        "category": "typography",
        "source": "references/shots/typography/word-relay-geometry.md",
        "previews": [
          [
            "word-relay-geometry",
            "试看",
            "./media/word-relay-geometry.mp4?v=1790980736913"
          ]
        ],
        "directions": {
          "word-relay-geometry": "一个图形接住上一个动作，换词后传向下一项"
        }
      }
    ]
  },
  "local": []
};
