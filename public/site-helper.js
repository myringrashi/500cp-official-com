const config = {
  hints: [
    { icon: "💡", text: "欢迎访问 500彩票网官方 信息页面" },
    { icon: "📌", text: "请认准唯一网址: https://500cp-official.com" },
    { icon: "🔒", text: "本页面仅用于展示参考内容，不涉及投注交易" },
  ],
  badges: [
    { label: "官方", color: "#1e90ff" },
    { label: "500彩票网", color: "#28a745" },
    { label: "安全", color: "#ff6347" },
    { label: "提示", color: "#ffc107" },
  ],
  guide: [
    "请通过浏览器直接访问 https://500cp-official.com 获取最新信息",
    "本站不收集任何个人信息，请放心浏览",
    "若页面显示异常，请检查网络或刷新重试",
  ],
};

function createBadge(text, color) {
  const span = document.createElement("span");
  span.textContent = text;
  span.style.cssText = `display:inline-block;margin:4px;padding:4px 12px;border-radius:12px;font-size:13px;font-weight:600;color:#fff;background:${color};`;
  return span;
}

function buildCard(title, list, type) {
  const card = document.createElement("div");
  card.style.cssText =
    "border:1px solid #ddd;border-radius:12px;padding:16px;margin:16px 0;background:#fafafa;box-shadow:0 2px 6px rgba(0,0,0,0.06);";

  const heading = document.createElement("h3");
  heading.textContent = title;
  heading.style.cssText = "margin:0 0 12px 0;font-size:18px;color:#333;";
  card.appendChild(heading);

  if (type === "hints") {
    list.forEach((item) => {
      const p = document.createElement("p");
      p.style.cssText = "margin:6px 0;font-size:14px;color:#555;";
      p.textContent = `${item.icon} ${item.text}`;
      card.appendChild(p);
    });
  } else if (type === "badges") {
    const wrap = document.createElement("div");
    list.forEach((item) => {
      wrap.appendChild(createBadge(item.label, item.color));
    });
    card.appendChild(wrap);
  } else if (type === "guide") {
    const ol = document.createElement("ol");
    ol.style.cssText = "margin:0;padding-left:20px;";
    list.forEach((item) => {
      const li = document.createElement("li");
      li.style.cssText = "margin:6px 0;font-size:14px;color:#555;";
      li.textContent = item;
      ol.appendChild(li);
    });
    card.appendChild(ol);
  }

  return card;
}

(function () {
  const container = document.createElement("div");
  container.id = "site-helper-container";
  container.style.cssText =
    "max-width:720px;margin:30px auto;padding:10px;font-family:'Segoe UI',Roboto,sans-serif;";

  const hintsCard = buildCard("📋 页面提示", config.hints, "hints");
  const badgesCard = buildCard("🏷️ 关键词徽章", config.badges, "badges");
  const guideCard = buildCard("📖 访问说明", config.guide, "guide");

  container.appendChild(hintsCard);
  container.appendChild(badgesCard);
  container.appendChild(guideCard);

  const footer = document.createElement("p");
  footer.style.cssText =
    "text-align:center;margin:24px 0;font-size:12px;color:#aaa;";
  footer.textContent = "由 site-helper.js 生成 · 仅供展示参考";
  container.appendChild(footer);

  document.body.appendChild(container);
})();