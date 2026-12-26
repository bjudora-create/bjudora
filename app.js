function invite(k, d, demo) {
  const host = document.getElementById("root"),
    reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const to = esc(d.to),
    from = esc(d.from),
    find = (s) => host.querySelector(s);
  document.title = d.title + " · " + d.to;
  function show(html) {
    host.innerHTML =
      '<div class="stage ' +
      k +
      '">' +
      (demo ? demoBar(k) : "") +
      html +
      (demo
        ? '<p class="note">Visningsexempel · ' +
          d.title +
          " · " +
          d.price +
          ' kr</p><button class="ask demoask" data-ask>Fråga om kortet via DM →</button>'
        : "") +
      "</div>";
    window.scrollTo(0, 0);
  }
  function hearts() {
    if (reduced) return;
    for (let i = 0; i < 38; i++) {
      let p = document.createElement("span");
      p.className = "petal";
      p.setAttribute("aria-hidden", "true");
      p.textContent = i % 3 ? "♥" : "✦";
      p.style.cssText =
        "left:" +
        Math.random() * 96 +
        "%;color:" +
        ["#e02957", "#ff8eb2", "#d99c44"][i % 3] +
        ";font-size:" +
        (10 + Math.random() * 20) +
        "px;animation-delay:" +
        Math.random() +
        "s";
      find(".stage").append(p);
      p.onanimationend = () => p.remove();
    }
  }
  function reset() {
    find(".again").onclick = start;
  }
  function finish(yes) {
    show(
      '<div class="letter"><small>' +
        from +
        " &amp; " +
        to +
        "</small><h1>" +
        (yes ? "Det blir vi två!" : "Tack för ditt svar") +
        "</h1><p>" +
        (yes ? esc(d.message) : "Det är helt okej. Hoppas du får en fin dag!") +
        '</p><p class="note">Ditt svar visas bara här. Skriv till ' +
        from +
        ' för att svara personligen.</p><hr><button class="vb again">Visa igen</button></div>',
    );
    reset();
    if (yes) hearts();
  }
  function letter() {
    let days = Math.floor(
      (Date.parse(
        new Date().toLocaleDateString("sv-SE", {
          timeZone: "Europe/Stockholm",
        }),
      ) -
        Date.parse(d.since)) /
        86400000,
    );
    const count =
      k === "mon" && days >= 0 ? "<p>" + days + " dagar tillsammans</p>" : "";
    const pics = d.photos.length
      ? '<div class="photos"><img alt="Personligt foto"><button aria-label="Föregående bild">‹</button><small></small><button aria-label="Nästa bild">›</button></div>'
      : "";
    show(
      '<div class="letter"><small>' +
        (k === "dark" ? "En kväll för två" : "Mitt brev till dig") +
        "</small><h1>" +
        to +
        "</h1>" +
        count +
        pics +
        "<p>" +
        esc(d.message) +
        "</p><hr><small>Vår dejt</small><p>" +
        esc(d.date) +
        "<br>" +
        esc(d.place) +
        "</p><h1>Din " +
        from +
        '</h1><button class="vb again">Visa igen</button></div>',
    );
    reset();
    if (k === "dark") hearts();
    if (pics) {
      let i = 0;
      function photo() {
        find(".photos img").src = d.photos[i];
        find(".photos small").textContent = i + 1 + " / " + d.photos.length;
      }
      find(".photos")
        .querySelectorAll("button")
        .forEach((b, j) => {
          b.hidden = d.photos.length === 1;
          b.onclick = () => {
            i = (i + (j ? 1 : -1) + d.photos.length) % d.photos.length;
            photo();
          };
        });
      photo();
    }
  }
  function lock() {
    show(
      '<div class="letter"><small>After Dark</small><h1>En liten hemlighet</h1><p>' +
        esc(d.hint) +
        '</p><form><label>Fyrsiffrig kod<input inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off" style="width:100%;display:block;background:transparent;border:1px solid;padding:12px;text-align:center;letter-spacing:.5em;margin:15px 0"></label><button class="vb solid">Lås upp</button></form><p role="status"></p>' +
        (demo ? "<small>Demokod · 1402</small>" : "") +
        "</div>",
    );
    find("form").onsubmit = (e) => {
      e.preventDefault();
      if (find("input").value === d.code) letter();
      else {
        find("[role=status]").textContent = "Prova en annan kod ♥";
        find("input").select();
      }
    };
  }
  function start() {
    let mine = k === "mine",
      tag = mine ? "div" : "button";
    show(
      '<div class="frame"><' +
        tag +
        ' class="cover"><small style="font-size:' +
        Math.min(3, 60 / d.to.length) +
        'cqw">Till ' +
        to +
        "</small>" +
        (mine
          ? '<div class="mineq">Will you be<br>my Valentine?</div><div class="answers"><button class="vb solid">Ja ♥</button><button class="vb no">Nej</button></div>'
          : "<strong>" +
            d.title +
            '</strong><div class="low"><span>' +
            (k === "mon" ? "Öppna brevet" : "Avslöja dejten") +
            "</span></div>") +
        "</" +
        tag +
        "></div>",
    );
    if (mine) {
      find(".solid").onclick = () => finish(true);
      const no = find(".no");
      no.onclick = () => finish(false);
      if (!reduced) {
        no.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(18px) rotate(6deg)" },
            { transform: "translateX(0)" },
          ],
          { duration: 700, delay: 800 },
        );
        no.onpointerenter = () => {
          if (matchMedia("(hover:hover)").matches)
            no.animate(
              [
                { transform: "rotate(-7deg)" },
                { transform: "rotate(7deg)" },
                { transform: "none" },
              ],
              350,
            );
        };
      }
    } else find(".cover").onclick = k === "mon" ? letter : lock;
  }
  start();
}
function face(d) {
  return `<div class="sample ${d.g} n${d.n}" style="color:${d.color}"><small>${d.type}</small><b>${d.name}</b>${d.g === "surprise" ? "<i>" + ["✈︎", "♡", "✧"][d.n] + "</i>" : ""}<span>${d.date}</span></div>`;
}
function detail(d) {
  let secret = d.g === "surprise";
  document.title = "Bjudora · " + d.title;
  root.innerHTML = `${demoBar(d.id)}<div class="showcase"><div>${face(d)}</div><article><small>${d.type} · Demo</small><h2>${d.name}</h2><p>${d.text}</p>${secret ? '<button class="cta" id="reveal">Öppna överraskningen</button><h2 hidden id="secret">' + d.extra + "</h2>" : `<hr><small>${d.date} · kl. ${d.time}</small><p>${d.place}</p><p><i>${d.extra}</i></p><button class="cta" id="reply">Prova OSA</button><p class="hint">Demo · Inga svar sparas eller skickas.</p><div hidden id="choices"><button class="cta">Jag kommer</button> <button class="cta">Kan inte komma</button></div><p role="status" id="testmsg"></p>`}<hr><button class="ask" data-ask>Be om pris för ${d.title} →</button></article></div>`;
  if (secret)
    document.getElementById("reveal").onclick = (e) => {
      e.target.hidden = true;
      let h = document.getElementById("secret");
      h.hidden = false;
      h.style.animation = "up .7s both";
    };
  else {
    document.getElementById("reply").onclick = (e) => {
      e.target.hidden = true;
      document.getElementById("choices").hidden = false;
    };
    document.querySelectorAll("#choices button").forEach(
      (b) =>
        (b.onclick = () => {
          document.getElementById("choices").hidden = true;
          document.getElementById("testmsg").textContent =
            "Du valde ”" +
            b.textContent +
            "”. Det här är en demo. Inget svar skickades.";
        }),
    );
  }
  scrollTo(0, 0);
}
function paper(k) {
  const d = designs[k],
    size = Math.max(...d.names.map((x) => x.length));
  return `<div class="paper"><div class="ink"><small>${d.type}</small><h1 style="${size > 7 ? "font-size:" + 90 / size + "cqw" : ""}">${d.names.join("<i>&amp;</i>")}</h1><time>${fmt(d.date)}</time><div class="tag">${d.city}</div></div></div>`;
}
const root = document.getElementById("root");
const fmt = (d, year = true) =>
  new Date(d).toLocaleDateString("sv-SE", {
    day: "numeric",
    month: "long",
    year: year ? "numeric" : undefined,
    timeZone: "Europe/Stockholm",
  });
