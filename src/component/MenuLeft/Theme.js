import React from "react";
import {Menu, Dropdown} from "antd";
import {observer, inject} from "mobx-react";
import classnames from "classnames";

import {RIGHT_SYMBOL, TEMPLATE_NUM, MARKDOWN_THEME_ID, THEME_LIST, THEME_ORDER} from "../../utils/constant";
import {replaceStyle} from "../../utils/helper";
import ThemeConf from "./ThemeConf";
import TEMPLATE from "../../template/index";
import "./Theme.css";

const DRAG_THRESHOLD = 6;

// 按本地保存的顺序重排主题，新增主题追加到末尾
const applyThemeOrder = (themeList, orderIds) => {
  if (!orderIds || !orderIds.length) {
    return themeList;
  }
  const themeMap = {};
  themeList.forEach((item) => {
    themeMap[item.themeId] = item;
  });
  const ordered = [];
  orderIds.forEach((themeId) => {
    if (themeMap[themeId]) {
      ordered.push(themeMap[themeId]);
      delete themeMap[themeId];
    }
  });
  themeList.forEach((item) => {
    if (themeMap[item.themeId]) {
      ordered.push(item);
    }
  });
  return ordered;
};

const readThemeOrder = () => {
  try {
    const raw = window.localStorage.getItem(THEME_ORDER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

@inject("content")
@inject("navbar")
@observer
class Theme extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      menuVisible: false,
      draggingIndex: null,
      dragOverIndex: null,
    };
    this.dragState = null;
    this.ignoreClickUntil = 0;
  }

  componentDidMount = async () => {
    document.addEventListener("pointermove", this.handlePointerMove, {passive: false});
    document.addEventListener("pointerup", this.handlePointerUp);
    document.addEventListener("pointercancel", this.handlePointerUp);

    const defaultList = [{themeId: "normal", name: "默认主题", css: TEMPLATE.normal}, ...ThemeConf];
    const themeList = applyThemeOrder(defaultList, readThemeOrder());
    // 先记下旧列表，避免新增主题或调整顺序后，原来选中的主题序号错位
    const oldThemeListRaw = window.localStorage.getItem(THEME_LIST);
    this.props.content.setThemeList(themeList);

    let templateNum = parseInt(window.localStorage.getItem(TEMPLATE_NUM), 10);
    if (oldThemeListRaw) {
      try {
        const oldThemeList = JSON.parse(oldThemeListRaw);
        const oldTheme = oldThemeList[templateNum];
        if (oldTheme) {
          const mappedNum = themeList.findIndex(
            (item) => item.themeId === oldTheme.themeId || item.name === oldTheme.name,
          );
          if (mappedNum >= 0) {
            templateNum = mappedNum;
            this.props.navbar.setTemplateNum(mappedNum);
          } else {
            templateNum = 0;
            this.props.navbar.setTemplateNum(0);
          }
        }
      } catch (e) {
        console.log(e);
      }
    }
    if (!themeList[templateNum]) {
      templateNum = 0;
      this.props.navbar.setTemplateNum(0);
    }

    const currentTheme = themeList[templateNum];
    const style = currentTheme && currentTheme.css ? currentTheme.css : TEMPLATE.normal;
    this.props.content.setStyle(style);
    replaceStyle(MARKDOWN_THEME_ID, style);
  };

  componentWillUnmount() {
    document.removeEventListener("pointermove", this.handlePointerMove);
    document.removeEventListener("pointerup", this.handlePointerUp);
    document.removeEventListener("pointercancel", this.handlePointerUp);
  }

  shouldIgnoreClick = () => Date.now() < this.ignoreClickUntil;

  changeTemplate = (item) => {
    if (this.shouldIgnoreClick()) {
      return;
    }
    const index = parseInt(item.key, 10);
    const {css} = this.props.content.themeList[index];
    this.props.navbar.setTemplateNum(index);
    this.props.content.setStyle(css);
  };

  handleVisibleChange = (visible) => {
    // 拖动排序时保持下拉打开，方便继续调整
    if (!visible && this.dragState) {
      return;
    }
    if (!visible && this.shouldIgnoreClick()) {
      this.setState({menuVisible: true});
      return;
    }
    this.setState({menuVisible: visible});
  };

  getThemeIndexFromPoint = (x, y) => {
    const node = document.elementFromPoint(x, y);
    if (!node || !node.closest) {
      return null;
    }
    const item = node.closest("[data-theme-index]");
    if (!item) {
      return null;
    }
    const index = parseInt(item.getAttribute("data-theme-index"), 10);
    return Number.isNaN(index) ? null : index;
  };

  handlePointerDown = (index, event) => {
    if (event.button != null && event.button !== 0) {
      return;
    }
    this.dragState = {
      from: index,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
    };
  };

  handlePointerMove = (event) => {
    if (!this.dragState) {
      return;
    }
    const dx = event.clientX - this.dragState.startX;
    const dy = event.clientY - this.dragState.startY;
    if (!this.dragState.dragging && Math.sqrt(dx * dx + dy * dy) < DRAG_THRESHOLD) {
      return;
    }
    this.dragState.dragging = true;
    event.preventDefault();
    const dragOverIndex = this.getThemeIndexFromPoint(event.clientX, event.clientY);
    this.setState({
      draggingIndex: this.dragState.from,
      dragOverIndex,
    });
  };

  handlePointerUp = (event) => {
    if (!this.dragState) {
      return;
    }
    const {from, dragging} = this.dragState;
    const to = this.getThemeIndexFromPoint(event.clientX, event.clientY);
    this.dragState = null;
    this.setState({
      draggingIndex: null,
      dragOverIndex: null,
    });
    if (dragging) {
      // 拖动结束后短时间内忽略 click，避免误选主题，也不挡住下一次正常点选
      this.ignoreClickUntil = Date.now() + 250;
      if (to != null && to !== from) {
        this.reorderThemes(from, to);
      }
    }
  };

  reorderThemes = (from, to) => {
    const themeList = this.props.content.themeList.slice();
    const currentTheme = themeList[this.props.navbar.templateNum];
    const currentId = currentTheme && currentTheme.themeId;
    const [moved] = themeList.splice(from, 1);
    themeList.splice(to, 0, moved);
    this.props.content.setThemeList(themeList);
    window.localStorage.setItem(THEME_ORDER, JSON.stringify(themeList.map((item) => item.themeId)));
    const nextNum = themeList.findIndex((item) => item.themeId === currentId);
    if (nextNum >= 0) {
      this.props.navbar.setTemplateNum(nextNum);
    }
  };

  render() {
    const {templateNum} = this.props.navbar;
    const {themeList} = this.props.content;
    const {menuVisible, draggingIndex, dragOverIndex} = this.state;

    const mdMenu = (
      <Menu onClick={this.changeTemplate}>
        {themeList.map((option, index) => (
          <Menu.Item key={index}>
            <div
              id={`nice-menu-theme-${option.themeId}`}
              data-theme-index={index}
              className={classnames("nice-themeselect-theme-item", {
                "nice-themeselect-theme-item-dragging": draggingIndex === index,
                "nice-themeselect-theme-item-over": dragOverIndex === index && draggingIndex !== index,
              })}
              onPointerDown={(event) => this.handlePointerDown(index, event)}
            >
              <span>
                <span className="nice-themeselect-theme-item-flag">
                  {templateNum === index && <span>{RIGHT_SYMBOL}</span>}
                </span>
                <span className="nice-themeselect-theme-item-name">{option.name}</span>
                {option.isNew && <span className="nice-themeselect-theme-item-new">new</span>}
              </span>
            </div>
          </Menu.Item>
        ))}
      </Menu>
    );
    const currentTheme = (themeList[templateNum] && themeList[templateNum].name) || "主题";
    return (
      <Dropdown
        overlay={mdMenu}
        trigger={["click"]}
        overlayClassName="nice-overlay nice-overlay-theme"
        placement="bottomRight"
        visible={menuVisible}
        onVisibleChange={this.handleVisibleChange}
      >
        <a id="nice-menu-theme" className="nice-menu-link nice-menu-select" href="#">
          <span className="nice-menu-select-label">{currentTheme}</span>
        </a>
      </Dropdown>
    );
  }
}

export default Theme;
