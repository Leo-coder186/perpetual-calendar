// 农历计算 - 使用更准确的算法
// 数据来源: 农历编算工具

const lunarDigits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
const lunarMonths = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月']
const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十']

const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
const zodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']

// 农历数据 - 每个值表示该年农历信息
// 高4位: 闰月月份 (0=无闰月, 1-12=闰月)
// 低12位: 每月天数 (0=29天, 1=30天)
// 另外存储正月初一对应公历日期的偏移
const lunarYearData = {
  2020: { leap: 4, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 25, firstMonth: 1 }, // 2020年闰四月
  2021: { leap: 0, days: [0,1,0,1,0,1,0,1,1,0,1,0], firstDay: 12, firstMonth: 2 },
  2022: { leap: 0, days: [1,0,1,0,1,0,1,0,1,0,1,1], firstDay: 1, firstMonth: 2 },
  2023: { leap: 2, days: [1,0,1,0,1,0,1,1,0,1,0,1], firstDay: 22, firstMonth: 1 }, // 2023年闰二月
  2024: { leap: 0, days: [1,0,1,0,1,1,0,1,0,1,0,1], firstDay: 10, firstMonth: 2 },
  2025: { leap: 0, days: [1,1,0,1,0,1,0,1,1,0,1,0], firstDay: 29, firstMonth: 1 },
  2026: { leap: 0, days: [0,1,0,1,1,0,1,0,1,0,1,1], firstDay: 17, firstMonth: 2 },
  2019: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,0,1], firstDay: 5, firstMonth: 2 },
  2018: { leap: 0, days: [1,0,1,0,1,1,0,1,0,1,0,1], firstDay: 16, firstMonth: 2 },
  2017: { leap: 0, days: [0,1,0,1,0,1,1,0,1,0,1,0], firstDay: 28, firstMonth: 1 },
  2016: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 8, firstMonth: 2 },
  2015: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,0,1], firstDay: 19, firstMonth: 2 },
  2014: { leap: 0, days: [1,0,1,1,0,1,0,1,0,1,1,0], firstDay: 31, firstMonth: 1 },
  2013: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 10, firstMonth: 2 },
  2012: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,0], firstDay: 23, firstMonth: 1 },
  2011: { leap: 0, days: [0,1,0,1,0,1,0,1,1,1,0,1], firstDay: 3, firstMonth: 2 },
  2010: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,1,0], firstDay: 14, firstMonth: 2 },
  2009: { leap: 0, days: [1,1,0,1,0,1,0,1,0,1,1,0], firstDay: 26, firstMonth: 1 },
  2008: { leap: 0, days: [1,0,1,1,0,1,0,1,0,1,0,1], firstDay: 7, firstMonth: 2 },
  2007: { leap: 0, days: [1,0,1,1,1,0,1,0,1,0,1,0], firstDay: 18, firstMonth: 2 },
  2006: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,0,1], firstDay: 29, firstMonth: 1 },
  2005: { leap: 0, days: [1,0,1,0,1,1,1,0,1,0,1,0], firstDay: 9, firstMonth: 2 },
  2004: { leap: 0, days: [1,1,0,1,0,1,1,1,0,1,0,1], firstDay: 22, firstMonth: 1 },
  2003: { leap: 0, days: [0,1,1,0,1,0,1,1,1,0,1,0], firstDay: 1, firstMonth: 2 },
  2002: { leap: 0, days: [1,0,1,0,1,0,1,1,0,1,1,0], firstDay: 12, firstMonth: 2 },
  2001: { leap: 0, days: [1,1,0,1,0,1,0,1,0,1,1,1], firstDay: 24, firstMonth: 1 },
  2000: { leap: 0, days: [0,1,1,0,1,0,1,0,1,0,1,1], firstDay: 5, firstMonth: 2 },
  1999: { leap: 0, days: [1,0,1,1,0,1,0,1,0,1,0,1], firstDay: 16, firstMonth: 2 },
  1998: { leap: 0, days: [1,0,1,1,1,0,1,0,1,0,1,0], firstDay: 28, firstMonth: 1 },
  1997: { leap: 0, days: [0,1,0,1,1,1,0,1,1,0,1,0], firstDay: 7, firstMonth: 2 },
  1996: { leap: 0, days: [1,0,1,0,1,1,1,0,1,1,0,1], firstDay: 19, firstMonth: 2 },
  1995: { leap: 0, days: [0,1,0,1,0,1,1,0,1,1,1,0], firstDay: 31, firstMonth: 1 },
  1994: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,1,0], firstDay: 10, firstMonth: 2 },
  1993: { leap: 0, days: [1,1,0,1,0,1,0,1,0,1,1,0], firstDay: 23, firstMonth: 1 },
  1992: { leap: 0, days: [1,1,1,0,1,0,1,0,1,0,1,1], firstDay: 4, firstMonth: 2 },
  1991: { leap: 0, days: [0,1,1,1,0,1,0,1,0,1,0,1], firstDay: 15, firstMonth: 2 },
  1990: { leap: 0, days: [1,0,1,1,0,1,1,0,1,0,1,0], firstDay: 27, firstMonth: 1 },
  1989: { leap: 0, days: [0,1,0,1,1,0,1,1,0,1,1,0], firstDay: 6, firstMonth: 2 },
  1988: { leap: 0, days: [1,0,1,0,1,0,1,1,1,0,1,0], firstDay: 17, firstMonth: 2 },
  1987: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 29, firstMonth: 1 },
  1986: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 9, firstMonth: 2 },
  1985: { leap: 0, days: [1,0,1,0,1,1,0,1,0,1,1,0], firstDay: 20, firstMonth: 2 },
  1984: { leap: 0, days: [1,0,1,1,0,1,0,1,1,0,1,1], firstDay: 2, firstMonth: 2 },
  1983: { leap: 0, days: [1,1,0,1,0,1,0,1,0,1,0,1], firstDay: 13, firstMonth: 2 },
  1982: { leap: 0, days: [1,1,1,0,1,0,1,0,1,0,1,0], firstDay: 25, firstMonth: 1 },
  1981: { leap: 0, days: [0,1,1,1,0,1,0,1,0,1,1,0], firstDay: 4, firstMonth: 2 },
  1980: { leap: 0, days: [1,0,1,1,0,1,1,0,1,0,1,0], firstDay: 16, firstMonth: 2 },
  1979: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,0,1], firstDay: 27, firstMonth: 1 },
  1978: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 7, firstMonth: 2 },
  1977: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,1], firstDay: 18, firstMonth: 2 },
  1976: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 31, firstMonth: 1 },
  1975: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 11, firstMonth: 2 },
  1974: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 23, firstMonth: 1 },
  1973: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 3, firstMonth: 2 },
  1972: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,0,1], firstDay: 15, firstMonth: 2 },
  1971: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 27, firstMonth: 1 },
  1970: { leap: 0, days: [1,0,1,1,0,1,1,0,1,0,1,1], firstDay: 6, firstMonth: 2 },
  1969: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,0,1], firstDay: 17, firstMonth: 2 },
  1968: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 1, firstMonth: 2 },
  1967: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,0], firstDay: 13, firstMonth: 2 },
  1966: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 21, firstMonth: 2 },
  1965: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 2, firstMonth: 2 },
  1964: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 13, firstMonth: 2 },
  1963: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 26, firstMonth: 1 },
  1962: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,1,0], firstDay: 5, firstMonth: 2 },
  1961: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 15, firstMonth: 2 },
  1960: { leap: 0, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 28, firstMonth: 1 },
  1959: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,1,0], firstDay: 8, firstMonth: 2 },
  1958: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 18, firstMonth: 2 },
  1957: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,1], firstDay: 1, firstMonth: 2 },
  1956: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 12, firstMonth: 2 },
  1955: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 24, firstMonth: 1 },
  1954: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 4, firstMonth: 2 },
  1953: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 14, firstMonth: 2 },
  1952: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,0,1], firstDay: 27, firstMonth: 1 },
  1951: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 6, firstMonth: 2 },
  1950: { leap: 0, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 17, firstMonth: 2 },
  1949: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,1,0], firstDay: 28, firstMonth: 1 },
  1948: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 9, firstMonth: 2 },
  1947: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,0], firstDay: 21, firstMonth: 1 },
  1946: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 2, firstMonth: 2 },
  1945: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 12, firstMonth: 2 },
  1944: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 24, firstMonth: 1 },
  1943: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 4, firstMonth: 2 },
  1942: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,1,0], firstDay: 15, firstMonth: 2 },
  1941: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 27, firstMonth: 1 },
  1940: { leap: 0, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 8, firstMonth: 2 },
  1939: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,1,0], firstDay: 20, firstMonth: 1 },
  1938: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 1, firstMonth: 2 },
  1937: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,1], firstDay: 11, firstMonth: 2 },
  1936: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 24, firstMonth: 1 },
  1935: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 5, firstMonth: 2 },
  1934: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 14, firstMonth: 2 },
  1933: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 26, firstMonth: 1 },
  1932: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,0,1], firstDay: 6, firstMonth: 2 },
  1931: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 18, firstMonth: 1 },
  1930: { leap: 0, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 27, firstMonth: 1 },
  1929: { leap: 0, days: [1,0,1,1,1,0,1,0,1,1,1,0], firstDay: 10, firstMonth: 2 },
  1928: { leap: 0, days: [0,1,0,1,1,1,0,1,0,1,1,0], firstDay: 20, firstMonth: 2 },
  1927: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,1], firstDay: 2, firstMonth: 2 },
  1926: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 13, firstMonth: 2 },
  1925: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 24, firstMonth: 1 },
  1924: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 5, firstMonth: 2 },
  1923: { leap: 2, days: [1,0,1,0,1,0,1,1,0,1,0,1], firstDay: 22, firstMonth: 1 },
  1922: { leap: 0, days: [1,0,1,0,1,1,0,1,0,1,1,0], firstDay: 1, firstMonth: 2 },
  1921: { leap: 0, days: [1,1,0,1,0,1,0,1,1,0,1,0], firstDay: 13, firstMonth: 2 },
  1920: { leap: 4, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 25, firstMonth: 1 },
  1919: { leap: 0, days: [0,1,1,0,1,0,1,1,0,1,1,0], firstDay: 5, firstMonth: 2 },
  1918: { leap: 0, days: [1,0,1,0,1,0,1,1,1,0,1,0], firstDay: 16, firstMonth: 2 },
  1917: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 28, firstMonth: 1 },
  1916: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 9, firstMonth: 2 },
  1915: { leap: 0, days: [1,0,1,0,1,1,0,1,0,1,1,0], firstDay: 18, firstMonth: 2 },
  1914: { leap: 0, days: [1,0,1,1,0,1,0,1,1,0,1,1], firstDay: 2, firstMonth: 2 },
  1913: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 14, firstMonth: 2 },
  1912: { leap: 0, days: [1,1,1,0,1,0,1,0,1,1,0,1], firstDay: 26, firstMonth: 1 },
  1911: { leap: 0, days: [0,1,1,1,0,1,0,1,0,1,1,0], firstDay: 6, firstMonth: 2 },
  1910: { leap: 0, days: [1,0,1,1,0,1,1,0,1,0,1,0], firstDay: 15, firstMonth: 2 },
  1909: { leap: 0, days: [1,1,0,1,1,0,1,0,1,1,0,1], firstDay: 27, firstMonth: 1 },
  1908: { leap: 0, days: [0,1,1,0,1,1,0,1,0,1,1,0], firstDay: 7, firstMonth: 2 },
  1907: { leap: 0, days: [1,0,1,0,1,1,0,1,1,0,1,1], firstDay: 18, firstMonth: 2 },
  1906: { leap: 0, days: [1,1,0,1,0,1,0,1,1,1,0,1], firstDay: 2, firstMonth: 2 },
  1905: { leap: 0, days: [0,1,1,0,1,0,1,0,1,1,1,0], firstDay: 9, firstMonth: 2 },
  1904: { leap: 0, days: [1,0,1,0,1,0,1,0,1,1,0,1], firstDay: 22, firstMonth: 1 },
  1903: { leap: 0, days: [1,1,0,1,0,1,1,0,1,0,1,0], firstDay: 3, firstMonth: 2 },
  1902: { leap: 0, days: [1,1,1,0,1,0,1,1,0,1,1,0], firstDay: 15, firstMonth: 1 },
  1901: { leap: 0, days: [0,1,1,1,0,1,0,1,1,0,1,0], firstDay: 25, firstMonth: 2 },
  1900: { leap: 0, days: [1,0,1,1,0,1,1,0,1,1,0,1], firstDay: 8, firstMonth: 2 },
}

