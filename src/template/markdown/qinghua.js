export default `/* 青花：钴蓝与瓷白，取青花瓷盘沿与缠枝 */
#nice {
  counter-reset: qinghuah2;
  color: #243044;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #243044;
  font-size: 15px;
  line-height: 1.85;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #1e4d8c;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.12em;
}

#nice h1:before {
  content: "";
  display: block;
  width: 54px;
  height: 54px;
  margin: 0 auto 8px;
  border: 2px solid #1e4d8c;
  border-radius: 50%;
  box-shadow: inset 0 0 0 5px #ffffff, inset 0 0 0 7px #7ea0c9;
  background: #f4f8fc;
}

#nice h1 .content {
  display: inline;
  color: #1e4d8c;
}

#nice h1:after {
  content: "";
  display: block;
  width: 72px;
  height: 8px;
  margin: 10px auto 0;
  border-top: 2px solid #1e4d8c;
  border-bottom: 1px solid #7ea0c9;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #1e4d8c;
  font-size: 16px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: qinghuah2;
  content: counter(qinghuah2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 3px;
  color: #1e4d8c;
  border-bottom: 3px double #1e4d8c;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

#nice h2 .suffix {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-left: 8px;
  vertical-align: middle;
  border: 1px solid #1e4d8c;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px #ffffff, inset 0 0 0 3px #7ea0c9;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 8px;
  vertical-align: middle;
  border: 1px solid #1e4d8c;
  border-radius: 50%;
  background: #d6e4f2;
}

#nice h3 .content {
  display: inline-block;
  color: #1e4d8c;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #3d5f86;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #243044;
}

#nice li section {
  color: #243044;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: 1px solid #7ea0c9;
  background: #f4f8fc;
  color: #4d6278;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #4d6278;
}

#nice a {
  color: #1e4d8c;
  font-weight: 500;
  border-bottom: 1px solid #7ea0c9;
}

#nice strong {
  color: #1e4d8c;
  font-weight: 700;
}

#nice em {
  color: #3d5f86;
}

#nice hr {
  margin: 1.8em auto;
  width: 70%;
  border: none;
  border-top: 2px solid #1e4d8c;
  border-bottom: 1px solid #7ea0c9;
  height: 4px;
}

#nice p code,
#nice li code {
  color: #1e4d8c;
  background: #eef4fa;
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #7ea0c9;
  padding: 4px;
  background: #ffffff;
}

#nice figcaption {
  color: #6b7f94;
  font-size: 13px;
}

#nice table tr th {
  background: #1e4d8c;
  color: #ffffff;
  border-color: #7ea0c9;
}

#nice table tr td {
  color: #243044;
  border-color: #c5d5e6;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #1e4d8c;
}
`;
