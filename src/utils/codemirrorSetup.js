import CodeMirror from "codemirror";
import "codemirror/addon/search/searchcursor";
import "codemirror/addon/display/placeholder";
import "codemirror/keymap/sublime";
import "codemirror/mode/meta";
import "codemirror/mode/xml/xml";
import "codemirror/mode/markdown/markdown";

// CodeMirror 模式文件在浏览器环境下依赖全局变量
if (typeof window !== "undefined") {
  window.CodeMirror = CodeMirror;
}

export default CodeMirror;
