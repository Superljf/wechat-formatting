import React, {Component} from "react";

import {copyJuejinHtml} from "../../../utils/converter";
import "../common.css";

class CopyJuejin extends Component {
  render() {
    return (
      <div id="nice-menu-copy-juejin" className="nice-menu-item" onClick={copyJuejinHtml}>
        <span>
          <span className="nice-menu-flag" />
          <span className="nice-menu-name">复制到掘金</span>
        </span>
      </div>
    );
  }
}

export default CopyJuejin;
