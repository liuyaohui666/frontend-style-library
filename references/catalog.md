# 风格目录

已有项目要找参照，可先用[按项目任务选参照](selection.md)缩小到相近的任务，再看相应的原图与取舍。按来源、视觉或交互检索时，可在表格同一行组合关键词，如“腾讯／招聘／入口卡／悬停”。[标签维度与检索例子](tags.md)

| 需要找什么 | 入口 |
| --- | --- |
| 用户亲自评过的原图：腾讯导航、段标题、页尾、卡片内部结构、飞书导航图标、Snipe-IT 收起侧栏与登录表单 | [逐图点评、选用范围与 30 张对应原图](image-reviews/2026-12-03/index.md) |
| 按钮按下、开关反向、菜单退出、弹窗重开、标签标记、展开后列表位移 | [用户试过的六类组件节奏](microinteraction/index.md#用户试用后的动效偏好) · [按动作选案例](microinteraction/index.md#按动作找) · [三档对照练习](../assets/microinteraction-lab/index.html) |
| 已找到专项布局，另选工具栏、筛选或按钮 | [专项与通用怎样合用](selection.md#专项与通用怎样合用) · [用户圈选的局部](#用户圈选的局部) |
| 登录页、扫码与密码切换、成员账号、工作区网址、邮件登录链接 | [登录页专项保留的五个案例](site-studies/2026-12-02-login/index.md) · [按登录任务选择](selection.md#登录页)。五项截图核验均为待核。 |
| 访客分流、产品选型、员工或资产查询、工单分拣、网站运营 | [公司与工作系统的整页和专项案例](site-studies/2026-12-02-business/index.md) |
| 用户明确要保留的导航、图标、字标或白字首屏 | [用户圈选的局部](#用户圈选的局部) |
| 工具栏怎样排图标、怎样在同一设备内切换视图 | [少数派静态图标组与 Snipe-IT 资产详情工具栏三态](selection.md#工具栏) |
| 学习招聘站、文档站的布局或交互；寻找已有前端代码 | [早期风格卡与组件研究](#早期风格卡与组件研究) · [可复用组件](#可复用组件) |
| 数据出版、硬件展示或软件定价 | [跨批次按任务比较](selection.md#选整页或板块) · [第一批整页与专项](#第一批整页与专项) |
| 排除已拒绝的处理、回查站点或局部的用户原话 | [排除项与实拍记录](#用户明确拒绝的局部) |

## 早期风格卡与组件研究

本组收录既有风格卡、用户提供的局部图、桌面走查和实现。用户供图说明材料来源。个人取舍另按用户的明确评价登记。历史招聘材料中逐帧来源有待核实的部分见[图集说明](recruitment-ui/gallery.md)。

| 条目与证据 | 层级／资源 | 来源 | 场景 | 站点／页型 | 对象 | 交互／状态 | 视觉 | 任务与适用边界 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [纪实影像与单字强调](styles/documentary-headline.md) · [全页分段](recruitment-ui/gallery.md) | 整页／风格卡 | 腾讯 | 招聘 | 官网／首页 | 品牌首页、首屏标题 | — | 纪实影像、单字强调 | 介绍品牌与人物。有宽幅场景影像、标题短且有自然的重音时，首屏才撑得住。 |
| [宽幅主视觉与白底目录](styles/banner-and-directory.md) · [首屏](recruitment-ui/bytedance-01-header.jpg) · [列表中段](recruitment-ui/bytedance-03-directory.jpg) | 整页／风格卡 | 字节跳动 | 招聘 | 官网／职位列表 | 专题横幅、目录 | 滚动 | 宽横幅、窄正文 | 先认识专题，再查找条目。需要一幅可横裁的主图和足够的目录内容；急于比较多项参数时可直接进入正文。 |
| [引语与人像](recruitment-ui/tencent-04-stories.jpg) · [点击后](recruitment-ui/tencent-05-stories-next.jpg) | 板块／观察图 | 腾讯 | 招聘、人物访谈 | 官网／首页 | 引语、人物轮播 | 点击、切换 | 图文叠放、浅底引语 | 阅读长引语并辨认讲述者。浅底托住文字，照片边缘须容得下交叠；人物只有紧凑头像时可把图文分开。 |
| [白底目录的文字层级](recruitment-ui/bytedance-03-directory.jpg) | 板块／观察图 | 字节跳动 | 招聘 | 官网／职位列表 | 结果列表 | — | 简约风、黑白层级、留白 | 查找条目。适合依靠标题、属性和摘要扫读的名单，可独立采用正文排法；密集比较数值时改为逐列对齐。 |
| [影像上的当前导航项](recruitment-ui/modules/01-navigation.png) · [首屏位置](recruitment-ui/tencent-01-hero.jpg) | 组件／观察图 | 腾讯 | 招聘 | 官网／首页 | 导航栏 | 当前项 | 白字、细下划线、半透明底 | 辨认当前位置。白字跨越动态影像时，应换几帧检查背景最亮处的可读性。 |
| [顶部导航下拉前后](recruitment-ui/modules/hover/bytedance-menu.jpg) | 组件／观察图 | 字节跳动 | 招聘 | 官网／职位列表 | 导航栏、下拉菜单 | 悬停、展开、移开、收起 | 白底浮层、浅阴影 | 查找二级入口。少量短链接可紧贴父项呈现；多级或长目录需另排。此证据覆盖桌面指针。 |
| [并排的导航动作](recruitment-ui/modules/03-actions.png) · [顶栏位置](recruitment-ui/bytedance-01-header.jpg) | 组件／观察图 | 字节跳动 | 招聘 | 官网／职位列表 | 导航栏、按钮 | 默认态 | 实底与描边、胶囊轮廓 | 区分首要和次要入口。同一行只突出一个动作，项目应先确定哪个动作优先。 |
| [地点筛选折叠](recruitment-ui/bytedance-03-directory.jpg) · [展开](recruitment-ui/bytedance-05-location-expanded.jpg) | 组件／观察图 | 字节跳动 | 招聘 | 官网／职位列表 | 筛选器、浮层 | 点击、展开 | 白底浮层、局部高亮 | 按地点查找。侧栏可以留给长选项，操作时结果栏仍可见；窄屏需另选展开位置。 |
| [分类产品网格](../assets/product-catalog/index.html) · [所属板块](recruitment-ui/modules/products-ai.jpg) | 板块／可用代码 | 字节跳动 | 产品展示 | 官网／产品介绍页 | 产品网格、产品卡 | 点击、切换、悬停 | 三列网格、居中标题 | 分类浏览产品。少数分类、每项有简短说明与独立入口时可直接取用；跨项比较时长或余量时宜用表格。 |
| [分类标签](recruitment-ui/modules/09-product-tabs.png) · [信息服务](recruitment-ui/modules/products-information.jpg) · [交易服务](recruitment-ui/modules/products-commerce.jpg) · [所属模块代码](../assets/product-catalog/catalog.js) | 组件／可用代码 | 字节跳动 | 产品展示 | 官网／产品介绍页 | 分类标签 | 点击、切换、选中 | 短下划线、字重强调 | 切换互斥分类。只借标签也可搭配列表；移植示例脚本时保留标签与面板的关联。 |
| [产品卡正文与入口](recruitment-ui/modules/10-product-card.png) · [悬停前后](recruitment-ui/modules/hover/bytedance-product.jpg) · [所属模块样式](../assets/product-catalog/catalog.css) | 组件／可用代码 | 字节跳动 | 产品展示 | 官网／产品介绍页 | 产品卡、详情入口 | 悬停、移开 | 底部对齐、局部渐变 | 浏览介绍并打开详情。卡内留白能吸收同排长短文案的差异；只需一行摘要时可借对齐方式。 |
| [招聘入口卡](../assets/recruitment-card/card.html) · [四态对照](recruitment-ui/modules/hover/tencent-project.jpg) | 组件／可用代码 | 腾讯 | 招聘 | 官网／首页 | 入口卡、按钮 | 悬停、双层悬停、移开 | 整卡反色、按钮提亮 | 选择项目再执行操作。父卡和按钮各有一层反馈，适合一卡一个明确入口；并列多个独立动作时需重新区分主次。 |
| [分类与步骤图](recruitment-ui/modules/08-process.png) | 板块／观察图 | 待核 | 招聘 | 待核 | 步骤图、分段控件 | 选中 | 黑白反转、横向节点 | 了解不同人群的流程。短线性步骤适合横排；步骤多、带分支时另选表达。原图只覆盖应届生选中态。 |
| [示例与说明同步切换](python-org/index.md#首页示例轮播) · [点击前](python-org/slide-01-rest.png) · [点击后](python-org/slide-02-selected.png) | 板块／观察图 | Python | 开源软件、教学 | 官网／首页 | 示例轮播、数字分页 | 点击、切换、选中 | 深底双栏、当前编号强调 | 对照示例和解释。适合一一配对、篇幅相近的材料；同时比较多例时让它们并列可见。 |
| [两栏下拉导航](python-org/index.md#文档页两栏下拉导航) · [移入父项](python-org/nav-02-parent.png) · [移入子项](python-org/nav-03-child.png) | 组件／观察图 | Python | 开源软件、文档 | 官网／文档入口页 | 导航栏、下拉菜单 | 悬停、展开、移开、收起 | 两栏浮层、行底提亮 | 查找二级入口。多个短链接旁边有共同说明或主入口时可借两栏；少量简单链接可用单列。实测桌面指针。 |
| [可收起的首页导读](wai/index.md) · [展开](wai/01-expanded.png) · [收起](wai/02-collapsed.png) | 板块／观察图 | W3C WAI | 无障碍、资源导航 | 官网／首页 | 导读区、展开收起按钮 | 点击、收起、展开、键盘聚焦 | 三栏导读、就地重排 | 先理解站点，再查找资源。适合初访者需要说明、回访者想直接进入正文的页面；后续操作必读的信息应持续可见。 |

## 用户圈选的局部

招聘官网导航可直接对照[腾讯完整导航裁切](recruitment-ui/modules/01-navigation.png)；两个入口需要不同强调程度时，可看[字节的“社会招聘／登录”按钮组](recruitment-ui/modules/03-actions.png)。工作台可分别借[飞书上方导航及图标](site-studies/2026-12-02-business/feishu-base/after.png)与[Snipe-IT 最左侧的收起栏](site-studies/2026-12-02-business/snipe-it/before.png)。用户对画面其他区域的侧重见[逐图原评](image-reviews/2026-12-03/index.md)。

| 条目与证据 | 层级／资源 | 来源 | 场景 | 站点／页型 | 对象 | 交互／状态 | 视觉 | 任务与适用边界 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [会员、购票与菜单](site-studies/2026-12-02/mplus/feedback/01-navigation.png) | 组件／用户供图 | M+ 博物馆 | 文化场馆 | 官网／首页 | 导航栏、按钮、菜单 | 默认态 | 细白描边、白色实底、胶囊按钮 | **保留**。两个常用入口与菜单并排时，用白色实底突出购票，会员入口保留细描边。 |
| [实景背景上的白色标题](site-studies/2026-12-02/mplus/feedback/02-hero.png) | 板块／用户供图 | M+ 博物馆 | 文化场馆 | 官网／首页 | 首屏、标题 | 静态取样 | 简约风、建筑实景、白字叠图 | **可用**。借用整幅建筑影像与白字的关系，所选画面需有足够稳定的文字落点。[同屏公告的单独反馈](site-studies/2026-12-02/mplus/feedback/03-announcements.png) |
| [细文字横向导航](site-studies/2026-12-02/pentagram/feedback/01-text-navigation.png) | 组件／用户供图 | Pentagram | 设计工作室 | 官网／作品索引 | 导航栏、搜索图标 | 静态取样 | 白底小字、横向间距、当前项加深 | **保留图一**。适合一行容纳少量短栏目，将搜索图标与文字入口放在同一基线上。 |
| [黑色衬线字标](site-studies/2026-12-02/pentagram/feedback/02-wordmark.png) | 组件／用户供图 | Pentagram | 品牌识别 | 官网／作品索引 | 字标 | 静态取样 | 白底黑字、衬线、紧凑字距 | **保留图二**。借用小尺寸字标在留白中的分量，为新项目使用自己的名称与字形。 |
| [频道图标与短标签](site-studies/2026-12-02/sspai/feedback/03-channel-navigation.png) | 组件／用户供图 | 少数派 | 中文内容媒体 | 内容平台／顶栏 | 导航栏、频道入口、图标 | 静态取样 | 紧凑单色图标、图文成对 | **保留图三**。频道各有可辨认的图形，旁边的短标签让读者能直接读出目的地。 |
| [顶栏工具图标组](site-studies/2026-12-02/sspai/feedback/04-toolbar-icons.png) | 组件／用户供图 | 少数派 | 中文内容媒体 | 内容平台／顶栏 | 工具栏、图标 | 静态取样 | 三枚小图标、单色线条、间距均匀 | **保留图四**。并排的工具入口可保持紧凑；迁移时按实际功能给每个按钮提供可识别的名称。 |

## 第一批整页与专项

| 条目与证据 | 层级／资源 | 来源 | 场景 | 站点／页型 | 对象 | 交互／状态 | 视觉 | 任务与适用边界 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [数据出版与研究传播](site-studies/2026-12-02/owid/index.md) · [主图](site-studies/2026-12-02/owid/context.jpg) · [悬停读数](site-studies/2026-12-02/owid/after.png) | 整页／观察图 | Our World in Data | 公共数据、研究传播 | 数据出版网站／交互图表 | 主图、序列选择、数据说明 | 悬停、联动读数、移开 | 白底细线、线尾标注、分栏 | **专项风格，整套保留**。读者先看走势、按年份对照，再查数据说明和相关阅读。多条序列应有可比较的时间与单位。 |
| [影像硬件产品页](site-studies/2026-12-02/dji/index.md) · [首屏](site-studies/2026-12-02/dji/context.jpg) · [转动后的机身](site-studies/2026-12-02/dji/after.png) | 整页／观察图 | DJI 大疆 | 影像硬件、产品介绍 | 品牌官网／产品详情页 | 产品主视觉、实物预览 | 拖拽、旋转 | 浅底大图、左右分栏、说明退后 | **常规保留**。机身结构和接口值得查看时，让产品占据画面，保持说明位置稳定。旋转预览需要多角度素材。 |
| [套餐与计费周期比较](site-studies/2026-12-02/linear/index.md) · [首屏](site-studies/2026-12-02/linear/context.jpg) · [切换后](site-studies/2026-12-02/linear/after.png) | 整页／观察图 | Linear | 软件定价、套餐比较 | 官网／定价页 | 套餐列、计费周期开关、对照表 | 点击、跨列同步、恢复 | 深底细线、列对齐、共用基线 | **专项风格**。在同一计费口径下比较多个套餐时，从价格列延续到权益对照表。各方案可独立配置时重新考虑开关的作用范围。 |

已有材料还能从[招聘站板块取样](recruitment-ui/modules/index.md)进入。新增条目时保留稳定路径，并把新证据挂回所属页面。

## 可复用组件

**产品与服务 · 分类产品网格**　适合用少数分类统领一组产品、工具或服务入口。上方标题、说明和分类居中，下方等宽卡内左对齐。鼠标进入单卡时，图标从 50px 放大到 60px，背景播放渐变动图，标题、说明和入口文字变白。换分类时保留上方标题与标签位置。[打开模块](../assets/product-catalog/index.html) · [样式](../assets/product-catalog/catalog.css) · [分类切换脚本](../assets/product-catalog/catalog.js) · [参考实拍](recruitment-ui/modules/products-ai.jpg)

既有 Edge 走查记录描述，从「信息服务」切到「交易服务」时标签先更新，首排同一行的卡片从下方向上浮现，下方卡片随滚动进入视口时触发。示例将动画挂在单卡外层，标题与分类栏保持原位。复刻样式取位移 20px、透明度 0 至 1、时长 1.2 秒、缓动 `cubic-bezier(.65,.05,.36,1)`；这些精确值可在复刻样式中复核。用户开启减少动态效果时直接展示内容。[复刻切换动图](../assets/product-catalog/category-transition.webp) · [复刻样式](../assets/product-catalog/catalog.css)

用户将这段分类切换指认为标签切换的「较慢」参照。[指认时的局部截图](microinteraction/user-feedback/bytedance-product-tabs-slow.png) · [标签切换的动效偏好](microinteraction/index.md#用户试用后的动效偏好)

接入时复制 `product-catalog` 目录。保留示例的 `section`、样式表和脚本，用项目自己的分类、产品、图标、说明和链接替换样本。每个分类按钮按顺序对应一个面板。说明较长时桌面最多显示九行，详情入口使用真实产品链接。可通过 `--pc-motion` 与 `--pc-still` 分别指定悬停动效和减少动态效果时的静帧。

**招聘入口卡 · 双层悬停**　用于招聘项目、实习计划或结构相近的项目入口。默认白卡配淡书本图标，移入卡片时整卡变蓝并出现浅色弧面，再移到按钮时胶囊内部提亮。键盘聚焦入口时也会突出当前卡片。[单卡示例与 HTML](../assets/recruitment-card/card.html) · [组件 CSS](../assets/recruitment-card/card.css) · [默认图标](../assets/recruitment-card/book.png) · [原站状态对照](recruitment-ui/modules/hover/tencent-project.jpg)

接入时，将 CSS 与图标放在同一目录，引入样式并复制示例中的 `article`。替换标题、副标题、说明、按钮文案和目标地址；示例链接指向腾讯校招首页。每个项目使用一个实例，由父容器负责列数和间距。默认宽 294px，最小高度 318px；较长文案会撑高卡片。需要调色或更换水印时，在卡片上设置 `--recruitment-card-accent` 与 `--recruitment-card-icon: url(...)`。图标选浅色、低对比度的素材。

## 用户明确拒绝的局部

M+ 同一首屏中有保留和拒绝的局部，取用白字背景或顶部按钮时，应按图核对界线。[四张原图与逐图取舍](site-studies/2026-12-02/mplus/index.md#用户评审)

| 来源与对象 | 视觉特征 | 用户取舍 |
| --- | --- | --- |
| M+ 首页 · [开放时间公告](site-studies/2026-12-02/mplus/feedback/03-announcements.png) | 逐行贴字的蓝、橙底色，上下堆叠 | 明确拒绝 |
| M+ 首页 · [三个并列入口](site-studies/2026-12-02/mplus/feedback/04-entry-strip.png) | 橙、粉、蓝三块高饱和底色横拼通栏 | 明确拒绝 |

**整例排除**　第一批已拒的四例见下节。第二批的 [Excalidraw 白板](site-studies/2026-12-02-business/excalidraw-board/index.md#用户点评)已标为不采纳。排除范围以用户所评案例为准。

## 已登记取舍的十站实测

Pentagram 和少数派各收录两项用户供图局部，Our World in Data 与 Linear 按专项目的选用，大疆作为常规参考。M+ 按四张供图区分视觉取舍。

The Pudding、Recursive、BAGGU、Wise 本轮不予采纳。原站观察归档供回查，这项决定适用于这四个案例。 [十站取舍与实拍记录](site-studies/2026-12-02/index.md)

## 企业官网与工作系统 · 第二批实测

[查看十站实拍和组件索引](site-studies/2026-12-02-business/index.md)。

[查看原始点评快照](site-studies/2026-12-02-business/user-review.json)

### 公司官网

| 案例与场景 | 实测组件 | 风格选择 | 截图核验 | 选用范围 |
| --- | --- | --- | --- | --- |
| [01 华为集团](site-studies/2026-12-02-business/huawei/index.md) · 多业务集团／访客分流 | [集团业务站点切换面板](site-studies/2026-12-02-business/huawei/after.png) | 留整页 | 待核 | 整页参考 |
| [02 宁德时代](site-studies/2026-12-02-business/catl/index.md) · 能源科技集团／按应用场景寻找解决方案 | [产业场景图中的解决方案热点](site-studies/2026-12-02-business/catl/after.png) | 专项保留 | 待核 | 限定专项 |

**华为集团**

范围说明　整页参考，多业务集团官网的首屏、主导航和旗下业务站入口。

**宁德时代**

范围说明　特色网站专项。可回看宁德时代用产业场景图组织解决方案入口的做法。

用户原话

~~~
特色网站
~~~

### 产品介绍

| 案例与场景 | 实测组件 | 风格选择 | 截图核验 | 选用范围 |
| --- | --- | --- | --- | --- |
| [03 飞书多维表格](site-studies/2026-12-02-business/feishu-base/index.md) · 企业软件选型、业务模板展示 | [业务场景标签与预览图](site-studies/2026-12-02-business/feishu-base/after.png) | 留整页 | 待核 | 整页参考 |
| [04 Apple 中国 · MacBook Air](site-studies/2026-12-02-business/apple-macbook-air/index.md) · 硬件产品介绍、外观选型 | [色样联动多角度产品图](site-studies/2026-12-02-business/apple-macbook-air/after.png) | 留整页 | 待核 | 整页参考 |

**飞书多维表格**

范围说明　整页参考，企业软件介绍页如何串联产品能力、业务场景和试用入口。

**Apple 中国 · MacBook Air**

范围说明　整页参考，硬件单品如何用大幅产品图和多角度外观展示组织介绍页。

### 公司管理系统

| 案例与场景 | 实测组件 | 风格选择 | 截图核验 | 选用范围 |
| --- | --- | --- | --- | --- |
| [05 OpenProject](site-studies/2026-12-02-business/openproject/index.md) · 研发项目管理／任务分派与跟踪 | [带生效条件计数的筛选按钮](site-studies/2026-12-02-business/openproject/after.png) | 专项保留 | 待核 | 限定专项 |
| [06 OrangeHRM](site-studies/2026-12-02-business/orangehrm/index.md) · 人事管理／员工查询 | [员工名册的可收起筛选区](site-studies/2026-12-02-business/orangehrm/after.png) | 专项保留 | 待核 | 限定专项 |
| [07 Snipe-IT](site-studies/2026-12-02-business/snipe-it/index.md) · 企业 IT／固定资产管理 | [固定资产摘要与可切换的流转记录](site-studies/2026-12-02-business/snipe-it/after.png) | 专项保留 | 待核 | 限定专项 |

**OpenProject**

范围说明　工作台方向之一。可回看项目的工作包列表、筛选区与详情视图。

用户原话

~~~
作为工作台的一种方向
~~~

**OrangeHRM**

范围说明　工作台方向之一。案例保留作参考，用户对整体完成度有保留。

用户原话

~~~
可作为工作台一种方向参考，但整体不是很完美
~~~

**Snipe-IT**

范围说明　资产管理系统专项。详情与流转记录是本次采样对象，用户给出总体好评。

用户原话

~~~
很好，
~~~

### 互联网工作台

| 案例与场景 | 实测组件 | 风格选择 | 截图核验 | 选用范围 |
| --- | --- | --- | --- | --- |
| [08 Gitee 码云 · OpenHarmony 工单](site-studies/2026-12-02-business/gitee-issues/index.md) · 研发协作 / 文档需求与缺陷分拣 | [工单列表的优先级筛选器](site-studies/2026-12-02-business/gitee-issues/after.png) | 留整页 | 待核 | 整页参考 |
| [09 Matomo · 网站分析报表](site-studies/2026-12-02-business/matomo-analytics/index.md) · 网站运营 / 查询流量与访问来源 | [报表全局日期选择器](site-studies/2026-12-02-business/matomo-analytics/after.png) | 留整页 | 待核 | 整页参考 |
| [10 Excalidraw · 团队白板](site-studies/2026-12-02-business/excalidraw-board/index.md) · 团队协作 / 梳理需求评审流程 | [选中对象后出现的属性面板与画布控制点](site-studies/2026-12-02-business/excalidraw-board/after.png) | 不采纳 | 待核 | 排除 |

**Gitee 码云 · OpenHarmony 工单**

范围说明　整页参考，研发协作中的公开工单列表、筛选入口与工单详情。

**Matomo · 网站分析报表**

范围说明　整页参考，网站运营工作台的报表总览、日期选择和访问日志。

**Excalidraw · 团队白板**

范围说明　本次白板案例不采纳。
