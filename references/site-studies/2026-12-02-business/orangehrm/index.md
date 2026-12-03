# 06　OrangeHRM

公司管理系统 · 2026 年 12 月 2 日桌面实拍 · 专项保留

官方公开人事管理演示。使用登录框上方公开展示的演示账号，进入 Dashboard 后选择 PIM → Employee List。

[实测页](https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList) · [访问入口](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login)

## 用户点评

- 风格选择　专项保留
- 截图核验　待核
- 选用范围　限定专项

范围说明　工作台方向之一。案例保留作参考，用户对整体完成度有保留。

用户原话

~~~
可作为工作台一种方向参考，但整体不是很完美
~~~

| 标签维度 | 内容 |
| --- | --- |
| 来源 | OrangeHRM、官方公开人事管理演示。使用登录框上方公开展示的演示账号，进入 Dashboard 后选择 PIM → Employee List。 |
| 场景 | 人事管理／员工查询 |
| 站点与页型 | 公司管理系统、人事后台／员工名册 |
| 组件 | 员工名册的可收起筛选区 |
| 视觉 | 橙色模块导航、双行筛选表单、浅灰表头 |
| 交互 | 点击折叠、表格上移、点击复原 |

## 页面和场景

左列按人事模块导航。员工名册把查询条件和表格分成上下两块，表头、结果数、行操作都与结果放在一起。



[页面全景](context.jpg)

登录后的 Dashboard 将待办、快速入口和人员分布放在独立模块。

[另一处实拍](overview.jpg)

[另一处实拍所在页](https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index)

## 员工名册的可收起筛选区

在 PIM → Employee List 点击 Employee Information 右端的上箭头；再点同一位置的下箭头。

- [操作前](before.png)　员工姓名、编号、雇用状态、主管等条件分两行；表格从屏幕下半部开始。
- [操作后](after.png)　条件和搜索按钮一起收起，标题条仍在；结果区上移，同一屏能看到更多员工。
- [恢复](restore.png)　再次展开后，原字段、当前员工范围选项和 Search 按钮回到原位。

## 适用条件

人事、供应商、设备台账需要多个查询条件时，可以在查找后收起整组条件，把高度让给结果。

字段很少的短列表无需额外折叠。若允许用户带条件收起，宜在标题旁提示当前生效的条件数量。

## 观察册问题

员工名册是否值得借用「筛选后收起、列表上移」这一个组件？

Microsoft Edge 158（桌面） · 1440 × 900，DPR 1
