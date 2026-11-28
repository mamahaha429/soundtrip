// 当前语言（供 utils 里的日期格式化等非 React 代码读取）
let current = 'zh'

export const getLocale = () => current
export const setLocale = (l) => {
  current = l === 'en' ? 'en' : 'zh'
}
