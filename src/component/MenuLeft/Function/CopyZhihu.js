import React, {Component} from "react";

import {copyZhihuHtml} from "../../../utils/converter";
import "../common.css";

class CopyZhihu extends Component {
  render() {
    return (
      <div id="nice-menu-copy-zhihu" className="nice-menu-item" onClick={copyZhihuHtml}>
        <span>
          <span className="nice-menu-flag" />
          <span className="nice-menu-name">复制到知乎</span>
        </span>
      </div>
    );
  }
}

export default CopyZhihu;