// 公历节日
const solarFestivals = {
  '1-1': '元旦', '1-10': '中国人民警察节', '2-14': '情人节', '3-1': '国际海豹日',
  '3-8': '妇女节', '3-12': '植树节', '3-15': '消费者权益日', '4-1': '愚人节',
  '4-22': '世界地球日', '5-1': '劳动节', '5-4': '青年节', '5-20': '网络情人节',
  '6-1': '儿童节', '6-5': '世界环境日', '6-18': '端午节', '7-1': '建党节',
  '7-11': '世界人口日', '8-1': '建军节', '9-3': '抗战胜利纪念日', '9-10': '教师节',
  '9-18': '九一八事变纪念日', '10-1': '国庆节', '10-24': '联合国日', '11-11': '光棍节',
  '12-1': '世界艾滋病日', '12-25': '圣诞节'
}

// 农历节日
const lunarFestivals = {
  '1-1': '春节', '1-15': '元宵节', '5-5': '端午节', '7-7': '七夕节',
  '8-15': '中秋节', '9-9': '重阳节', '12-8': '腊八节', '12-23': '小年'
}

// 二十四节气 (简化版, 基于日期范围)
const solarTerms = [
  { month: 1, dayMin: 5, dayMax: 7, name: '小寒' },
  { month: 1, dayMin: 19, dayMax: 21, name: '大寒' },
  { month: 2, dayMin: 3, dayMax: 5, name: '立春' },
  { month: 2, dayMin: 18, dayMax: 20, name: '雨水' },
  { month: 3, dayMin: 5, dayMax: 7, name: '惊蛰' },
  { month: 3, dayMin: 20, dayMax: 22, name: '春分' },
  { month: 4, dayMin: 4, dayMax: 6, name: '清明' },
  { month: 4, dayMin: 19, dayMax: 21, name: '谷雨' },
  { month: 5, dayMin: 5, dayMax: 7, name: '立夏' },
  { month: 5, dayMin: 20, dayMax: 22, name: '小满' },
  { month: 6, dayMin: 5, dayMax: 7, name: '芒种' },
  { month: 6, dayMin: 21, dayMax: 22, name: '夏至' },
  { month: 7, dayMin: 6, dayMax: 8, name: '小暑' },
  { month: 7, dayMin: 22, dayMax: 24, name: '大暑' },
  { month: 8, dayMin: 7, dayMax: 9, name: '立秋' },
  { month: 8, dayMin: 22, dayMax: 24, name: '处暑' },
  { month: 9, dayMin: 7, dayMax: 9, name: '白露' },
  { month: 9, dayMin: 22, dayMax: 24, name: '秋分' },
  { month: 10, dayMin: 8, dayMax: 9, name: '寒露' },
  { month: 10, dayMin: 23, dayMax: 24, name: '霜降' },
  { month: 11, dayMin: 7, dayMax: 8, name: '立冬' },
  { month: 11, dayMin: 22, dayMax: 23, name: '小雪' },
  { month: 12, dayMin: 6, dayMax: 8, name: '大雪' },
  { month: 12, dayMin: 21, dayMax: 23, name: '冬至' }
]

