export default `/* 藕荷：荷花粉与藕色，取荷花、荷叶与藕片 */
#nice {
  counter-reset: ouheh2;
  color: #4f4a48;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #4f4a48;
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
  color: #b85c72;
}

#nice h1 {
  margin: 1.6em 0 0.9em;
  text-align: center;
  font-size: 16px;
}

/* 一级标题上方：荷花 */
#nice h1:before {
  content: "";
  display: block;
  width: 42px;
  height: 30px;
  margin: 0 auto 8px;
  background:
    radial-gradient(ellipse 7px 13px at 50% 78%, #c45d78 0 68%, transparent 70%),
    radial-gradient(ellipse 6px 12px at 28% 70%, #e08aa0 0 68%, transparent 70%),
    radial-gradient(ellipse 6px 12px at 72% 70%, #e08aa0 0 68%, transparent 70%),
    radial-gradient(ellipse 5px 11px at 38% 50%, #f0b4c2 0 68%, transparent 70%),
    radial-gradient(ellipse 5px 11px at 62% 50%, #f0b4c2 0 68%, transparent 70%),
    radial-gradient(circle at 50% 84%, #e2c36a 0 3px, transparent 4px);
}

#nice h1 .content {
  display: inline;
  color: #b85c72;
}

/* 一级标题下方：荷叶 */
#nice h1:after {
  content: "";
  display: block;
  width: 26px;
  height: 16px;
  margin: 10px auto 0;
  border-radius: 0 80% 0 80%;
  background: #6a9460;
  box-shadow: 10px 2px 0 -2px #8fb07a;
}

#nice h2 {
  margin: 1.6em 0 0.7em;
  font-size: 16px;
}

/* 二级标题序号：藕片，带孔 */
#nice h2 .prefix {
  display: inline-block;
  min-width: 28px;
  height: 28px;
  margin-right: 8px;
  padding: 0 4px;
  line-height: 24px;
  text-align: center;
  vertical-align: middle;
  color: #8a5c52;
  background-color: #f3e0d4;
  background-image:
    radial-gradient(circle at 22% 36%, #fff8f3 0 2.4px, transparent 2.8px),
    radial-gradient(circle at 78% 34%, #fff8f3 0 2.2px, transparent 2.6px),
    radial-gradient(circle at 48% 78%, #fff8f3 0 2.4px, transparent 2.8px);
  border: 2px solid #c4a090;
  border-radius: 50%;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: ouheh2;
  content: counter(ouheh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding: 0 2px 2px;
  color: #b85c72;
}

/* 二级标题后缀：小荷叶 */
#nice h2 .suffix {
  display: inline-block;
  width: 14px;
  height: 10px;
  margin-left: 8px;
  vertical-align: middle;
  border-radius: 0 80% 0 80%;
  background: #6a9460;
}

#nice h3 {
  margin: 1.3em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 10px;
  height: 12px;
  margin-right: 8px;
  vertical-align: middle;
  border-radius: 80% 80% 40% 40%;
  background: #e08aa0;
}

#nice h3 .content {
  display: inline-block;
  color: #b85c72;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #8a6a62;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #4f4a48;
}

#nice li section {
  color: #4f4a48;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.1em 0;
  padding: 12px 16px;
  border-left: 4px solid #6a9460;
  background: #f7f1ea;
  color: #7a706c;
  border-radius: 0 12px 12px 0;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #7a706c;
}

#nice a {
  color: #b85c72;
  font-weight: 500;
  border-bottom: none;
}

#nice strong {
  color: #b85c72;
  font-weight: 700;
}

#nice em {
  color: #6a9460;
}

/* 分隔线：藕节 */
#nice hr {
  margin: 1.7em auto;
  width: 72%;
  border: none;
  height: 8px;
  border-radius: 8px;
  background: repeating-linear-gradient(
    to right,
    #e8cfc0 0 16px,
    #c4a090 16px 18px,
    #f6ebe3 18px 20px
  );
}

#nice p code,
#nice li code {
  color: #b85c72;
  background: #f8eee8;
  border-radius: 6px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 12px;
  border: 1px solid #e4d2c6;
}

#nice figcaption {
  color: #9a8e88;
  font-size: 13px;
}

#nice table tr th {
  background: #f3e0d4;
  color: #8a5c52;
  border-color: #e4d2c6;
}

#nice table tr td {
  color: #4f4a48;
  border-color: #e4d2c6;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #b85c72;
}
`;
