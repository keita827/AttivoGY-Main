(() => {
  "use strict";
  const esc = (value) => String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
  const campaign = SITE_CONFIG.campaign;
  const campaignRoot = document.querySelector("#campaign-content");
  const link = document.querySelector(".hero__campaign");
  const jst = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
  });
  let timer;
  function renderCampaign() {
    const day = jst.format(new Date());
    const visible = campaign.active && day >= campaign.previewDate && day <= campaign.endDate;
    link.hidden = !visible;
    if (visible) {
      const preview = day < campaign.startDate;
      const gift = campaign.gift;
      const showGift = day <= gift.endDate;
      const offerGift = showGift && !gift.distributed;
      const status = preview ? "1月4日開始予定" : "開催中";
      link.innerHTML = `<span>${preview ? "予告" : "NOW"}</span> ${offerGift ? "新春福袋・入会特典" : "新規入会特典"} ${status} <b aria-hidden="true">↓</b>`;
      campaignRoot.innerHTML = `<div class="campaign-card">
        ${showGift ? `<article class="campaign-details">
          <div class="campaign-details__heading"><p>新春の福袋特典</p><h3>${gift.distributed ? "福袋の配布は終了しました" : esc(gift.title)}</h3>
          ${offerGift ? `<div>${status} · ${esc(gift.note)}</div>` : ""}</div>
        </article>` : ""}
        <article class="campaign-details">
          <p class="campaign-card__period">${esc(campaign.period)} · ${status}</p>
          <div class="campaign-details__heading"><h3>新規入会の通常特典</h3></div>
          <div class="benefit-grid">${campaign.benefits.map(item => `<div class="benefit"><p>${esc(item.label)}</p>${item.before ? `<small>${esc(item.before)}</small><span aria-hidden="true">→</span>` : ""}<strong>${esc(item.after)}</strong></div>`).join("")}</div>
          <div class="discount"><p>最大</p><strong>${esc(campaign.highlight)}</strong><span>分無料</span></div>
          <p class="campaign-card__message">${esc(campaign.note)}</p>
        </article></div>`;
    } else {
      link.textContent = "";
      campaignRoot.innerHTML = '<div class="campaign-empty"><h3>現在ご案内中のキャンペーンはありません。</h3><p>次回のお知らせをお待ちください。</p></div>';
    }
    clearTimeout(timer);
    const midnight = Date.parse(day + "T00:00:00+09:00") + 86400000;
    timer = setTimeout(renderCampaign, Math.max(0, midnight - Date.now()));
  }
  renderCampaign();
  window.addEventListener("pageshow", renderCampaign);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) renderCampaign();
  });

  document.querySelector("#service-grid").innerHTML = SITE_CONFIG.services.map(service => `<a class="service-card" href="${esc(service.url)}">
    <span class="service-card__number">${esc(service.number)}</span><p>${esc(service.english)}</p><h3>${esc(service.title)}</h3><div class="service-card__line"></div><p class="service-card__description">${esc(service.description)}</p><span class="service-card__cta">詳しく見る <b>↗</b></span>
  </a>`).join("");

  const event = SITE_CONFIG.event;
  document.querySelector("#event-content").innerHTML = event.enabled && event.url
    ? `<a class="event-card" href="${esc(event.url)}"><span>03 / EVENT</span><h2>EVENT</h2><p>${esc(event.label)}</p><b>↗</b></a>`
    : `<div class="event-card is-disabled" aria-disabled="true"><span>03 / EVENT</span><h2>EVENT</h2><p>${esc(event.label)}</p><small>新しい体験を、ここから。</small></div>`;

  const store = SITE_CONFIG.store;
  document.querySelector("#store-info").innerHTML = `<div><dt>LOCATION</dt><dd>${esc(store.address)}</dd></div><div><dt>OPENING HOURS</dt><dd>${store.hours.map(esc).join("<br>")}</dd></div><div><dt>CLOSED</dt><dd>${store.closed.map(esc).join("<br>")}</dd></div>`;

  const button = document.querySelector(".menu-button");
  const nav = document.querySelector(".global-nav");
  button.addEventListener("click", () => { const open = button.getAttribute("aria-expanded") === "true"; button.setAttribute("aria-expanded", String(!open)); nav.classList.toggle("is-open", !open); document.body.classList.toggle("menu-open", !open); });
  nav.addEventListener("click", e => { if (e.target.matches("a")) { button.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); document.body.classList.remove("menu-open"); } });
  const networkToggle = document.querySelector(".network-nav__toggle");
  const networkLinks = document.querySelector(".network-nav__links");
  networkToggle.addEventListener("click", () => {
    const open = networkToggle.getAttribute("aria-expanded") === "true";
    networkToggle.setAttribute("aria-expanded", String(!open));
    networkLinks.classList.toggle("is-open", !open);
  });
})();
