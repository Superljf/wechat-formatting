import React, {Component} from "react";
import classnames from "classnames";

import "./PaneSplitter.css";

class PaneSplitter extends Component {
  handlePointerDown = (event) => {
    event.preventDefault();
    this.props.onDragStart(event);
  };

  render() {
    const {isDragging, onReset} = this.props;
    const className = classnames({
      "nice-pane-splitter": true,
      "is-dragging": isDragging,
    });
    return (
      <div
        className={className}
        role="separator"
        aria-orientation="vertical"
        aria-label="拖动调整分栏宽度"
        title="拖动调整宽度，双击恢复均分"
        onPointerDown={this.handlePointerDown}
        onDoubleClick={onReset}
      />
    );
  }
}

export default PaneSplitter;