let timer;
const categories = {
  wedding: "Bröllop",
  fest: "Födelsedag",
  student: "Student",
  baby: "Babyshower & barn",
  valentine: "Alla hjärtans dag",
  surprise: "Överraskningar",
};
const sets = {
  wedding: Object.keys(designs).filter((id) => designs[id].demo),
  valentine: Object.keys(items),
  ...Object.fromEntries(
    Object.entries(more).map(([id, a]) => [id, a.map((x) => x[0])]),
  ),
};
const catalog = Object.create(null);
for (const [group, keys] of Object.entries(sets))
  for (const key of keys) {
    const item = cards.get(key) || designs[key] || items[key];
    catalog[key] = {
      ...item,
      key,
      group,
      priceText: item.price ? item.price + " kr" : "Pris på förfrågan",
    };
  }
const popup = document.getElementById("custom"),
  draft = document.getElementById("dmtext"),
  feedback = document.getElementById("msgcopy");
const drafts = new Map();
let activeDraft;
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-ask]");
  if (!trigger) return;
  const d = catalog[trigger.dataset.ask || location.hash.slice(1)];
  const occasion = trigger.dataset.event;
  activeDraft = d?.key || occasion || "custom";
  document.getElementById("dmhead").textContent = d
    ? d.title + (d.price ? " · " + d.priceText : "")
    : "Egen design";
  draft.value =
    drafts.get(activeDraft) ??
    (d
      ? "Hej Bjudora! Jag är intresserad av " +
        d.title +
        " (" +
        categories[d.group] +
        "). " +
        (d.price
          ? "Jag såg priset " + d.priceText + ". Vad ingår?"
          : "Vad kostar den och vad ingår?") +
        " När kan ni leverera?"
      : "Hej Bjudora! Jag vill ha en egen design" +
        (occasion ? " för " + occasion.toLowerCase() : "") +
        ". Kan jag få ett prisförslag?\nMin idé: \nJag behöver den senast: ");
  feedback.textContent = "";
  popup.showModal();
});
draft.oninput = () => {
  feedback.textContent = "";
  drafts.set(activeDraft, draft.value);
};
document.getElementById("closebox").onclick = () => popup.close();
document.getElementById("copydm").onclick = async () => {
  if (!draft.value.trim()) {
    feedback.textContent = "Skriv ett meddelande först.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    feedback.textContent = "Kopierat! Välj Instagram eller TikTok och skicka texten där.";
  } catch {
    draft.focus();
    draft.select();
    draft.setSelectionRange(0, draft.value.length);
    feedback.textContent =
      "Markera texten och välj Kopiera. Skicka den sedan via Instagram eller TikTok.";
  }
};
const ask = (id, label) =>
  '<button class="pill" data-ask="' + id + '">' + label + "</button>";
