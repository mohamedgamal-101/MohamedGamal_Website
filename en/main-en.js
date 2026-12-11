(function () {
  document.documentElement.classList.add("js");
  const search = document.querySelector("#search");
  const results = document.querySelector("#search-results");
  const directory = document.querySelector(".directory");
  const count = document.querySelector("#count");
  const empty = document.querySelector("#empty");
  const clear = document.querySelector(".clear");
  const records = Array.from(document.querySelectorAll("[data-search-record]"));
  const fmt = new Intl.NumberFormat("en");
  function normalize(phrase) {
    return phrase.toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,"")
      .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").trim();
  }
  const index = records.map(node => normalize(node.textContent + " " + (node.dataset.terms || "")));
  function filter() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    const engaged = terms.length > 0;
    let hits = 0;
    records.forEach((node,i) => {
      const match = engaged && terms.every(word => index[i].includes(word));
      node.hidden = !match;
      if (match) hits++;
    });
    directory.hidden = engaged;
    results.hidden = !engaged || hits === 0;
    count.hidden = !engaged;
    count.textContent = fmt.format(hits) + (hits === 1 ? " result" : " results");
    empty.hidden = !engaged || hits !== 0;
    clear.hidden = !search.value;
  }
  if (search) {
    search.addEventListener("input",filter);
    clear.addEventListener("click",() => { search.value=""; filter(); search.focus(); });
    search.addEventListener("keydown",event => { if(event.key==="Escape"){ search.value=""; filter(); } });
    filter();
  }

  const dialog = document.getElementById("figure-view");
  if (dialog) {
    const rendered = dialog.querySelector("img");
    dialog.querySelector(".close-figure").addEventListener("click",() => dialog.close());
    document.addEventListener("click",event => {
      const trigger = event.target.closest("[data-zoom]");
      if (!trigger) return;
      const figure = trigger.closest("figure").querySelector("img");
      if (typeof dialog.showModal !== "function") return;
      rendered.src = figure.src;
      rendered.alt = figure.alt;
      document.getElementById("figure-caption").textContent = figure.alt;
      dialog.showModal();
      dialog.querySelector(".figure-panner").scrollLeft = 0;
    });
  }
})();