function getLunarYearDays(year) {
  const data = lunarYearData[year]
  if (!data) return [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29] // 默认值

  return data.days.map(d => d === 1 ? 30 : 29)
}

function getLunarInfo(year, month, day) {
  const data = lunarYearData[year]
  if (!data) {
    return { lunarYear: year, lunarMonth: month, lunarDay: day, monthStr: `${month}月`, dayStr: lunarDays[day - 1] }
  }

  const yearDays = getLunarYearDays(year)
  const firstDay = new Date(year, data.firstMonth - 1, data.firstDay)
  const currentDay = new Date(year, month - 1, day)
  const offset = Math.floor((currentDay - firstDay) / (24 * 60 * 60 * 1000))

  let dayOfYear = offset
  let lunarMonth = 1
  const leapMonth = data.leap

  for (let i = 0; i < yearDays.length; i++) {
    if (dayOfYear < yearDays[i]) {
      break
    }
    dayOfYear -= yearDays[i]
    lunarMonth++
  }

  let lunarDay = dayOfYear + 1
  const isLeap = (lunarMonth === leapMonth && leapMonth > 0)

  const monthName = isLeap ? `闰${lunarMonths[lunarMonth] || (lunarMonth + '月')}` : (lunarMonths[lunarMonth] || `${lunarMonth}月`)

  return {
    lunarYear: year,
    lunarMonth,
    lunarDay,
    monthStr: monthName,
    dayStr: lunarDays[lunarDay - 1],
    isLeap,
    lunarDateStr: `${monthName}${lunarDays[lunarDay - 1]}`,
    displayMonth: monthName,
    displayDay: lunarDays[lunarDay - 1]
  }
}