function demoBar(id) {
  const d = catalog[id];
  return (
    '<div class="demoBar"><a class="back" href="#' +
    d.group +
    '">← ' +
    categories[d.group] +
    "</a><span>Demo · " +
    d.title +
    "</span>" +
    ask(id, d.price ? d.priceText + " · Fråga" : "Be om pris") +
    "</div>"
  );
}
function heading(active) {
  return (
    '<header class="mast"><a href="#home" aria-label="Bjudora, startsida"><img src="logo.png" alt="Bjudora"></a><nav aria-label="Huvudmeny">' +
    Object.entries({
      all: "Alla designer",
      custom: "Egen design",
      help: "Så beställer du",
      faq: "Vanliga frågor",
    })
      .map(
        ([id, name]) =>
          '<a href="#' +
          id +
          '" ' +
          (active === id ? 'aria-current="page"' : "") +
          ">" +
          name +
          "</a>",
      )
      .join("") +
    "</nav></header>"
  );
}
const bottom =
  '<footer class="foot"><a href="#home">Bjudora</a><a href="#faq">Vanliga frågor</a><a href="https://www.instagram.com/bjudora/" rel="noopener" target="_blank">Instagram @bjudora →</a><a href="https://www.tiktok.com/@bjudoraa" rel="noopener" target="_blank">TikTok @bjudoraa →</a></footer>';
