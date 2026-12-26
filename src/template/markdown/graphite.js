export default `/* 石墨：铅笔稿、石墨笔触与纸面灰 */
#nice {
  counter-reset: graphiteh2;
  color: #3a3a3a;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.02em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3a3a3a;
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
  color: #2b2b2b;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.06em;
}

/* 一级标题上方：铅笔 */
#nice h1:before {
  content: "";
  display: block;
  width: 54px;
  height: 8px;
  margin: 0 auto 10px;
  background:
    linear-gradient(90deg, #c4a06a 0 8px, #2b2b2b 8px 46px, #8a8a8a 46px 54px);
  clip-path: polygon(0 20%, 8px 0, 46px 0, 54px 50%, 46px 100%, 8px 100%, 0 80%);
}

#nice h1 .content {
  display: inline;
  color: #2b2b2b;
}

#nice h1:after {
  content: "";
  display: block;
  width: 80px;
  height: 3px;
  margin: 10px auto 0;
  background: linear-gradient(90deg, transparent, #4a4a4a 12%, #2b2b2b 50%, #6a6a6a 88%, transparent);
  box-shadow: 0 2px 0 rgba(43, 43, 43, 0.18);
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #4a4a4a;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0;
  font-style: italic;
}

#nice h2 .prefix:before {
  counter-increment: graphiteh2;
  content: counter(graphiteh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 2px;
  color: #2b2b2b;
  border-bottom: 2px solid #4a4a4a;
  box-shadow: 0 2px 0 rgba(74, 74, 74, 0.2);
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 14px;
  height: 3px;
  margin-right: 8px;
  vertical-align: middle;
  background: #4a4a4a;
  box-shadow: 0 2px 0 rgba(74, 74, 74, 0.25);
}

#nice h3 .content {
  display: inline-block;
  color: #2b2b2b;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #5a5a5a;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #3a3a3a;
}

#nice li section {
  color: #3a3a3a;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 3px solid #4a4a4a;
  background:
    repeating-linear-gradient(
      -18deg,
      transparent,
      transparent 5px,
      rgba(74, 74, 74, 0.05) 5px,
      rgba(74, 74, 74, 0.05) 6px
    ),
    #f4f2ee;
  color: #6a6a6a;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #6a6a6a;
}

#nice a {
  color: #2b2b2b;
  font-weight: 500;
  border-bottom: 1px solid #8a8a8a;
}

#nice strong {
  color: #2b2b2b;
  font-weight: 700;
}

#nice em {
  color: #5a5a5a;
}

#nice hr {
  margin: 1.8em auto;
  width: 68%;
  height: 3px;
  border: none;
  background: linear-gradient(90deg, transparent, #4a4a4a 10%, #2b2b2b 50%, #6a6a6a 90%, transparent);
  box-shadow: 0 2px 0 rgba(43, 43, 43, 0.16);
}

#nice p code,
#nice li code {
  color: #2b2b2b;
  background: #eceae6;
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #d0ccc6;
  padding: 4px;
  background: #f7f5f2;
}

#nice figcaption {
  color: #7a7a7a;
  font-size: 13px;
}

#nice table tr th {
  background: #eceae6;
  color: #2b2b2b;
  border-color: #cfcbc4;
}

#nice table tr td {
  color: #3a3a3a;
  border-color: #cfcbc4;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #2b2b2b;
}
`;
