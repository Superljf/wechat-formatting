import React, {Component} from "react";
import {observer, inject} from "mobx-react";
import classnames from "classnames";

import "./MobilePaneBar.css";

@inject("view")
@observer
class MobilePaneBar extends Component {
  showEdit = () => {
    this.props.view.setMobilePane("edit");
    this.props.onPaneChange && this.props.onPaneChange("edit");
  };

  showPreview = () => {
    this.props.view.setMobilePane("preview");
    this.props.onPaneChange && this.props.onPaneChange("preview");
  };

  render() {
    const {mobilePane} = this.props.view;
    return (
      <nav className="nice-mobile-pane-bar" aria-label="编辑和预览切换">
        <button
          type="button"
          className={classnames("nice-mobile-pane-btn", {"is-active": mobilePane === "edit"})}
          onClick={this.showEdit}
        >
          编辑
        </button>
        <button
          type="button"
          className={classnames("nice-mobile-pane-btn", {"is-active": mobilePane === "preview"})}
          onClick={this.showPreview}
        >
          预览
        </button>
      </nav>
    );
  }
}

export default MobilePaneBar;
