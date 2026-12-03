# 按项目任务选参照

从访客在这一页要完成的事入手。下表链接到案例记录，可以核对原图、交互和用户取舍。专项案例的适用范围以原评为准。整页获选时，组件一栏指出可研究的局部；用户亲自圈选的组件在[局部取舍](catalog.md#用户圈选的局部)中单列。

## 选整页或板块

### 专项与通用怎样合用

“专项”限定参考在哪类任务中成立。“通用”说明某种做法可以跨场景候选。两者都要落到具体设计层级。做整页时，先写清专项贡献到哪里，再对用户最常碰的局部作第二次选型：

| 层级 | 看什么 | 可怎样组合 |
| --- | --- | --- |
| 骨架与工作区 | 主对象、阅读顺序、主从区位置，切换后仍要看见什么 | 设备历史可借 [Snipe-IT](site-studies/2026-12-02-business/snipe-it/after.png) 里“查看事件时仍认得设备”的关系。原站侧栏、彩色按钮和整排图标分别评估。 |
| 导航、工具栏与输入控件 | 名称是否够清楚、操作频率、指针或触屏空间 | 次要工具可对照用户圈选的[少数派细线图标](site-studies/2026-12-02/sspai/feedback/04-toolbar-icons.png)；重要动作保留可读名称。静态图只支持外观判断。项目已有的输入框、焦点环、字号与间距可直接沿用。 |
| 筛选、反馈与返回 | 条件能否被读出，返回列表后能否认出原行与当前筛选 | 结合 [OpenProject 的生效条件](site-studies/2026-12-02-business/openproject/after.png) 或 [Gitee 的就近筛选菜单](site-studies/2026-12-02-business/gitee-issues/after.png)。在本项目实际执行一次筛选和返回，核对结果。 |

局部要在实际字号和背景上看。能用但显得笨重、图标线宽杂乱、留白挤压正文，都是换组件的充分理由。可以借另一专项里的独立做法，只迁移截图能支撑的关系，并沿用当前产品的操作语义。反过来，命中通用方案也要核对专项业务条件，例如设备历史始终要能辨认资产，退款与入账的差额不能靠颜色猜正负。

取舍时说明一个真正影响成品的决定，例如“保留设备摘要与历史同屏，放弃无字图标排，历史入口改为带记录数的文字”。比较后，同源局部确实更适合就可以保留。进入现有产品时统一边距步长、图标笔画、状态色及焦点反馈。仅需局部时，直接进入[组件目录](catalog.md)。

| 眼前的任务 | 怎样挑参照 |
| --- | --- |
| 公司官网要把访客送到正确业务 | 企业客户、消费者和伙伴各有独立门户，先看[华为的集团站点面板](site-studies/2026-12-02-business/huawei/index.md)。访客按车辆、港口等应用场景找方案，并且已有能辨认设备的场景图，再看[宁德时代的特色网站专项](site-studies/2026-12-02-business/catl/index.md)。后者采到的是桌面悬停。 |
| 产品介绍要让访客看懂差异 | 软件的差异体现在各角色做的事，用[飞书的业务标签及模板预览](site-studies/2026-12-02-business/feishu-base/index.md)。硬件的差异在饰面，已有相同机位的各色图片，可看[MacBook Air 色样与多角度图库](site-studies/2026-12-02-business/apple-macbook-air/index.md)；需要看清镜头朝向与机身结构，可看[大疆的旋转预览](site-studies/2026-12-02/dji/index.md)。 |
| 只有一张产品图，采购人员要查参数、做咨询 | [大疆首屏实拍](site-studies/2026-12-02/dji/context.jpg)中，名称和按钮在左，右侧放一台产品；这个图文关系用单张素材就能成立。迁移到采购页时，用实际询价条件决定规格表的顺序，例如选型先看量程和接口，就将这两项前置，咨询入口带上当前型号。字段顺序和咨询流程来自本项目的采购任务。 |
| 团队要分拣工单或跟踪任务 | 多数操作从问题标题开始，只在需要时限定优先级，看[Gitee 公开工单](site-studies/2026-12-02-business/gitee-issues/index.md)。同一工作包视图受已有规则约束，用户要能读出哪些条件正在生效，看[OpenProject 工作台专项](site-studies/2026-12-02-business/openproject/index.md)。 |
| 后台要查员工或追一台设备的历史 | 条件较多、查完希望腾出高度显示名册，用[OrangeHRM 的折叠查询区](site-studies/2026-12-02-business/orangehrm/index.md)作局部参考。它是工作台方向之一，用户对整体完成度有保留。查看事件时仍要核对设备归属，查[Snipe-IT 资产管理专项](site-studies/2026-12-02-business/snipe-it/index.md)，看设备摘要如何与历史记录同时可见。 |
| 同样要用图表，读者会怎样读数据 | 运营人员在同一日期范围内巡视来源、趋势或访问日志，看[Matomo 运营报表](site-studies/2026-12-02-business/matomo-analytics/index.md)。面向公众解释一项研究，读者需要比较同年不同序列，再查数据来源，看[Our World in Data 数据出版专项](site-studies/2026-12-02/owid/index.md)。 |
| 多档软件套餐要比较权益 | 面对同一个计费周期开关和可按行比较的权益，看[Linear 定价专项](site-studies/2026-12-02/linear/index.md)。先用本项目字数最长的权益名与差异最大的套餐试排，再决定列宽和窄屏的对照方式。 |
| 招聘页要讲人物故事或查找职位 | 有真实人物影像和短标题，可读[腾讯招聘风格卡](styles/documentary-headline.md)；核心任务是扫职位名、属性和摘要，可读[字节跳动职位目录风格卡](styles/banner-and-directory.md)。这是早期设计研究，拍摄和材料来源见[招聘图集](recruitment-ui/gallery.md)。 |

当同一任务仍有两种可行做法，拿项目里的一段实际文案、一条最长记录或一组已有图片，检验各自依赖的条件。复用时交代在哪个层级借了什么，以及在本项目里用哪份内容验证。遇到已拒绝的案例或局部，可从[排除项](catalog.md#用户明确拒绝的局部)核对具体对象。

## 只借一个组件

优先打开用户已选过的同类局部。做影像上的白色导航可直接参照[腾讯完整导航](recruitment-ui/modules/01-navigation.png)；组织一行有多个入口的卡片，可看[四栏项目卡的组内排布与卡内结构](recruitment-ui/modules/04-program-cards.png)。工作台想把更多宽度给主内容，可借[Snipe-IT 原图最左侧收起的导航栏](site-studies/2026-12-02-business/snipe-it/before.png)。若要一组带名称的导航图标，用户另点名了[飞书原图上方的导航及图标](site-studies/2026-12-02-business/feishu-base/after.png)；下方预览图在这次点评里是次要部分。

外观已由产品或用户圈图确定、仍要决定动作手感时，可独立选择[交互过程](microinteraction/index.md)。先查用户下一步要做什么，能否立即反向，以及哪一处视觉变化能帮助认出结果。可只借开关的圆点与底色同步，不必换掉原组件的字号、轮廓或图标。

- **白底简约导航**。栏目少、名称短时，看 [Pentagram 的小字横排](site-studies/2026-12-02/pentagram/feedback/01-text-navigation.png)。频道需要快速辨别时，看[少数派的图标加短标签](site-studies/2026-12-02/sspai/feedback/03-channel-navigation.png)。二者是用户保留的静态局部。若要确定悬停后的展开方式，另看[字节短菜单](recruitment-ui/modules/hover/index.md)或 [Python 两栏菜单的实际操作](python-org/index.md#文档页两栏下拉导航)。
- **实景图上的白字或购票入口**。M+ 的同一首屏里，用户分别评价了白字与背景、顶部按钮、公告色条和底部彩条。按[四张用户原图及各自取舍](site-studies/2026-12-02/mplus/index.md#用户评审)选择具体部位。
- **可直接接入的组件**。分类浏览一组产品时有[分类产品网格与切换脚本](../assets/product-catalog/index.html)；招聘卡要区分整卡悬停和投递按钮悬停时有[双层反馈示例](../assets/recruitment-card/card.html)。细部与适用条件见[组件实现](catalog.md#可复用组件)。

### 工具栏

[少数派的顶栏工具图标组](site-studies/2026-12-02/sspai/feedback/04-toolbar-icons.png)适合研究少量并列入口的线条、尺寸和间距。用户保留了这张静态局部图，悬停行为待实测。

设备台账需要在资料和流转记录之间切换时，看 [Snipe-IT 的资产详情工具栏](site-studies/2026-12-02-business/snipe-it/index.md)。点击带计数的 History 图标，左栏显示事件表，右栏继续显示同一台设备；点回 Details 后左栏恢复。此例为资产管理专项保留，用户对截图准确性的评价仍为「待核」。[操作前](site-studies/2026-12-02-business/snipe-it/before.png) · [切到历史](site-studies/2026-12-02-business/snipe-it/after.png) · [回到详情](site-studies/2026-12-02-business/snipe-it/restore.png)

## 登录页

逐图点评中，用户保留了 Gitee 登录表单的账号密码／短信两态以及密码遮蔽／显示两帧，也保留了 Slack 的邮箱登录入口。挑相应部件时先对照[这五张原图](image-reviews/2026-12-03/index.md#登录页)。下面五个网站的专项评级来自较早的整站点评。

只改登录方式切换器时，可同时看[飞书的同区切换](site-studies/2026-12-02-login/feishu-login/after.png)、[Gitee 的原位换字段](site-studies/2026-12-02-login/gitee-login/after.png)和可跨场景借用的[并列文字标签](recruitment-ui/modules/09-product-tabs.png)。扫码与短信地位接近时，可在现有表单上方把两个名称都显示出来，使用既有按钮的尺寸与焦点样式。这是对当前场景的控件选择，原案保留其登录专项评级。

先看访客打开登录页时已经知道什么。记得工作邮箱、拿着已登录的手机、知道工作区网址，或持有管理员发放的成员账号，会导向不同的首个操作。用户将以下五个案例均选为「专项保留」，截图核验均为「待核」，备注均为空。下表按登录任务整理实拍中的设计关系，供选型时查阅。[原始点评](site-studies/2026-12-02-login/user-review.json)

整页构图可以先对照两组图。[飞书桌面首屏](site-studies/2026-12-02-login/feishu-login/context.jpg)把表单放左、插画放右；[Gitee 桌面首屏](site-studies/2026-12-02-login/gitee-login/context.jpg)让深色品牌区紧贴右侧白色表单。若品牌素材很少，[Slack](site-studies/2026-12-02-login/slack-login/context.jpg)用主按钮颜色突出第一步，[WordPress.com](site-studies/2026-12-02-login/wordpress-login/context.jpg)用衬线标题和窄列宽把数种入口聚在一起。

| 登录任务 | 适用的整页或组件及其边界 |
| --- | --- |
| 经常从电脑回到已经在手机上使用的办公产品 | [飞书文档](site-studies/2026-12-02-login/feishu-login/index.md)把扫码放在首屏，卡片角上的图标切到账号表单。复用这个入口前要看扫码是否真是常用路径，以及第一次来的访客能否发现替代方式。 |
| 同一个服务有主账号和受委派的成员 | [阿里云 RAM](site-studies/2026-12-02-login/aliyun-ram/index.md)先明确当前是成员入口，用具体文字引导主账号去另一页。这种分流适合角色拥有不同身份来源的产品。 |
| 同一批用户可以用密码或短信 | [Gitee](site-studies/2026-12-02-login/gitee-login/index.md)在原位替换字段和辅助动作，主按钮留在原位。另有[遮蔽](site-studies/2026-12-02-login/gitee-login/password-before.png)、[显示](site-studies/2026-12-02-login/gitee-login/password-after.png)、[再遮蔽](site-studies/2026-12-02-login/gitee-login/password-restore.png)三张同裁实拍，验证的是桌面 Edge 所呈现的效果。390 像素窄屏实拍中双栏整体缩小，移植时要单独检查可读性。 |
| 用户知道团队网址，需要找到对应工作区 | [Slack](site-studies/2026-12-02-login/slack-login/index.md)把邮箱留作主入口，在工作区专页用固定的 `.slack.com` 后缀提示填写范围。要借这项设计，产品得有用户能辨认的组织地址。 |
| 用户希望收邮件登录，需要知道下一步会发生什么 | [WordPress.com](site-studies/2026-12-02-login/wordpress-login/index.md)从登录方式列表进入邮件链接专页，给出说明和返回入口。与 Slack 相比，它多出的一页帮助用户选择验证方式；Slack 的专页帮助用户定位组织。 |

原站入口、桌面与窄屏画面、操作和恢复情况见[登录页观察记录](site-studies/2026-12-02-login/index.md)。这些记录覆盖认证前的界面；实际消息投递、账号权限和登录成功后的去向要另行核实。
