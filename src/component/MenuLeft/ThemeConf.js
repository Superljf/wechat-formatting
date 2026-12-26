import graphite from "../../template/markdown/graphite";
import ocean from "../../template/markdown/ocean";
import pine from "../../template/markdown/pine";
import slate from "../../template/markdown/slate";
import clay from "../../template/markdown/clay";
import paper from "../../template/markdown/paper";
import guofeng from "../../template/markdown/guofeng";
import ouhe from "../../template/markdown/ouhe";
import dunhuang from "../../template/markdown/dunhuang";
import qinghua from "../../template/markdown/qinghua";
import jianzhi from "../../template/markdown/jianzhi";
import zhujian from "../../template/markdown/zhujian";
import yuefenpai from "../../template/markdown/yuefenpai";
import beitie from "../../template/markdown/beitie";
import ruyao from "../../template/markdown/ruyao";
import songban from "../../template/markdown/songban";
import diancha from "../../template/markdown/diancha";
import jiangshan from "../../template/markdown/jiangshan";

export default [
  {
    themeId: "11",
    coinItemId: null,
    name: "山吹",
    cover: "",
    css:
      '/*自定义样式，实时生效*/\n#nice {\n}\n\n#nice p {\n\tmargin: 0 0 20px;\n\tpadding: 0;\n\tline-height: 1.8em;\n\tcolor: #3a3a3a;\n}\n\n/* 一级标题 */\n#nice h1 {\n  font-size: 16px;\n\tline-height: 1.1em;\n\tpadding-top: 16px;\n  padding-bottom: 10px;\n  margin-bottom: 4px;\n  border-bottom: 1px solid #c99833;\n}\n/* 一级标题内容 */\n#nice h1 .content {\n  color: #515151;\n  font-weight: 700;\n}\n\n#nice h2, h3, h4, h5, h6 {\n line-height: 1.5em;\n margin-top: 2.2em;\n margin-bottom: 4px;\n}\n\n/* 一级标题修饰 请参考有实例的主题 */\n#nice h1:after {}\n\n/* 二级标题 */\n#nice h2 {\n margin-bottom: 35px;\n}\n\n/* 二级标题内容 */\n\n#nice h2 .content {\n  display: inline-block;\n  font-weight: bold;\n  background: linear-gradient(#fff 60%, #ffb11b 40%);\n  color: #515151;\n  padding: 2px 13px 2px;\n  margin-right: 3px;\n  height: 50%;\n}\n\n/* 二级标题修饰 请参考有实例的主题 */\n#nice h2:after {}\n\n/* 三级标题 */\n#nice h3 {\n  line-height: 1.4;\n  padding-top: 10px;\n  margin: 10px 0 5px;\n}\n\n/* 三级标题内容 */\n#nice h3 .content {\n  color: #515151;\n  font-weight: 700;\n font-size: 1.0em;\n  padding-left: 20px;\n  border-left: 3px solid #f9bf45;\n}\n\n/* 三级标题修饰 请参考有实例的主题 */\n#nice h3:after {}\n\n/* 引用\n* 左边缘颜色 border-left-color: black;\n* 背景色 background: gray;\n*/\n#nice .multiquote-1 {\n  border-left-color: #ffb11b;\n background: #fff5e3;\n}\n\n/* 引用文字 */\n#nice .multiquote-1 p {\n  color: #595959;\n}\n\n/* 链接 */\n#nice a {\n  border: none;\n  text-decoration: none;\n  color: #dda52d;\n}\n\n#nice a:hover {\n  color: #f9bf45;\n  text-decoration: underline;\n}\n\n/* 无序列表整体样式\n * list-style-type: square|circle|disc;\n */\n#nice ul {\n}\n\n/* 有序列表整体样式\n * list-style-type: upper-roman|lower-greek|lower-alpha;\n */\n#nice ol {\n}\n\n/* 列表内容，不要设置li\n */\n#nice li section {\n}\n\n/* 加粗 */\n#nice strong {}\n\n/* 斜体 */\n#nice em {}\n\n/* 加粗斜体 */\n#nice em strong {}\n\n/* 删除线 */\n#nice del {\n  color: #d19826;\n}\n\n/* 分隔线\n* 粗细、样式和颜色\n* border-top: 1px solid #3e3e3e;\n*/\n#nice hr {\n  border-top: 1px solid #f9bf45;\n  margin: 20px 0px;\n}\n\n/* 图片\n* 宽度 width: 80%;\n* 居中 margin: 0 auto;\n* 居左 margin: 0 0;\n*/\n#nice img {\n  width: 100%;\n border-radius: 5px;\n display: block;\n margin-bottom: 15px;\n height: auto;\n}\n\n/* 图片描述文字 */\n#nice figcaption {\n  color: #dda52d;\n  font-size: 14px;\n}\n\n/* 行内代码 */\n#nice p code, #nice li code {\n  color: #9b6e23;\n  background-color: #fff5e3;\n  padding: 3px;\n  margin: 3px;\n}\n\n/* 非微信代码块\n * 代码块不换行 display: -webkit-box !important;\n * 代码块换行 display: block;\n */\n#nice pre code {}\n\n/*\n * 表格内的单元格\n * 字体大小 font-size: 16px;\n * 边框 border: 1px solid #ccc;\n * 内边距 padding: 5px 10px;\n */\n#nice table tr th,\n#nice table tr td {\n  text-align: center;\n}\n\n/* 脚注文字 */\n#nice .footnote-word {\n  color: #ffb11b;\n  padding: 3px;\n}\n\n/* 脚注上标 */\n#nice .footnote-ref {\n  color: #dda52d;\n  margin: 2px;\n  padding: 3px;\n}\n\n/* "参考资料"四个字 \n * 内容 content: "参考资料";\n */\n#nice .footnotes-sep:before {\n  margin: 30px 0px 15px 0px;\n  font-weight: 800;\n}\n\n\n/* 参考资料编号 */\n#nice .footnote-num {\n}\n\n/* 参考资料文字 */\n#nice .footnote-item p { \n}\n\n/* 参考资料解释 */\n#nice .footnote-item p em {\n}\n\n/* 行间公式\n * 最大宽度 max-width: 300% !important;\n */\n#nice .block-equation svg {\n}\n\n/* 行内公式\n */\n#nice .inline-equation svg {  \n}\n\n/* 滑动图片\n */\n#nice .imageflow-img {\n  display: inline-block;\n  width:100%;\n  margin-bottom: 0;\n}',
    article: "",
    html: null,
    exampleHtml: null,
    authorId: null,
    authorName: "",
    authorEmail: null,
    description: "",
    sort: null,
    checked: true,
    userThemeId: 57684,
    userThemeType: 0,
    fixThemeId: null,
    price: null,
    tmpPrice: null,
    isPublic: true,
    createTime: "2020-04-04T12:14:53.000+0800",
    updateTime: "2020-11-21T23:11:44.000+0800",
  },
  {
    themeId: "6",
    coinItemId: null,
    name: "红绯",
    cover: "",
    css:
      '/*自定义样式，实时生效*/\n\n/* 全局属性\n * 页边距 padding:30px;\n * 全文字体 font-family:ptima-Regular;\n * 英文换行 word-break:break-all;\n */\n#nice {\n    font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;\n    padding: 5px;\n    font-size: 15px;\n    color: #353535;\n    word-spacing: 0.8px;\n    letter-spacing: 0.8px;\n    border-radius: 16px;\n}\n\n/* 段落，下方未标注标签参数均同此处\n   * 上边距 margin-top:5px;\n   * 下边距 margin-bottom:5px;\n   * 行高 line-height:26px;\n   * 词间距 word-spacing:3px;\n   * 字间距 letter-spacing:3px;\n   * 对齐 text-align:left;\n   * 颜色 color:#3e3e3e;\n   * 字体大小 font-size:16px;\n   * 首行缩进 text-indent:2em;\n   */\n#nice p {\n    line-height: 1.75;\n    margin: 0.8em 0;\n    font-size: 15px;\n    color: #353535;\n}\n\n/* 一级标题 */\n#nice h1 {\n    border-top: 2px solid rgb(248, 57, 41);\n    text-align: center;\n    font-size: 16px;\n}\n\n/* 一级标题内容 */\n#nice h1 .content {\n    display: inline-block;\n    font-weight: normal;\n    background: rgb(248, 57, 41);\n    color: #ffffff;\n    padding: 3px 10px 1px;\n    border-radius: 0 0 13px 13px;\n}\n\n/* 一级标题修饰 请参考有实例的主题 */\n#nice h1:after {}\n\n/* 二级标题 */\n#nice h2 {\n    text-align: left;\n    margin: 20px 10px 0px 0px;\n}\n\n/* 二级标题内容 */\n#nice h2 .content {\n    font-size: 16px;\n    font-weight: 700;\n    color: #222;\n    display: inline-block;\n    padding-left: 10px;\n    border-left: 5px solid rgb(248, 57, 41);\n}\n\n/* 二级标题修饰 请参考有实例的主题 */\n#nice h2:after {}\n\n/* 三级标题 */\n#nice h3 {}\n\n/* 三级标题内容 */\n#nice h3 .content {\n    font-size: 16px;\n    color: #222;\n}\n\n/* 三级标题修饰 请参考有实例的主题 */\n#nice h3:after {}\n\n/* 无序列表整体样式\n   * list-style-type: square|circle|disc;\n   */\n#nice ul {\n    color: #f83929;\n    font-size: 15px;\n}\n\n/* 有序列表整体样式\n   * list-style-type: upper-roman|lower-greek|lower-alpha;\n   */\n#nice ol {\n    color: #f83929;\n    font-size: 15px;\n}\n\n/* 列表内容，不要设置li\n   */\n#nice li section {\n    color: #353535;\n}\n\n/* 引用\n   * 左边缘颜色 border-left-color:black;\n   * 背景色 background:gray;\n   */\n#nice .multiquote-1 {\n    font-style: normal;\n    border-left: none;\n    padding: 15px 10px;\n    line-height: 1.75;\n    border-radius: 13px;\n    color: #353535;\n    background: #f5f5f5;\n}\n\n#nice .multiquote-1:before {\n    content: "“";\n    display: block;\n    font-size: 2em;\n    color: rgb(248, 57, 41);\n    font-family: Arial, serif;\n    line-height: 1em;\n    font-weight: 700;\n}\n\n/* 引用文字 */\n#nice .multiquote-1 p {\n    color: #353535;\n    font-size: 15px;\n    margin: 0 10px;\n    display: block;\n}\n\n#nice .multiquote-1:after {\n    content: "”";\n    float: right;\n    display: block;\n    font-size: 2em;\n    color: rgb(248, 57, 41);\n    font-family: Arial, serif;\n    line-height: 1em;\n    font-weight: 700;\n}\n\n/* 链接 \n* border-bottom: 1px solid #009688;\n*/\n#nice a {\n    color: rgb(248, 57, 41);\n    font-weight: 400;\n    border-bottom: 1px solid rgb(248, 57, 41);\n\n}\n\n/* 加粗 */\n#nice strong {\n    font-weight: 700;\n    color: rgb(248, 57, 41);\n}\n\n/* 斜体 */\n#nice em {\n    color: rgb(248, 57, 41);\n}\n\n/* 加粗斜体 */\n#nice em strong {\n    color: rgb(248, 57, 41);\n}\n\n/* 删除线 */\n#nice del {}\n\n/* 分隔线\n   * 粗细、样式和颜色\n   * border-top:1px solid #3e3e3e;\n   */\n#nice hr {\n    height: 1px;\n    padding: 0;\n    border: none;\n    border-top: medium solidid #333;\n    text-align: center;\n    background-image: linear-gradient(to right, rgba(248, 57, 41, 0), rgba(248, 57, 41, 0.75), rgba(248, 57, 41, 0));\n}\n\n/* 图片\n   * 宽度 width:80%;\n   * 居中 margin:0 auto;\n   * 居左 margin:0 0;\n   */\n#nice figure {\n    border-radius: 16px;\n    overflow: hidden;\n}\n\n#nice figure a img {\n    border-radius: 16px;\n    width: 100%;\n    max-width: 100%;\n}\n\n#nice img {\n    border-radius: 6px;\n    display: block;\n    margin: 20px auto;\n    max-width: 95%;\n    object-fit: contain;\n}\n\n/* 图片描述文字 */\n#nice figcaption {\n    display: block;\n    font-size: 12px;\n}\n\n/* 行内代码 */\n#nice p code,\n#nice li code {\n    color: rgb(271, 93, 108);\n}\n\n/* 非微信代码块\n   * 代码块不换行 display:-webkit-box !important;\n   * 代码块换行 display:block;\n   */\n#nice pre code {}\n\n/*\n   * 表格内的单元格\n   * 字体大小 font-size: 16px;\n   * 边框 border: 1px solid #ccc;\n   * 内边距 padding: 5px 10px;\n   */\n#nice table tr th,\n#nice table tr td {\n    font-size: 15px;\n    color: #645647;\n}\n\n#nice table tr th {\n    color: #353535;\n    background-color: #dbd9d8;\n}\n\n#nice .footnotes {\n    font-size: 15px;\n}\n\n/* 脚注文字 */\n#nice .footnote-word {\n    font-weight: normal;\n    color: #f83929;\n}\n\n/* 脚注上标 */\n#nice .footnote-ref {\n    font-weight: normal;\n    color: #f83929;\n}\n\n/*脚注链接样式*/\n#nice .footnote-item em {\n    font-size: 15px;\n    display: block;\n}\n\n/* "参考资料"四个字 \n  * 内容 content: "参考资料";\n  */\n#nice .footnotes-sep:before {\n    content: \'参考资料 \';\n    color: #f83929;\n    letter-spacing: 1px;\n    text-align: left;\n    display: block;\n    font-weight: 500;\n    padding-bottom: .1em;\n    border-bottom: 3px double #f83929;\n    font-size: 20px;\n}\n\n/* 参考资料编号 */\n#nice .footnote-num {\n    color: #f83929;\n}\n\n/* 参考资料文字 */\n#nice .footnote-item p {\n    font-weight: 400;\n    color: #f83929;\n}\n\n/* 参考资料解释 */\n#nice .footnote-item p em {\n    font-weight: 400;\n    font-size: 14px;\n    color: #353535;\n}\n\n/* 行间公式\n  * 最大宽度 max-width: 300% !important;\n  */\n#nice .block-equation svg {\n    color: #353535;\n}\n\n/* 行内公式\n  */\n#nice .inline-equation svg {\n    color: #353535;\n}\n\n/* 滑动图片\n   */\n#nice .imageflow-img {\n    display: inline-block;\n    width: 100%;\n    margin-bottom: 0;\n}',
    article: "",
    html: null,
    exampleHtml: null,
    authorId: null,
    authorName: "",
    authorEmail: null,
    description: "",
    sort: null,
    checked: true,
    userThemeId: 16968,
    userThemeType: 0,
    fixThemeId: null,
    price: null,
    tmpPrice: null,
    isPublic: true,
    createTime: "2020-04-04T12:14:19.000+0800",
    updateTime: "2020-11-21T23:11:44.000+0800",
  },
  {
    themeId: "ruyao",
    name: "汝窑",
    css: ruyao,
    isNew: true,
  },
  {
    themeId: "songban",
    name: "宋版",
    css: songban,
    isNew: true,
  },
  {
    themeId: "diancha",
    name: "点茶",
    css: diancha,
    isNew: true,
  },
  {
    themeId: "jiangshan",
    name: "江山",
    css: jiangshan,
    isNew: true,
  },
  {
    themeId: "guofeng",
    name: "国风",
    css: guofeng,
    isNew: true,
  },
  {
    themeId: "ouhe",
    name: "藕荷",
    css: ouhe,
    isNew: true,
  },
  {
    themeId: "dunhuang",
    name: "敦煌",
    css: dunhuang,
    isNew: true,
  },
  {
    themeId: "qinghua",
    name: "青花",
    css: qinghua,
    isNew: true,
  },
  {
    themeId: "jianzhi",
    name: "剪纸",
    css: jianzhi,
    isNew: true,
  },
  {
    themeId: "zhujian",
    name: "竹简",
    css: zhujian,
    isNew: true,
  },
  {
    themeId: "yuefenpai",
    name: "月份牌",
    css: yuefenpai,
    isNew: true,
  },
  {
    themeId: "beitie",
    name: "碑帖",
    css: beitie,
    isNew: true,
  },
  {
    themeId: "clay",
    name: "暖砂",
    css: clay,
    isNew: true,
  },
  {
    themeId: "graphite",
    name: "石墨",
    css: graphite,
    isNew: true,
  },
  {
    themeId: "ocean",
    name: "海蓝",
    css: ocean,
    isNew: true,
  },
  {
    themeId: "pine",
    name: "松绿",
    css: pine,
    isNew: true,
  },
  {
    themeId: "slate",
    name: "墨灰",
    css: slate,
    isNew: true,
  },
  {
    themeId: "paper",
    name: "素笺",
    css: paper,
    isNew: true,
  },
];
