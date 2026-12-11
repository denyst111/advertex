// ADVERTEX — lightweight interactions
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open"); toggle.classList.toggle("is-open");
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add("is-visible"));

  // Creative library filters
  const creativeButtons = document.querySelectorAll(".filter-btn");
  const creativeCards = document.querySelectorAll(".creative-card");
  creativeButtons.forEach(button => button.addEventListener("click", () => {
    creativeButtons.forEach(b => b.classList.remove("active")); button.classList.add("active");
    const filter = button.dataset.filter;
    creativeCards.forEach(card => card.hidden = filter !== "all" && card.dataset.type !== filter);
  }));

  // Glossary search + category filter
  const search = document.getElementById("glossarySearch");
  const glossaryItems = [...document.querySelectorAll(".glossary-item")];
  const categoryButtons = document.querySelectorAll(".glossary-filter");
  let activeCategory = "all";
  function filterGlossary() {
    const query = (search?.value || "").trim().toLowerCase();
    let visible = 0;
    glossaryItems.forEach(item => {
      const matches = (activeCategory === "all" || item.dataset.category === activeCategory) && item.textContent.toLowerCase().includes(query);
      item.hidden = !matches; if (matches) visible++;
    });
    const empty = document.getElementById("noResults"); if (empty) empty.hidden = visible !== 0;
  }
  search?.addEventListener("input", filterGlossary);
  categoryButtons.forEach(button => button.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active")); button.classList.add("active");
    activeCategory = button.dataset.category; filterGlossary();
  }));

  // Profit calculator
  const money = n => "$" + (Number.isFinite(n) ? n : 0).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
  const val = id => Math.max(0, Number(document.getElementById(id)?.value) || 0);
  function calculateProfit() {
    const revenue = val("revenueInput"), spend = val("spendInput"), costs = val("costInput");
    const profit = revenue - spend - costs, investment = spend + costs;
    const roi = investment ? profit / investment * 100 : 0, roas = spend ? revenue / spend : 0;
    const p = document.getElementById("profitResult"), r = document.getElementById("roiResult"), ro = document.getElementById("roasResult");
    if (p) { p.textContent = money(profit); p.classList.toggle("negative", profit < 0); }
    if (r) { r.textContent = roi.toFixed(2) + "%"; r.classList.toggle("negative", roi < 0); }
    if (ro) ro.textContent = roas.toFixed(2) + "x";
  }
  ["revenueInput","spendInput","costInput"].forEach(id => document.getElementById(id)?.addEventListener("input", calculateProfit));

  function calculateTraffic() {
    const spend = val("metricSpend"), impressions = val("impressionsInput"), clicks = val("clicksInput");
    const cpm = impressions ? spend / impressions * 1000 : 0, cpc = clicks ? spend / clicks : 0, ctr = impressions ? clicks / impressions * 100 : 0;
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set("cpmResult", money(cpm)); set("cpcResult", money(cpc)); set("ctrResult", ctr.toFixed(2) + "%");
  }
  ["metricSpend","impressionsInput","clicksInput"].forEach(id => document.getElementById(id)?.addEventListener("input", calculateTraffic));

  function calculateCPA() {
    const spend = val("cpaSpend"), conversions = val("conversionsInput");
    const result = document.getElementById("cpaResult"), count = document.getElementById("conversionsResult");
    if (result) result.textContent = money(conversions ? spend / conversions : 0);
    if (count) count.textContent = conversions.toLocaleString("en-US");
  }
  ["cpaSpend","conversionsInput"].forEach(id => document.getElementById(id)?.addEventListener("input", calculateCPA));

  // Sample dashboard period selector — figures are illustrative, not live data.
  const period = document.getElementById("periodSelect");
  const presets = {
    "30": ["$8,420.00", "$12,640.00", "1.50x", "1,284"],
    "14": ["$3,960.00", "$6,180.00", "1.56x", "612"],
    "7": ["$1,840.00", "$2,910.00", "1.58x", "291"]
  };
  period?.addEventListener("change", () => {
    const values = presets[period.value];
    ["spentValue","revenueValue","roasValue","convValue"].forEach((id, i) => { const el = document.getElementById(id); if (el) el.textContent = values[i]; });
  });
});