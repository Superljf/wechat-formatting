export default `/* 江山：北宋青绿山水长卷，石青石绿渐变卷题、绢本底色与泥金点缀 */
#nice {
  counter-reset: jiangshanh2;
  padding: 18px 16px;
  background: #f8f3e6;
  border-radius: 10px;
  color: #23332f;
  font-size: 15px;
  line-height: 1.95;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #23332f;
  font-size: 15px;
  line-height: 1.95;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #194d54;
}

#nice h1 {
  margin: 0.4em 0 1.25em;
  padding: 15px 16px;
  text-align: center;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.08em;
  background-color: #1d5c63;
  background: linear-gradient(135deg, #1d5c63 0%, #2b7a69 65%, #488e6c 100%);
  border-bottom: 3px solid #c99a45;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(29, 92, 99, 0.22);
}

#nice h1 .prefix,
#nice h1 .suffix {
  display: none;
}

#nice h1 .content {
  display: inline;
  color: #fdfaf0;
}

#nice h2 {
  margin: 1.8em 0 0.85em;
  padding: 8px 12px;
  font-size: 16px;
  line-height: 1.6;
  background: #e1efe9;
  border-left: 5px solid #1d5c63;
  border-radius: 0 8px 8px 0;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #b0822d;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

#nice h2 .prefix:before {
  counter-increment: jiangshanh2;
  content: counter(jiangshanh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #174950;
}

#nice h3 {
  margin: 1.35em 0 0.55em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding-left: 8px;
  color: #296b5b;
  border-left: 3px solid #c99a45;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.45em;
  font-size: 16px;
  color: #296b5b;
}

#nice ul,
#nice ol {
  margin: 0.85em 0;
  padding-left: 1.4em;
  color: #23332f;
}

#nice li section {
  color: #23332f;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 4px solid #c99a45;
  border-radius: 0 6px 6px 0;
  background: #efe6cf;
  color: #4b5752;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #4b5752;
}

#nice a {
  color: #1d5c63;
  font-weight: 600;
  border-bottom: 1px solid #c99a45;
}

#nice strong {
  color: #1d6b58;
  font-weight: 700;
}

#nice em {
  color: #54665f;
}

#nice hr {
  margin: 1.8em auto;
  width: 75%;
  border: none;
  height: 3px;
  border-radius: 2px;
  background: linear-gradient(90deg, #1d5c63 0%, #488e6c 55%, #c99a45 100%);
}

#nice p code,
#nice li code {
  color: #194d54;
  background: #e3efe9;
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 6px;
}

#nice figcaption {
  color: #70796f;
  font-size: 13px;
}

#nice table tr th {
  background: #1d5c63;
  color: #fdfaf0;
  border-color: #1d5c63;
}

#nice table tr td {
  color: #23332f;
  background: #fdfbf4;
  border-color: #d2dfd9;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #1d5c63;
}
`;
