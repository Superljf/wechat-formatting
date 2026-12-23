import {observable, action} from "mobx";
import {CONTENT, MARKDOWN_THEME_ID, BASIC_THEME_ID, STYLE_LABELS, THEME_LIST} from "../utils/constant";
import {replaceStyle, addStyleLabel} from "../utils/helper";
import TEMPLATE from "../template/index";

class Content {
  @observable content;

  @observable style;

  @observable themeList;

  @observable markdownEditor;

  @action
  setThemeList = (themeList) => {
    this.themeList = themeList;
    window.localStorage.setItem(THEME_LIST, JSON.stringify(themeList));
  };

  @action
  setMarkdownEditor = (markdownEditor) => {
    this.markdownEditor = markdownEditor;
  };

  @action
  setContent = (content) => {
    this.content = content;
    window.localStorage.setItem(CONTENT, content);
  };

  @action
  setStyle = (style) => {
    this.style = style;
    replaceStyle(MARKDOWN_THEME_ID, style);
  };
}

const store = new Content();

const normalizeContent = (text) => (text || "").replace(/\r\n/g, "\n");
export const isDefaultSample = (text) => {
  const normalized = normalizeContent(text);
  return (
    normalized === normalizeContent(TEMPLATE.content) ||
    (normalized.indexOf("请阅读下方文本熟悉工具使用方法") !== -1 && normalized.indexOf("demo-cover.svg") !== -1)
  );
};
const savedContent = window.localStorage.getItem(CONTENT);
// 旧版会写入默认示例，现在改为空白编辑器
if (savedContent == null || isDefaultSample(savedContent)) {
  window.localStorage.setItem(CONTENT, "");
}
if (!window.localStorage.getItem(THEME_LIST)) {
  window.localStorage.setItem(
    THEME_LIST,
    JSON.stringify([{themeId: "normal", name: "默认主题", css: TEMPLATE.normal}]),
  );
}

store.themeList = JSON.parse(window.localStorage.getItem(THEME_LIST));

// 在head中添加style标签
addStyleLabel(STYLE_LABELS);

// 初始化整体主题
replaceStyle(BASIC_THEME_ID, TEMPLATE.basic);

store.content = window.localStorage.getItem(CONTENT) || "";

export default store;
