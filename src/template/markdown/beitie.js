export default `/* 碑帖：墨色与界格，取碑额、朱丝栏与拓本 */
#nice {
  counter-reset: beitieh2;
  color: #222222;
  font-size: 15px;
  line-height: 1.9;
  letter-spacing: 0.06em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #222222;
  font-size: 15px;
  line-height: 1.9;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #111111;
}

#nice h1 {
  margin: 1.7em 0 1em;
  padding: 12px 8px 10px;
  text-align: center;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.22em;
  border-top: 5px solid #111111;
  border-bottom: 1px solid #111111;
}

#nice h1 .content {
  display: inline;
  color: #111111;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  min-width: 24px;
  height: 24px;
  margin-right: 8px;
  line-height: 22px;
  text-align: center;
  vertical-align: middle;
  color: #111111;
  border: 1px solid #111111;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: beitieh2;
  content: counter(beitieh2);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 2px;
  color: #111111;
  border-bottom: 1px solid #111111;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding-left: 8px;
  color: #111111;
  border-left: 2px solid #111111;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #333333;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #222222;
}

#nice li section {
  color: #222222;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-top: 1px solid #111111;
  border-bottom: 1px solid #111111;
  background: transparent;
  color: #444444;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #444444;
}

#nice a {
  color: #111111;
  font-weight: 500;
  border-bottom: 1px solid #111111;
}

#nice strong {
  color: #111111;
  font-weight: 700;
}

#nice em {
  color: #333333;
}

#nice hr {
  margin: 1.8em 0;
  border: none;
  border-top: 1px solid #111111;
}

#nice p code,
#nice li code {
  color: #111111;
  background: #f3f1ec;
  border-radius: 0;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #111111;
}

#nice figcaption {
  color: #666666;
  font-size: 13px;
}

#nice table tr th {
  background: #111111;
  color: #ffffff;
  border-color: #111111;
}

#nice table tr td {
  color: #222222;
  border-color: #111111;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #111111;
}
`;
