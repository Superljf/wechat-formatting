export default `/* 国风：朱砂红、公众号默认字体，适合历史与文化稿 */
#nice {
  counter-reset: guofengh2;
  color: #333333;
  font-size: 15px;
  line-height: 2;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.9em 0;
  color: #333333;
  font-size: 15px;
  line-height: 2;
  text-align: justify;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #8b1e22;
}

#nice h1 {
  margin: 1.6em 0 1em;
  padding: 10px 8px;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.08em;
  border-top: 2px solid #8b1e22;
  border-bottom: 2px solid #8b1e22;
  background-image: repeating-linear-gradient(
    45deg,
    rgba(139, 30, 34, 0.03),
    rgba(139, 30, 34, 0.03) 2px,
    transparent 2px,
    transparent 8px
  );
}

#nice h1:before {
  content: "";
  display: block;
  width: 18px;
  height: 18px;
  margin: 0 auto 8px;
  border: 2px solid #8b1e22;
  background:
    linear-gradient(#8b1e22, #8b1e22) center / 8px 2px no-repeat,
    linear-gradient(#8b1e22, #8b1e22) center / 2px 8px no-repeat,
    #fff8f6;
}

#nice h1 .content {
  display: inline;
  padding: 0 6px;
  color: #8b1e22;
}

#nice h2 {
  margin: 1.7em 0 0.7em;
  font-size: 16px;
  letter-spacing: 0.08em;
}

#nice h2 .prefix {
  display: inline-block;
  width: 26px;
  height: 26px;
  margin-right: 8px;
  line-height: 22px;
  text-align: center;
  vertical-align: middle;
  color: #8b1e22;
  background: #fff8f6;
  border: 2px solid #8b1e22;
  font-size: 13px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: guofengh2;
  content: counter(guofengh2);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 3px;
  color: #8b1e22;
  border-bottom: 2px solid #8b1e22;
}

#nice h3 {
  margin: 1.4em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  margin-right: 6px;
  color: #8b1e22;
}

#nice h3 .prefix:before {
  content: "◆";
}

#nice h3 .content {
  display: inline-block;
  color: #8b1e22;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #8b1e22;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #333333;
}

#nice li section {
  color: #333333;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.1em 0;
  padding: 10px 16px;
  border-left: 4px solid #8b1e22;
  background: rgba(139, 30, 34, 0.03);
  color: #666666;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #666666;
  text-align: left;
}

#nice a {
  color: #8b1e22;
  font-weight: 500;
  border-bottom: none;
}

#nice strong {
  color: #8b1e22;
  font-weight: 700;
}

#nice em {
  color: #555555;
}

#nice hr {
  margin: 1.8em auto;
  width: 80%;
  border: none;
  height: 1px;
  background: linear-gradient(to right, rgba(139, 30, 34, 0), rgba(139, 30, 34, 0.5), rgba(139, 30, 34, 0));
}

#nice p code,
#nice li code {
  color: #8b1e22;
  background: rgba(139, 30, 34, 0.08);
  border-radius: 4px;
  padding: 1px 5px;
  font-size: 14px;
}

#nice img {
  border-radius: 4px;
}

#nice figcaption {
  color: #888888;
  font-size: 13px;
}

#nice table tr th {
  background: rgba(139, 30, 34, 0.08);
  color: #8b1e22;
  border-color: rgba(139, 30, 34, 0.25);
}

#nice table tr td {
  color: #333333;
  border-color: rgba(139, 30, 34, 0.18);
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #8b1e22;
}
`;
