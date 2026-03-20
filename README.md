万年历 Web 应用 — 实施计划
使用 Vue 3 + Vite + Pinia 构建一个精美的万年历 Web 应用，支持公历、农历、节气和节日显示。

项目架构
src/
├── main.js              # 入口：挂载 Pinia + App
├── style.css            # 全局样式（深色主题 + 玻璃拟态）
├── App.vue              # 根组件
├── utils/
│   └── lunar.js         # 农历计算核心算法
├── stores/
│   └── calendarStore.js # Pinia 状态管理
└── components/
    ├── CalendarHeader.vue  # 顶部导航
    ├── CalendarGrid.vue    # 月历网格
    ├── DayCell.vue         # 日期单元格
    └── DateDetail.vue      # 日期详情面板
已完成
 npx create-vite 初始化项目（
vue
 模板）
 安装 pinia 依赖
 配置 
index.html
（Noto Sans SC 字体 + SEO）
 配置 
main.js
（注册 Pinia）
Proposed Changes
核心工具库
[NEW] 
lunar.js
农历计算核心，纯 JavaScript 实现，包含：

农历数据表：1900–2100 年的农历编码数据（每年用一个 hex 值表示大小月分布和闰月信息）
公历转农历：根据公历日期计算农历年、月、日
天干地支：年/月/日的干支表示 + 生肖
二十四节气：基于精确天文算法计算节气日期
节日查询：
公历节日（元旦、劳动节、国庆节等）
农历节日（春节、元宵、端午、中秋等）
导出函数：getLunarDate(year, month, day) 返回完整的农历信息对象
状态管理
[NEW] 
calendarStore.js
Pinia Store，管理日历状态：

State	说明
currentYear	当前显示的年份
currentMonth	当前显示的月份 (1-12)
selectedDate	用户选中的日期
today	今天的日期
Actions	说明
prevMonth/nextMonth	前/后翻月
prevYear/nextYear	前/后翻年
goToday	回到今天
selectDate	选中某日
Getters	说明
calendarDays	当月日历网格数据（含前后月补位），每天附带农历信息
selectedDateInfo	选中日期的完整信息（公历、农历、干支、节气、节日）
组件
[NEW] 
CalendarHeader.vue
顶部导航栏，包含：

年月显示 + 左右箭头切换
「今天」快捷按钮
年份干支/生肖显示
动画过渡效果
[NEW] 
CalendarGrid.vue
月历网格，包含：

星期标题行（日~六）
6×7 日期网格，使用 DayCell 渲染
网格动画（月份切换时的淡入效果）
[NEW] 
DayCell.vue
单个日期格子：

上方显示公历日期
下方显示农历日期（节日/节气优先显示，红色高亮）
今日圆环高亮
选中态、非当月灰显
周末文字标红
[NEW] 
DateDetail.vue
右侧详情面板（点击日期后显示）：

公历日期大字显示
农历年月日 + 干支 + 生肖
节气信息
节日列表
玻璃拟态卡片效果
[MODIFY] 
App.vue
根组件布局：左侧日历 + 右侧详情面板

样式
[MODIFY] 
style.css
全局样式替换：

深色主题：深蓝/深灰背景 + 柔和文字
玻璃拟态：半透明卡片 + 模糊背景
渐变装饰：用渐变色圆作为背景装饰
平滑动画：hover、选中、月份切换过渡
响应式：手机端详情面板移至底部
Verification Plan
浏览器验证
运行 npm run dev，在浏览器中自动化验证以下功能：

页面加载 — 确认日历正确渲染，当月日期完整显示
今日高亮 — 确认今天（2026年3月20日）被正确高亮
农历显示 — 确认每日下方有农历文字
月份切换 — 点击左右箭头能正确切换月份
日期选择 — 点击某日后右侧显示详细信息
节气/节日 — 春节、中秋等日期应显示对应节日名
「今天」按钮 — 切换到其他月份后，点击「今天」回到当月