function preview(id) {
  let d = catalog[id];
  if (d.group === "wedding")
    return (
      '<div class="' +
      id +
      '">' +
      paper(id).replace("<h1", '<div class="pair"').replace("</h1>", "</div>") +
      "</div>"
    );
  if (d.group === "valentine")
    return (
      '<div class="' +
      id +
      '"><div class="cover"><small>14 februari 2027</small><strong>' +
      d.title +
      '</strong><div class="low">' +
      d.tease +
      "</div></div></div>"
    );
  return face(d);
}
function product(id) {
  const d = catalog[id];
  return `<article class="product"><a href="#${id}" aria-label="Prova ${d.title}"><div aria-hidden="true">${preview(id)}</div><div class="name"><h3>${d.title}</h3><span>${d.priceText}</span></div></a><div class="actions"><a href="#${id}">Prova ${d.title} →</a>${ask(id, d.price ? "Fråga om kortet" : "Be om pris")}</div></article>`;
}
function gallery(g) {
  const home = g === "home",
    all = g === "all" || home;
  document.title = home
    ? "Bjudora – personliga digitala inbjudningar"
    : (categories[g] || "Alla designer") + " · Bjudora";
  const hero = `<div class="hero"><div class="intro"><small>Digitala inbjudningar</small><h1>Bjud in på <em>ditt sätt</em></h1><p>Välj ett kort och beställ via Instagram eller TikTok. Du får en personlig inbjudan att dela med en länk.</p><a class="pill" href="#all">Se alla 18 designer →</a></div><a class="fan" href="#amour" aria-label="Prova bröllopsinbjudan Amour"><div aria-hidden="true">${preview("lumiere")}${preview("cherry")}${preview("amour")}</div></a></div>`;
  root.innerHTML =
    heading(home ? "home" : "all") +
    `<main class="store">${home ? hero : ""}<div class="collection"><${home ? "h2" : "h1"}>${all ? "Välj tillfälle" : categories[g]}</${home ? "h2" : "h1"}>
 <nav class="filter" aria-label="Filtrera efter tillfälle">${Object.entries({
   all: "Alla",
   ...categories,
 })
   .map(
     ([id, name]) =>
       `<a href="#${id}" ${(all ? id === "all" : id === g) ? 'aria-current="page"' : ""}>${name}</a>`,
   )
   .join("")}</nav>
 <p class="hint">Alla kort är exempel. Namn och datum anpassas för dig. Inga svar sparas när du provar.</p>
 ${(all ? Object.keys(categories) : [g]).map((key) => `<div class="shelf">${all ? '<h2><a href="#' + key + '">' + categories[key] + " →</a></h2>" : ""}<div class="products">${sets[key].map(product).join("")}</div></div>`).join("")}</div>
 <div class="bespoke"><h2>Har du en egen idé?</h2><a href="#custom">Be om en skräddarsydd design →</a></div></main>` +
    bottom;
}
const faqGroups = [
  ["Pris & beställning", [
    ["Vad kostar en inbjudan och vad ingår?", "Priset står vid designen när det finns ett fast pris. Står det ”Pris på förfrågan” får du ett prisförslag via DM. Berätta hur många du vill bjuda och om du vill ha personliga länkar eller OSA, så kan vi räkna på hela beställningen."],
    ["Betalar jag per gäst eller för hela inbjudan?", "Skriv om du vill dela samma länk med alla eller ha olika länkar till enskilda gäster, par eller familjer. Be om ett totalpris för just det upplägget innan du beställer."],
    ["Har jag beställt när jag trycker på Kopiera?", "Nej. Knappen kopierar bara texten. Öppna <a href=\"https://www.instagram.com/bjudora/\" target=\"_blank\" rel=\"noopener\">Instagram @bjudora</a> eller <a href=\"https://www.tiktok.com/@bjudoraa\" target=\"_blank\" rel=\"noopener\">TikTok @bjudoraa</a>, klistra in texten i ett direktmeddelande och skicka den. Det är en förfrågan. Vi stämmer av pris och innehåll med dig innan du beställer."],
    ["Vad skriver jag i mitt första meddelande?", "Ange designens namn, vad du ska fira, ungefärligt antal gäster och när du vill skicka inbjudan. Exempelvis ”Hej! Vi gillar Amour och ska gifta oss den 14 augusti. Vi har 70 gäster och vill skicka ut länken i mars. Vad kostar det med OSA?”"],
    ["Hur och när betalar jag?", "Betalningen sker inte på webbplatsen. Vi kommer överens om betalningssätt, belopp och när du ska betala i samband med beställningen."],
    ["Vad gör jag om jag inte kan skicka DM?", "Om du inte hittar en meddelandeknapp på den ena profilen kan du prova den andra. Du kan också skriva ett eget meddelande med designens namn om det inte går att kopiera texten."]
  ]],
  ["Egen design", [
    ["Vad är skillnaden mellan en mall och en egen design?", "Med en mall väljer du ett befintligt utseende och får dina uppgifter på kortet. Välj <a href=\"#custom\">Egen design</a> om du vill utgå från en egen idé. Beskriv gärna färger, tema och vilken känsla du vill att gästerna ska få."],
    ["Jag hittar inte mitt tillfälle. Kan jag ändå fråga?", "Ja. Välj <a href=\"#custom\">Egen design</a> och sedan ”Annat”. Skriv vad du planerar och vad gästen ska kunna se eller göra när länken öppnas."],
    ["Kan jag använda egna bilder eller skicka inspiration?", "Beskriv först vad du vill använda och var på kortet det ska synas. Du kan dela en länk till inspiration i ditt meddelande. Om bilden ska användas i inbjudan, välj en bild du har tillåtelse att dela."],
    ["Kan jag få inbjudan på flera språk?", "Ange vilka språk du behöver och om du vill ha båda språken på samma sida eller separata versioner. Berätta om du har färdiga texter, så kan vi bedöma upplägget och priset."],
    ["Kan varje gäst få sitt namn i inbjudan?", "Skriv hur många unika hälsningar du vill ha, till exempel 20 till enskilda gäster och 10 till familjer. Vi kan då se vad som fungerar med din design och vad det kostar. Vänta med att skicka själva namnlistan."]
  ]],
  ["Leverans & ändringar", [
    ["Hur lång tid tar det? Kan jag få hjälp med kort varsel?", "Skriv när du behöver den färdiga länken, även om festen är långt senare. Leveranstiden beror på design och önskemål. Vid brådska stämmer vi av om vi hinner och om det blir någon extra kostnad innan du beställer."],
    ["Får jag se inbjudan innan jag delar den?", "Du kan prova alla exempel direkt här. Om du vill granska din personliga version i förväg, be om en förhandsvisning när du beställer. Stäm samtidigt av hur många ändringar som ingår."],
    ["Vad händer om tid eller plats ändras efter utskick?", "Skriv i samma meddelandetråd och ange vad som ska ändras. Vi behöver kontrollera om länken kan behållas, hur snabbt ändringen kan göras och om den kostar något. Meddela gästerna direkt om viktiga ändringar."],
    ["Vad gör jag om jag behöver avboka?", "Kontakta oss så snart som möjligt i samma meddelandetråd. Ange vilken beställning det gäller så att vi kan kontrollera vad som är gjort och vilka villkor som gäller."]
  ]],
  ["Länkar & gäster", [
    ["Vad får jag och vem skickar ut inbjudan?", "Du får en länk till den digitala inbjudan. Du delar den själv via exempelvis sms, WhatsApp eller mejl. Om du också behöver en bild eller en utskrivbar fil, ta upp det innan du beställer."],
    ["Behöver gästerna Instagram, TikTok eller en app?", "Nej. Gästerna öppnar länken i en webbläsare med internetanslutning. Instagram och TikTok används för kontakten mellan dig och Bjudora."],
    ["Kan jag skicka länken till exemplet direkt till gästerna?", "Vänta på din färdiga länk. Korten i galleriet visar påhittade namn och datum. Om någon svarar i ett exempel kommer svaret inte fram till dig."],
    ["Vem kan se inbjudan?", "Utgå från att den som får länken kan öppna och vidarebefordra den. Dela den direkt med gästerna. Ett namn på kortet hindrar inte någon annan från att öppna länken."],
    ["Hur länge fungerar länken?", "Ange hur länge du vill att inbjudan ska vara tillgänglig. Kom överens om ett slutdatum innan du beställer, särskilt om gästerna ska kunna öppna länken även efter festen."],
    ["Vad gör jag om en gäst inte kan öppna länken?", "Kontrollera att hela länken följde med, även texten efter ett eventuellt #-tecken. Prova att öppna den i Safari eller Chrome. Om det fortfarande inte fungerar, skriv till oss och beskriv vad som visas."]
  ]],
  ["OSA & svar", [
    ["Vad betyder OSA och hur provar jag det?", "OSA betyder ”om svar anhålles”. Gästen meddelar om den kommer. Öppna till exempel <a href=\"#amour\">Amour</a>, välj ”Prova OSA i demon” och använd ett påhittat namn. Du får se hur det fungerar utan att något svar skickas eller sparas."],
    ["Kan jag samla in riktiga svar och se vem som kommer?", "Exemplen samlar inte in svar. Om du behöver OSA, ange sista svarsdag och hur du vill få svaren. Bekräfta med oss att funktionen ingår i din beställning och var du kommer att se svaren innan du skickar ut länken."],
    ["Kan en gäst svara för sin partner eller hela familjen?", "I bröllopsexemplet finns ett namnfält och ett ja- eller nejsvar. Om du behöver antal vuxna, barn eller medföljande, beskriv det när du ber om pris så att vi kan kontrollera vilka fält som går att lägga till."],
    ["Kan jag fråga om matval eller allergier?", "Det finns inga sådana fält i exemplet. Beskriv vilka frågor du behöver få besvarade. Skicka inga gästers allergier eller andra hälsouppgifter i din prisförfrågan."],
    ["Kan en gäst ändra sitt svar?", "Exemplet sparar inga svar. För en riktig inbjudan behöver ni bestämma hur ändringar ska hanteras. Ange gärna i inbjudan vem gästen kan kontakta vid ändrat besked."]
  ]]
];
function faq(){
 document.title='Vanliga frågor · Bjudora';
 root.innerHTML=heading('faq')+`<main class="store information faq">
 <h1>Vanliga frågor</h1>
 <p>Välj ett ämne eller sök efter till exempel pris, gästnamn eller OSA.</p>
 <label for="findFaq">Sök bland frågor och svar</label>
 <input id="findFaq" type="search" placeholder="Skriv ett sökord" autocomplete="off">
 <div class="filter" role="group" aria-label="Ämne">${['Alla',...faqGroups.map(g=>g[0])].map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}</div>
 <div role="status" id="matches"></div>
 <div id="results">${faqGroups.map(([group,rows])=>`<div class="topic"><h2>${group}</h2>${rows.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`).join('')}</div>
 <div class="faqContact"><h2>Undrar du något mer?</h2><p>Skriv till oss på <a href="https://www.instagram.com/bjudora/" target="_blank" rel="noopener">Instagram</a> eller <a href="https://www.tiktok.com/@bjudoraa" target="_blank" rel="noopener">TikTok</a>.</p><a href="#help">Se hur du beställer →</a></div>
 </main>`+bottom;
 const field=document.querySelector('#findFaq'), buttons=[...root.querySelectorAll('.filter button')];
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function filter(selected){
  const words=normalize(field.value.trim()).split(/\s+/).map(w=>({gastnamn:'namn',kostnad:'kost',swish:'betala',sms:'sms',rsvp:'osa',custom:'egen design',express:'kort varsel',deadline:'leverans',fotografi:'bild',foto:'bild',bilder:'bild',avbokning:'avbok',betalning:'betala'}[w]||w));
  let count=0;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  root.querySelectorAll('.topic').forEach((el,i)=>{
   let any=false;
   el.querySelectorAll('details').forEach(d=>{
    const content=normalize(d.querySelector("summary").textContent+" "+d.querySelector("p").textContent);
    d.hidden=!!(selected && selected!==i+1)||!words.every(w=>content.includes(w));
    if(!d.hidden){count++;any=true}else d.open=false;
   });
   el.hidden=!any
  });
  document.getElementById('matches').textContent=count===0?'Ingen träff. Prova ett kortare sökord eller välj ett ämne.':field.value.trim()?count+(count===1?' träff':' träffar'):'';
 }
 buttons.forEach((b,i)=>b.onclick=()=>{field.value='';filter(i)});
 field.oninput=()=>filter(0)
}

function info(k) {
  const custom = k === "custom";
  document.title = (custom ? "Egen design" : "Så beställer du") + " · Bjudora";
  root.innerHTML =
    heading(k) +
    '<main class="store information">' +
    (custom
      ? `<small>Pris på förfrågan</small><h1>En helt egen design</h1><p>Beskriv färger, bilder och känslan du vill ha. Välj ett tillfälle för att börja skriva en prisförfrågan.</p><div class="occasions">${["Bröllop", "Födelsedag", "Student", "Babyshower", "Dop", "Förlovning", "Save the date", "Graviditetsbesked", "Eid & iftar", "Företagsevent", "Releasefest", "Årsdag", "Annat"].map((x) => '<button data-ask="" data-event="' + (x === "Annat" ? "" : x) + '">' + x + "</button>").join("")}</div><p><a href="#faq">Vanliga frågor om egen design och pris →</a></p><a href="#all">Utforska färdiga mallar →</a>`
      : `<h1>Så beställer du</h1><ol><li><b>Välj en design.</b> Prova ett exempel eller beskriv en egen idé.</li><li><b>Fråga via Instagram eller TikTok.</b> Kopiera förslaget och skicka det i ett direktmeddelande till @bjudora på Instagram eller @bjudoraa på TikTok. Ange gärna när inbjudan behövs.</li><li><b>Stäm av innan du beställer.</b> Kom överens om pris, ändringar, betalning och leverans. Du får en länk som du själv delar med gästerna.</li></ol><p><a href="#faq">Vanliga frågor om pris, leverans och OSA →</a></p><a class="pill" href="#all">Välj design →</a>`) +
    "</main>" +
    bottom;
}
function render() {
  clearInterval(timer);
  if (popup.open) popup.close();
  const k = document.body.dataset.design || location.hash.slice(1) || "home";
  if (["home", "all", ...Object.keys(categories)].includes(k))
    return gallery(k);
  if(k==="faq") return faq();
  if (["help", "custom"].includes(k)) return info(k);
  if (cards.has(k)) return detail(cards.get(k));
  if (Object.hasOwn(items, k)) return invite(k, items[k], true);
  if (!Object.hasOwn(designs, k)) {
    document.title = "Länken hittades inte · Bjudora";
    root.innerHTML =
      heading() +
      '<main class="store information"><h1>Vi hittar inte den här sidan</h1><a class="pill" href="#all">Se alla designer</a></main>' +
      bottom;
    return;
  }
  const d = designs[k],
    names = d.names.join(" & "),
    date = new Date(d.date),
    where = d.place + ", " + d.address;
  document.title = names + " · " + fmt(date);
  root.innerHTML = `<div class="page ${k}">${d.demo ? demoBar(k) : ""}
 <div class="layout"><div class="left">${paper(k)}<button class="cta" id="open">Öppna inbjudan ↓</button></div>
 <div class="details"><section id="welcome"><small>${d.type}</small><h2>Vi hoppas du kommer</h2><p>${d.intro}</p><button id="reply" class="cta primary">${d.demo ? "Prova OSA i demon" : "Svara på inbjudan"}</button><div class="clock"></div></section>
 <section><small>${fmt(date)}</small><h2>Dagens program</h2>${d.events.map((v, i) => `<div class="row"><time>${d.times[i]}</time>${v}</div>`).join("")}</section>
 <section><small>Här ses vi</small><h2>${d.place}</h2><p>${d.address}</p><div class="links"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}">Vägbeskrivning ›</a><a id="cal" download="${k}.ics">${d.demo ? "Spara exempeldatum" : "Spara i kalendern"} ↓</a></div><details><summary>Klädkod</summary><p>${d.dress}</p></details></section>
 <section id="osa"><small>OSA senast ${fmt(d.osa, false)}</small><h2>Kan du komma?</h2>${d.demo ? '<p class="note">Testa med ett påhittat namn. Inga svar sparas eller skickas i demon.</p>' : ""}
 <form name="${k}" method="post"><input type="hidden" name="form-name" value="${k}"><label>Ditt namn<input required maxlength="80" name="namn" placeholder="För- och efternamn" autocomplete="off"></label>
 <label>Ditt svar<select required name="svar"><option value="">Välj svar</option><option>Ja, jag kommer gärna</option><option>Nej, jag kan tyvärr inte komma</option></select></label><button class="cta primary">${d.demo ? "Testa OSA" : "Skicka svar"}</button></form><div role="status" id="msg"></div></section>
 <div class="end">${names}</div>${d.demo ? '<button class="ask demoask" data-ask>Be om pris för inbjudan →</button>' : ""}</div></div></div>`;
  const el = (s) => root.querySelector(s);
  const go = (s) =>
    el(s).scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  el("#open").onclick = () => go("#welcome");
  el("#reply").onclick = () => go("#osa");
  function tick() {
    let t = Math.floor((date - Date.now()) / 1000);
    el(".clock").innerHTML =
      t <= 0
        ? "♥"
        : [
            Math.floor(t / 86400),
            Math.floor(t / 3600) % 24,
            Math.floor(t / 60) % 60,
            t % 60,
          ]
            .map(
              (n, i) =>
                "<div><b>" +
                String(n).padStart(2, "0") +
                "</b><small>" +
                ["Dagar", "Tim", "Min", "Sek"][i] +
                "</small></div>",
            )
            .join("");
  }
  tick();
  timer = setInterval(tick, 1000);
  const utc = (t) => t.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  el("#cal").href =
    "data:text/calendar;charset=utf-8," +
    encodeURIComponent(
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Bjudora//SV",
        "BEGIN:VEVENT",
        "UID:" + utc(date) + "-" + k + "@bjudora",
        "DTSTAMP:" + utc(new Date()),
        "DTSTART:" + utc(date),
        "SUMMARY:" + d.type + " – " + names,
        "LOCATION:" + where.replaceAll(",", "\\,"),
        "END:VEVENT",
        "END:VCALENDAR",
        "",
      ].join("\r\n"),
    );
  const f = el("form"),
    msg = el("#msg");
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (!f.namn.value.trim()) {
      msg.textContent = "Skriv ett namn först.";
      return f.namn.focus();
    }
    if (d.demo) {
      msg.textContent = "Tack! Du har provat OSA. Inget svar skickades.";
      f.reset();
      return;
    }
    const btn = f.querySelector("button");
    btn.disabled = true;
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(f)).toString(),
      });
      if (!res.ok) throw Error();
      f.hidden = true;
      msg.textContent = "Tack för ditt svar!";
    } catch {
      btn.disabled = false;
      msg.textContent =
        "Svaret kunde inte skickas. Försök igen eller kontakta paret.";
    }
  };
  window.scrollTo(0, 0);
}
let lastView = "";
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function navigate() {
  const current = location.hash.slice(1) || "home";
  if (popup.open) popup.close();
  render();
  const previous = catalog[lastView];
  const back =
    previous && [previous.group, "all", "home"].includes(current)
      ? root.querySelector('.product>a[href="#' + lastView + '"]')
      : null;
  if (back) {
    back.focus({ preventScroll: true });
    back.scrollIntoView({ block: "center" });
  } else {
    root.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  lastView = current;
}
window.onhashchange = navigate;
navigate();