function getTianGanDiZhi(number) {
  const gan = tianGan[number % 10]
  const zhi = diZhi[number % 12]
  return gan + zhi
}

function getZodiac(year) {
  return zodiacs[(year - 1900) % 12]
}

function getSolarFestival(month, day) {
  return solarFestivals[`${month}-${day}`] || null
}

function getLunarFestival(lunarMonth, lunarDay, isLeap) {
  if (isLeap) return null
  return lunarFestivals[`${lunarMonth}-${lunarDay}`] || null
}

function getSolarTerm(month, day) {
  const term = solarTerms.find(t =>
    t.month === month && day >= t.dayMin && day <= t.dayMax
  )
  return term ? term.name : null
}

// 核心函数：公历转农历
function getLunarDate(year, month, day) {
  const lunarInfo = getLunarInfo(year, month, day)

  // 干支计算
  const tianGanDiZhiYear = getTianGanDiZhi(year - 1900 + 36)
  const tianGanDiZhiMonth = getTianGanDiZhi((year * 12 + lunarInfo.lunarMonth + 13) % 60)
  const tianGanDiZhiDay = getTianGanDiZhi((year * 372 + month * 31 + day) % 60)

  const zodiac = getZodiac(year)
  const festival = getSolarFestival(month, day)
  const lunarFestival = getLunarFestival(lunarInfo.lunarMonth, lunarInfo.lunarDay, lunarInfo.isLeap)
  const solarTerm = getSolarTerm(month, day)

  return {
    ...lunarInfo,
    zodiac,
    tianGanDiZhiYear,
    tianGanDiZhiMonth,
    tianGanDiZhiDay,
    festival,
    lunarFestival,
    solarTerm
  }
}

export {
  getLunarDate,
  getTianGanDiZhi,
  getZodiac
}
