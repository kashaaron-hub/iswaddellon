"use strict";
/* One theme per weekday, Sunday first. */
const IMG = {"frog": "banners/frog.webp", "octopus": "banners/octopus.webp", "orca": "banners/orca.webp", "ship": "banners/ship.webp", "skeleton": "banners/skeleton.webp", "sunset": "banners/sunset.webp", "wave": "banners/wave.webp"};
const u = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const tile = (w, h, x) => u(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${x}</svg>`);
const bolt = (x, y, c) => `<path d="M${x} ${y}l26 -4 -14 30 24 -4 -42 58 10 -40 -20 4z" fill="${c}"/>`;
/* p: the owner's own palette for each deck, from their page. mo, mi and ev are the morning, midday and evening windows; the afternoon takes flash. light: the main panel is cream when it's on. */
/* the owner's deck names and day order, Sunday first */
const THEMES = [
 {k:"ship", n:"Night Watch", font:"Shrikhand", alt:"A tall ship runs through turquoise waves under a full moon",
  p:{aqua:"#50ddcc", flash:"#ffbf45", punch:"#ff3b28", mo:"#ff8976", ev:"#c79ded", wall:"#694b89", out:"#11112d", paper:"#ffebc0", board:"#0d173c", type:"#fff2cd", sub:"#d5d3e5", wind:"#5af9de", gust:"#ff9c6b", mi:"#60dec6"},
  pat:tile(120,60,`<path d="M0 44q30 -44 60 0q30 -44 60 0" fill="none" stroke="#5a49b8" stroke-width="7"/><path d="M0 60q30 -34 60 0q30 -34 60 0" fill="none" stroke="#3a7fae" stroke-width="4"/>`)},
 {k:"octopus", n:"Eight Arms", font:"Knewave", alt:"A pink octopus rides a checkerboard surfboard",
  p:{aqua:"#16e4ed", flash:"#ffea00", punch:"#ff3c17", mo:"#ff834c", ev:"#ff71ad", wall:"#ce2100", out:"#301512", paper:"#ffefce", board:"#171020", type:"#fffdf4", sub:"#d5d3e5", wind:"#13f2ed", gust:"#ff6b86", mi:"#16e4ed"},
  pat:tile(96,96,`<path d="M0 0h24v24H0zM24 24h24v24H24zM48 0h24v24H48zM72 24h24v24H72zM0 48h24v24H0zM48 48h24v24H48zM24 72h24v24H24zM72 72h24v24H72z" fill="#ff7a1c"/>`)},
 {k:"frog", n:"Air Time", font:"Rubik Wet Paint", alt:"A neon green frog pops off a breaking wave",
  p:{aqua:"#61edec", flash:"#cdff25", punch:"#fd27a0", mo:"#bd9eff", ev:"#ff6cb7", wall:"#6822c5", out:"#200f3e", paper:"#fffaf0", board:"#1c0d31", type:"#fffdf4", sub:"#d5d3e5", wind:"#a5f740", gust:"#ff62b8", mi:"#61edec"},
  pat:tile(200,200,`${bolt(40,20,"#b6ff1c")}${bolt(140,110,"#8a3bf0")}<g fill="#d9ff7a"><circle cx="20" cy="150" r="2.500"/><circle cx="100" cy="60" r="2"/><circle cx="170" cy="40" r="3"/><circle cx="90" cy="170" r="2.500"/></g>`)},
 {k:"orca", n:"Wild Bloom", font:"Chango", alt:"An orca leaps over the waves between tropical flowers",
  p:{aqua:"#62e3c3", flash:"#ffda56", punch:"#ff327e", mo:"#ff8eca", ev:"#ffa16d", wall:"#d72166", out:"#44162b", paper:"#fff8de", board:"#fff2e0", type:"#110b14", sub:"#463344", wind:"#00625e", gust:"#bf0c5d", light:1, mi:"#62e3c3"},
  pat:tile(160,48,`<path d="M0 12q20 -18 40 0t40 0 40 0 40 0M0 36q20 -18 40 0t40 0 40 0 40 0" fill="none" stroke="#ff86bd" stroke-width="9"/>`)},
 {k:"skeleton", n:"Bluff Bones", font:"Anton", slant:1, alt:"A skeleton kiteboarder carves through bright blue surf",
  p:{aqua:"#00edee", flash:"#fff500", punch:"#ff2496", mo:"#ff9153", ev:"#ff73c6", wall:"#2225ef", out:"#100d26", paper:"#fffaf0", board:"#11111c", type:"#fffdf4", sub:"#d5d3e5", wind:"#00f8ed", gust:"#ff4ca7", mi:"#00edee"},
  pat:tile(220,220,`<path d="M-20 120L120 -20h40L-20 160zM60 240L240 60v34L94 240z" fill="#4a4aff"/><path d="M-20 176L176 -20h12L-20 188z" fill="#ff2fa0"/><path d="M-20 196L196 -20h7L-20 203z" fill="#5ff0f2"/>`)},
 {k:"wave", n:"Poolside", font:"Permanent Marker", alt:"A sun in dark glasses framed by a turquoise wave and hibiscus",
  p:{aqua:"#38e0d2", flash:"#ffe151", punch:"#ff406e", mo:"#ff9284", ev:"#bb98fc", wall:"#009d99", out:"#073d43", paper:"#fff8dc", board:"#fef9e3", type:"#12132a", sub:"#32324a", wind:"#006762", gust:"#c11557", light:1, mi:"#38e0d2"},
  pat:tile(200,140,`<path d="M20 60l24 -16 8 26zM100 128l20 -14 6 22z" fill="#ff6f86" stroke="#07302f" stroke-width="3"/><path d="M130 30l14 14 6 -16 14 14 6 -16" fill="none" stroke="#8f6be8" stroke-width="7"/><path d="M160 84l16 -4 -9 18 14 -2 -26 32 7 -22 -12 2z" fill="#ffe21f" stroke="#07302f" stroke-width="3"/><path d="M20 112l8 8M36 108l4 10M84 24l8 8" stroke="#07302f" stroke-width="4" stroke-linecap="round"/>`)},
 {k:"sunset", n:"Last Light", font:"Racing Sans One", alt:"A rider crosses the sunset below the Waddell bluffs",
  p:{aqua:"#61deff", flash:"#ff9874", punch:"#fc0dac", mo:"#b7a3ff", ev:"#fa80cb", wall:"#991276", out:"#1d0837", paper:"#fffaf0", board:"#150e31", type:"#fffdf4", sub:"#d5d3e5", wind:"#5beeff", gust:"#ff6ab7", mi:"#61deff"},
  pat:tile(64,64,`<path d="M0 .5H64M.5 0V64" stroke="#ff7be0" stroke-width="1.500"/>`)}];
const FULL = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], DAYNAMES = FULL.map(d => d.slice(0, 3));
const pacificDay = () => FULL.indexOf(new Intl.DateTimeFormat("en-US", {weekday:"long", timeZone:"America/Los_Angeles"}).format(new Date()));
const $ = (s, r = document) => r.querySelector(s), PTS = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"], pt = d => PTS[Math.round(d / 22.5) % 16];
const RIDE = 16.7, WIN = [["Morning","10 AM–12","10–12",0,4],["Midday","12–2 PM","12–2",4,8],["Afternoon","2–5 PM","2–5",8,14],["Evening","5–7:30 PM","5–7:30",14,19]];
const S = {look:"dark", lay:"top", sign:"2", nx:"wed", deck:null, dow:pacificDay(), tab:"today", unit:"mph", win:2, at:null};
const sp = v => Math.round(S.unit === "mph" ? v : v / 1.15078), un = () => S.unit === "mph" ? "mph" : "knots";
const clock = i => { const m = 600 + i * 30, h = Math.floor(m / 60); return `${h % 12 || 12}${m % 60 ? ":30" : ""} ${h < 12 ? "AM" : "PM"}`; };
const avg = (a, i, j) => a.slice(i, j + 1).reduce((x, y) => x + y, 0) / (j - i + 1);
const real = () => true, night = () => false, RN = () => LV.s && when(LV.s), F = () => liveView(RN()?.after ? "tomorrow" : S.tab);
const mood = () => night() || real() && RN()?.night ? "night" : F().status;
const themeDay = () => (S.dow + (S.tab === "tomorrow" ? 1 : 0)) % 7;
const VERDICT = {today:{on:"It's on.", maybe:"Maybe.", off:"It's off.", storm:"Experts only."}, tomorrow:{on:"Looks on.", maybe:"Could go.", off:"Looks off.", storm:"Experts only."}};

const col = k => `var(--w${k})`;
/* the deck's own colors, always at full strength: only the sign at the top changes with the wind */
/* Turns the tracker's status.json into what this page draws. Rules, shared with waddellwind.com's index.html:
   the call comes only from the leading model; nothing is filled in when it is missing; a forecast is never called a reading;
   the summer models' window odds are used in season only; an old file is never shown as today's call. */
const TZ = "America/Los_Angeles", K = 1.15078, STALE = 45, DEAD = 180, has = v => v != null;
const LV = {s:null, now:() => window.IIO_NOW ? new Date(window.IIO_NOW) : new Date()};
const parts = d => Object.fromEntries(new Intl.DateTimeFormat("en-CA", {timeZone:TZ, hourCycle:"h23", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit"}).formatToParts(d).map(p => [p.type, p.value]));
const dayOf = d => { const p = parts(d); return `${p.year}-${p.month}-${p.day}`; }, hourOf = d => { const p = parts(d); return +p.hour + p.minute / 60; };
const hrs = h => { const m = ((Math.round(h * 60) % 1440) + 1440) % 1440, H = Math.floor(m / 60); return `${H % 12 || 12}:${String(m % 60).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`; };
const shiftDay = (d, n) => { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const dowOf = d => new Date(d + "T12:00:00Z").getUTCDay();
const ago = m => m < 90 ? `${Math.round(m)} minutes ago` : m < 2880 ? `${Math.round(m / 60)} hours ago` : `${Math.round(m / 1440)} days ago`;
const toMph = t => String(t || "").replace(/(\d+(?:\.\d+)?)(?:([–-])(\d+(?:\.\d+)?))? ?kts?\b/g, (_, a, d, b) => `${Math.round(a * K)}${b ? d + Math.round(b * K) : ""} mph`);
const word = d => ["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(d / 45) % 8];
const evening = s => { const m = s.models || {}; return (s.ndf_engine === "ndf2" && m["WWF-NDF-2"]) || m["WWF-NDF-1"] || m["WWF-NDF-2"] || null; };

/* which days the two tabs are, and whether it is night. After sunset the page is about tomorrow; before dawn it is about today. */
function when(s) {
  const now = LV.now(), today = dayOf(now), h = hourOf(now), sun = s.sunset && dayOf(new Date(s.sunset)) === today ? hourOf(new Date(s.sunset)) : null;
  const after = sun != null ? h >= sun : h >= 20.5;
  return {today, next:shiftDay(today, 1), h, after, night:after || h < 5.5, age:(now - new Date(s.generated_at)) / 6e4};
}
function series(fc) {
  const by = new Map(((fc || {}).hours || []).filter(Boolean).map(h => [h.hour, h])), line = k => Array.from({length:20}, (_, i) => {
    const a = by.get(10 + (i >> 1))?.[k], b = by.get(11 + (i >> 1))?.[k];
    return i % 2 ? (!has(a) ? null : !has(b) ? (i === 19 ? a * K : null) : (a + b) / 2 * K) : has(a) ? a * K : null;
  });
  const gust = line("gust_kt");
  return {wind:line("wind_kt"), gust:gust.some(has) ? gust : null, degs:Array.from({length:20}, (_, i) => by.get(10 + (i >> 1))?.direction_deg ?? null)};
}
/* the call is one of: on, maybe, off, storm (experts only), wait (not called, missing or too old to trust) */
function callOf(c) {
  if (!c || !c.status) return "wait";
  if (/experts only/i.test(c.headline || "")) return "storm";
  if (/not called yet|can't call/i.test(c.headline || "")) return "wait";
  return {green:"on", orange:"maybe", red:"off"}[c.status] || "wait";
}
function liveView(tab) {
  const s = LV.s, w = s && when(s), td = tab === "today", dead = !s || w.age > DEAD;
  const blank = {status:"wait", wind:Array(20).fill(null), gust:null, degs:Array(20).fill(null), avgs:[null,null,null,null], ch:null, hot:[0,0,0,0], pct:null, deg:null, pk:-1, passed:[], best:null, now:null, facts:[], src:"", at:""};
  if (!s && LV.busy) return {...blank, verdict:"Hold on.", text:"Checking the wind."};
  if (dead) return {...blank, verdict:"Can't call it.", text:s ? `The forecast stopped updating ${ago(w.age)}, so there's no call you should trust right now. Look again soon.` : "The forecast isn't loading. Check your connection and try again.", at:s ? `Last update ${ago(w.age)}` : "No forecast"};
  const made = dayOf(new Date(s.generated_at)), c = td ? made === w.today ? (s.models || {})[s.default_model] : null : evening(s), date = td ? w.today : w.next, fresh = td || (c && c.forecast_date === date);
  const status = fresh ? callOf(c) : "wait", fc = [s.forecast, s.forecast_next].find(f => f && f.date === date), f = series(fc), winter = s.mode === "winter";
  const sc = s.summer_calls, ws = s.window_strength, key = td && !winter && sc && sc.calls && sc.date === w.today ? (ws && sc.calls[ws.call] ? ws.call : ["evening","afternoon","midday","morning"].find(k => sc.calls[k])) : null;
  const od = key ? sc.calls[key].windows || {} : null, ids = ["morning","midday","afternoon","evening"], ch = od ? ids.map(k => od[k]?.rideable_pct ?? null) : null;
  const mean = (i, j) => { const x = f.wind.slice(i, j + 1).filter(has); return x.length ? x.reduce((a, b) => a + b, 0) / x.length : null; };
  const avgs = WIN.map(([, , , i, j], k) => od?.[ids[k]]?.avg_mph ?? mean(i, j)), passed = WIN.map(([, , , , j]) => td && w.h >= 10 + j / 2);
  const open = [0,1,2,3].filter(k => !passed[k]), top = a => open.filter(k => a && has(a[k])).sort((x, y) => a[y] - a[x])[0];
  const best = status === "on" || status === "maybe" ? (ch ? top(ch) : null) : status === "storm" ? top(avgs) : null;
  const pk = f.wind.reduce((k, v, i) => has(v) && (k < 0 || v > f.wind[k]) ? i : k, -1), deg = pk < 0 ? null : f.degs[pk];
  const v = {...f, status, avgs, ch, hot:ids.map(k => od?.[k]?.nuke_pct ?? 0), passed, best:best ?? null, pct:fresh && has(c?.chance_pct) && status !== "wait" ? c.chance_pct : null, deg, pk, model:od,
    src:pk < 0 ? "" : `${od ? "Ride window numbers are from our model. The line is the" : "Wind numbers are the"} ${(fc || {}).model === "NWS hourly forecast" || !(fc || {}).model ? "National Weather Service forecast" : fc.model} for the beach, not a live reading.`,
    now:td && w.h > 10 && w.h < 19.5 ? (w.h - 10) * 2 : null, at:td ? (w.age > STALE ? `Last update ${ago(w.age)}` : `Updated ${hrs(hourOf(new Date(s.generated_at)))}`) : "Evening forecast"};
  const surf = td && s.surf_warning; if (surf) { v.alert = toMph(surf.text); v.level = surf.level; }
  if (status === "storm" && c.if_condition && !/^\s*$/.test(c.if_condition)) v.safety = toMph(c.if_condition);
  /* fact 1: the stretch to aim for. Only what a model or the hourly forecast actually says. */
  const h12 = h => hrs(h).replace(":00", ""), win = fc && fc.window;
  v.facts = [status === "off" || status === "wait" ? ["Best window", status === "off" ? "None" : "–", ""] : best != null ? [status === "storm" ? "Windiest" : "Best window", WIN[best][2], best ? " PM" : ""] : win && has(win.start_hour) && has(win.end_hour) && (!td || win.end_hour > w.h) ? ["Best window", `${h12(win.start_hour).replace(/ [AP]M/, "")}–${h12(win.end_hour).replace(/ PM/, "")}`, " PM"] : ["Best window", "TBD", ""],
    od && best != null && status !== "storm" ? ["Average wind", avgs[best]] : ["Peak wind", pk < 0 ? null : f.wind[pk]], ["Direction", deg]];
  v.text = talk(s, v, c || {}, td, w, winter);
  v.verdict = status === "wait" ? (td && w.h < 9.5 ? "Not yet." : "Can't call it.") : VERDICT[tab][status];
  return v;
}
/* One to three short sentences in rider talk. Every clause is switched on by something in the data. */
function talk(s, v, c, td, w, winter) {
  const time = /^(Likely|If it comes|Don't write it off)/.test(c.timing || "") ? c.timing.replace(/(\d)(am|pm)\b/g, (_, d, m) => `${d} ${m.toUpperCase()}`) : "", light = v.pk >= 0 && v.wind[v.pk] < RIDE, wrong = v.pk >= 0 && has(v.deg) && v.wind[v.pk] >= 5 && (v.deg < 265 || v.deg > 345);
  const peak = v.pk >= 0 && !light && (!td || w.h < 10 + v.pk / 2) ? `Strongest around ${hrs(10 + v.pk / 2).replace(":00", "")}.` : "", fogged = td && s.fog && has(s.fog.coast) && s.fog.coast >= .85 && w.age < STALE;
  const wind = [light ? "light wind" : "", wrong ? `it's coming from the ${word(v.deg)}` : ""].filter(Boolean).join(" and ");
  if (v.status === "wait") return td ? (w.h < 9.5 ? "Too early to say. The first real call lands around 9 AM." : "There isn't enough data for a call right now. Look again in a bit.") : "Tomorrow's forecast isn't out yet. It lands this evening.";
  if (v.status === "storm") return td ? "Big south wind ahead of a storm, with nasty gusts and squalls. If you have to ask, sit this one out." : "Tomorrow looks like storm wind from the south. That's experts only, and most people should sit it out.";
  if (td) {
    if (v.status === "on") return ["Looks good to go.", time, peak].filter(Boolean).join(" ");
    if (v.status === "maybe") return ["Could go either way.", time, winter ? "It needs the wind to swing around to the northwest and hold." : "Keep an eye on Año Nuevo: once the wind there swings northwest, it's go time."].filter(Boolean).join(" ");
    return [w.h > 14 ? "Not happening today." : "Not happening.", wind ? `Expect ${wind.replace(/^it's/, "wind that's").replace("and it's", "that's")}${fogged ? ", with fog sitting on the coast" : ""}.` : fogged ? "Fog is sitting on the coast." : "", time].filter(Boolean).join(" ");
  }
  const later = c.check_back ? `The real call lands at ${c.check_back.replace(":00", "")}.` : "The real call lands in the morning.";
  return [{on:"Tomorrow looks like a good one.", maybe:"Tomorrow has a shot.", off:"Tomorrow doesn't look like it."}[v.status], time, v.status === "off" && wind ? `Expect ${wind.replace(/^it's/, "wind that's").replace("and it's", "that's")}.` : v.status === "off" ? "" : peak, later].filter(Boolean).join(" ");
}
/* Owner, 2027-01-01: only in a drought. If today or tomorrow is green the page already says so, and this stays away.
   Otherwise, when the answer is "off": the next day that looks good, as a guess. Tomorrow comes from our evening call, with a start time if the hourly forecast has one.
   Days after that come from the week-ahead forecast (s.week = {made, days:[{date, chance_pct}]}), by day only: its first day at 50% or better was the exact day
   50 to 78% of the time up to 3 days out and 42% or less after that (week-ahead-2027-01-01.md), so farther days say "around". No week data: tomorrow or nothing. */
const LONG = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], NONE_YET = {when:"Nothing clear yet", sub:"That can change fast, so check back."};
const GUESS = "Best guess for now. Check back for updates.";
function nextGood(s, tab) {
  const w = when(s), from = tab === "tomorrow" ? 2 : 1, wk = s.week && LV.now() - new Date(s.week.made) < 36 * 36e5 && Array.isArray(s.week.days) ? s.week.days.filter(d => d && d.date && has(d.chance_pct)) : null;
  if (!w.after && dayOf(new Date(s.generated_at)) === w.today && callOf((s.models || {})[s.default_model]) === "on") return null;
  for (let n = from; n <= 7; n++) {
    const date = shiftDay(w.today, n), d = wk && wk.find(x => x.date === date);
    if (n === 1) {
      const c = evening(s), st = c && c.forecast_date === date ? callOf(c) : "wait";
      if (st === "on") return null;
      if (st === "maybe") {
        const fc = [s.forecast, s.forecast_next].find(f => f && f.date === date), h = fc && fc.window && fc.window.start_hour;
        return {when:`Maybe tomorrow${has(h) && h >= 9 && h < 19 ? ` around ${hrs(h).replace(":00", "")}` : ""}`, sub:GUESS};
      }
      if (st !== "wait") continue;
      if (d && d.chance_pct >= 70) return null;
    }
    if (!d || d.chance_pct < 50) continue;
    const day = n === 1 ? "tomorrow" : (n === 7 ? "next " : "") + LONG[dowOf(date)], t = (d.chance_pct < 70 ? "maybe " : "") + (n > 3 ? "around " : "") + day;
    return {when:t[0].toUpperCase() + t.slice(1), sub:GUESS};
  }
  return wk && wk.length > 3 ? NONE_YET : null;
}
function skin() {
  const t = THEMES[S.deck ?? themeDay()], p = t.p, look = p.light ? S.look : "", dark = look === "dark" || look === "deep", r = document.documentElement.style;
  const v = {g:p.wall, c0:p.flash, c1:p.aqua, c3:p.punch, w0:p.mo, w1:p.mi, w2:p.flash, w3:p.ev, wind:dark ? p.aqua : p.wind, gust:dark ? "#ff7fae" : p.gust, board:look === "dark" ? "#11111c" : look === "deep" ? p.out : p.board, type:dark ? "#fffdf4" : p.type, sub:dark ? "#d5d3e5" : p.sub,
    tb:p.light && !dark ? "#0c0b12" : p.flash, tt:p.light && !dark ? "#fffcef" : "#0c0b12", cream:p.paper, dot:`color-mix(in srgb,${p.wall} 75%,#07070b)`, pat:t.pat, po:.85 * (t.k === "sunset" ? .5 : 1), f:"none", glow:.6, font:`"${t.font}"`};
  Object.entries(v).forEach(([k, x]) => r.setProperty("--" + k, x));
  $("#rw").className = look === "split" ? "band" : ""; 
  $("#art").src = $("#dimg").src = IMG[t.k];
}
/* the answer as a sign. on, maybe, off, storm, night and wait (no call) each light it differently */

function sign(w, st, k, br) {
  const t = THEMES[S.deck ?? themeDay()], words = w.split(" "), first = words[0], rest = words.slice(1).join(" ");
  return `<span class="sg s${k} is-${st}${t.slant ? " slant" : ""}"><span class="sm">${st === "off" ? "Sorry" : "Hang on"}</span><span class="tx"><i>${first}</i>${rest ? `${br ? "<br>" : " "}<i>${rest}</i>` : ""}</span>${k === "3" ? `<svg aria-hidden="true"><rect class="dk0"/><rect class="lt"/></svg>` : ""}</span>`;
}
/* space the bulbs evenly: a whole multiple of three, so the running lights close the loop */
function bulbs(root) {
  root.querySelectorAll(".s3").forEach(e => { const em = parseFloat(getComputedStyle(e).fontSize), n = Math.max(12, Math.round(2 * (e.offsetWidth + e.offsetHeight) / (em * .27) / 3) * 3); e.querySelectorAll("rect").forEach((r, i) => { r.setAttribute("pathLength", n); r.style.strokeDasharray = i ? "0 3" : "0 1"; }); });
}
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function said() {
  const f = F();
  if (real()) return {f, w:RN()?.night && f.status !== "wait" ? "Lights out." : f.verdict, text:esc(f.text), at:f.at, alert:f.alert, level:f.level, tm:RN()?.after || S.tab === "tomorrow",
    facts:(f.facts || []).map(([a, b, x]) => a === "Direction" ? [a, b == null ? "–" : `${pt(b)}<small> ${b}°</small>`] : /wind$/.test(a) ? [a, b == null ? "–" : `${sp(b)}<small> ${un()}</small>`] : [a, `${b}<small>${x}</small>`])};

}
/* only when the answer is off: one small ticket with the next day that looks good */

function next(f) {
  if (f.status !== "off") return "";
  
  return ticket(LV.s && nextGood(LV.s, RN().after ? "tomorrow" : S.tab));
}
const ticket = n => n ? `<p class="next"><span class="mo">Next good session</span><b class="im">${n.when}</b><small>${n.sub}</small></p>` : "";
function say() {
  const st = mood(), {f, w, text, facts, at, alert, level, tm} = said();
  const chance = f.pct == null ? "" : f.status === "storm" ? `<b>${f.pct}% chance</b> of strong wind.` : `<b>${f.pct}% chance</b> of 2+ rideable hours${tm ? " tomorrow" : ""}.`;
  $("#say").innerHTML = `<div><div class="wall" style="--halo:${{on:"var(--c0)", maybe:"#ffb02e", storm:"#ff7a1a", off:"#ff3340", night:"#7f7bff", wait:"#000"}[st]};--ha:${{on:1, maybe:.5, storm:.7, off:S.sign === "1" ? .3 : 0, night:.4, wait:0}[st]}"><p class="v">${sign(w, st, S.sign)}</p></div><p class="word">${text} ${chance}</p>${next(f)}</div><dl class="facts">${facts.map(([a, b]) => `<div><dt class="mo">${a}</dt><dd class="im">${b}</dd></div>`).join("")}</dl>`;
  $("#alert").hidden = !alert; $("#alert").textContent = alert || ""; $("#alert").className = "alert" + (level === "caution" ? " caution" : "");
  $("#safe").hidden = !f.safety; $("#safe").textContent = f.safety || "";
  $("#at").textContent = at;
  const b = $("#big"), pop = S.lay === "sticker" || S.lay === "swap"; b.hidden = !pop; b.dataset.w = w; b.innerHTML = sign(w, st, S.sign); document.body.dataset.lay = S.lay; fit();
}
/* size the answer to the space it has, whatever the words and the deck's lettering */
function fit() {
  const lay = S.lay, pop = lay === "sticker" || lay === "swap", el = pop ? $("#big") : $("#say .v"), box = $(".ban"), W = box.clientWidth, H = box.clientHeight, small = innerWidth <= 640; if (!el || !W) return;
  const [mw, mh] = {big:[W - (small ? 36 : 90), small ? 170 : 300], top:[W - (small ? 36 : 90), small ? 170 : 300], sticker:[W * (small ? .86 : .66), H * (small ? .8 : .58)], swap:[W * .52 * .9, H * .88]}[lay];
  /* beside the art, use one line or two, whichever comes out bigger */
  const w = $("#big").dataset.w, size = br => { if (pop) el.innerHTML = sign(w, mood(), S.sign, br); el.style.fontSize = "100px"; const q = el.firstElementChild, hang = parseFloat(getComputedStyle(q).marginTop); return 100 * Math.min(mw / q.offsetWidth, mh / (q.offsetHeight + hang)); };
  const one = size(false), two = lay === "swap" && w.includes(" ") ? size(true) : 0;
  if (two && one >= two) size(false);
  el.style.fontSize = Math.max(one, two) + "px"; bulbs(el);
  document.body.style.setProperty("--drop", el.offsetHeight * .66 + 14 + "px");
}

const HOTV = 25;
/* open on the best window, or on the whole day when nothing is rideable */
const pick = () => { S.win = F().best; };
/* the wind direction in the middle of a window */
const pd = (f, i, j) => { const d = f.degs[(i + j) >> 1] ?? f.degs.slice(i, j + 1).find(has); return has(d) ? pt(d) : ""; };
function draw() {
  const f = F(), small = innerWidth <= 640, el = $(".gw"), W = el.clientWidth, H = small ? 215 : 280, storm = f.status === "storm"; if (!W) return;
  const none = !f.wind.some(has), xs = f.wind.map((v, i) => has(v) ? i : -1).filter(i => i >= 0);
  const trend = (i, j) => { const x = f.wind.slice(i, j + 1).filter(has); if (x.length < 2) return ""; const d = x[x.length - 1] - x[0]; return d > 1.6 ? "Building" : d < -1.6 ? "Easing" : "Steady"; };
  $(".win").innerHTML = WIN.map(([n, l, s, i, j], k) => `<button type="button" data-w="${k}" class="${f.passed[k] ? "gone" : ""}" aria-pressed="${S.win === k}" style="--w:${col(k)}"><span class="im">${small && n === "Afternoon" ? "Aft'noon" : n}</span><span class="mo">${small ? s : l}</span><span class="im n">${has(f.avgs[k]) ? `${sp(f.avgs[k])}<small>${un()}</small>` : "–"}</span>${f.passed[k] ? "<span>Passed</span>" : f.ch && has(f.ch[k]) ? `<span>${f.ch[k]}%<span class="x"> chance ${storm ? "it's windy" : "rideable"}</span></span>` : ""}<span class="x">${[trend(i, j), pd(f, i, j)].filter(Boolean).join(" · ")}</span>${f.hot[k] >= 10 && !f.passed[k] ? `<span class="x">${f.hot[k]}% chance of ${sp(HOTV)}+</span>` : ""}${k === f.best && !storm ? `<span class="best">BEST</span>` : ""}</button>`).join("");
  const bot = H - 28, max = Math.max(32, ...[...f.wind, ...(f.gust || [])].filter(has)) * 1.32, X = i => i / 19 * W, Y = v => bot - v / max * (bot - 8), cs = [0,1,2,3].map(col);
  /* a smooth line through each unbroken run of hours; a gap in the forecast stays a gap */
  const runs = a => { const r = []; a.forEach((v, i) => { if (!has(v)) return; if (i && has(a[i - 1])) r[r.length - 1].push(i); else r.push([i]); }); return r; };
  const path = (a, r) => r.map((i, n) => { if (!n) return `M${X(i)} ${Y(a[i])}`; const p = k => a[r[Math.max(0, Math.min(r.length - 1, k))]], t = X(1) / 3; return `C${X(i - 1) + t} ${Y(p(n - 1) + (p(n) - p(n - 2)) / 6)} ${X(i) - t} ${Y(a[i] - (p(n + 1) - p(n - 1)) / 6)} ${X(i)} ${Y(a[i])}`; }).join(""), lines = (a, st) => a ? runs(a).map(r => `<path d="${path(a, r)}" fill="none" ${st}/>`).join("") : "";
  let g = WIN.map(([, , , i, j], k) => `<rect x="${X(i)}" width="${X(j) - X(i)}" height="${bot}" style="fill:${cs[k]}" opacity="${S.win === k ? .28 : .1}"/><path d="M${X(i)} 0H${X(j)}" style="stroke:${cs[k]}" stroke-width="4"/>${k ? `<path d="M${X(i)} 0V${bot}" style="stroke:${cs[k]}" opacity=".7" stroke-dasharray="6 5"/>` : ""}`).join("");
  const step = S.unit === "mph" ? 8 : 9.2063, gut = innerWidth > 860; for (let v = step; v < max * .86; v += step) g += `<path d="M0 ${Y(v)}H${W}" style="stroke:var(--type)" opacity=".22" stroke-dasharray="6 6"/><text x="${gut ? -12 : 5}" y="${Y(v) + (gut ? 5 : -4)}" text-anchor="${gut ? "end" : "start"}">${sp(v)}</text>`;
  const above = !has(f.wind[18]) || f.wind[18] <= RIDE;
  g += runs(f.wind).map(r => `<path d="${path(f.wind, r)}L${X(r[r.length - 1])} ${bot}L${X(r[0])} ${bot}Z" fill="url(#ar)"/>`).join("") + `<path d="M0 ${Y(RIDE)}H${W}" style="stroke:var(--type)" stroke-width="2" stroke-dasharray="2 5"/><text x="${W - 6}" y="${Y(RIDE) + (above ? -8 : 19)}" text-anchor="end" style="fill:var(--type);paint-order:stroke;stroke:var(--board);stroke-width:5px">Rideable ${sp(RIDE)}+</text>`;
  g += lines(f.gust, 'style="stroke:var(--gust)" stroke-width="3" stroke-dasharray="9 6"') + lines(f.wind, 'style="stroke:var(--wind);opacity:calc(.35*var(--glow))" stroke-width="13"') + lines(f.wind, 'style="stroke:var(--wind)" stroke-width="5"');
  if (has(f.now)) g += `<rect width="${X(f.now)}" height="${bot}" style="fill:var(--board)" opacity=".55"/><path d="M${X(f.now)} 0V${bot}" style="stroke:var(--c0)" stroke-width="3"/><text x="${X(f.now) + (f.now < 3 ? 7 : -7)}" y="${bot - 9}" text-anchor="${f.now < 3 ? "start" : "end"}" style="fill:var(--type)">Now</text>`;
  for (let i = 0; i < 19; i += small ? 4 : 2) g += `<text x="${i ? X(i) : 0}" y="${H - 6}" text-anchor="${i ? "middle" : "start"}">${clock(i).replace(" ", "").toLowerCase()}</text>`;
  const pk = f.pk, at = none ? -1 : S.at == null ? pk : has(f.wind[S.at]) ? S.at : xs.reduce((a, b) => Math.abs(b - S.at) < Math.abs(a - S.at) ? b : a);
  if (!none) g += `<path d="M${X(at)} 30V${bot}" style="stroke:var(--type)" stroke-width="2" stroke-dasharray="4 4"/>${f.gust && has(f.gust[at]) ? `<circle cx="${X(at)}" cy="${Y(f.gust[at])}" r="6" style="fill:var(--gust);stroke:var(--type)" stroke-width="3"/>` : ""}<circle cx="${X(at)}" cy="${Y(f.wind[at])}" r="8" style="fill:var(--wind);stroke:var(--type)" stroke-width="3"/>`;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${none ? "No hourly wind forecast" : `Wind graph. Peak ${sp(f.wind[pk])} ${un()} at ${clock(pk)}.`}"><defs><linearGradient id="ar" x2="0" y2="1"><stop style="stop-color:var(--wind)" stop-opacity=".5"/><stop offset="1" style="stop-color:var(--wind)" stop-opacity=".12"/></linearGradient></defs>${g}</svg><div class="tip">${none ? "No hourly forecast yet" : `${S.at == null ? "Peak " : ""}${clock(at)} · ${sp(f.wind[at])} ${un()}${f.gust && has(f.gust[at]) ? ` · Gust ${sp(f.gust[at])}` : ""}`}</div>`;
  const tip = $(".tip", el), h = tip.offsetWidth / 2; tip.style.left = Math.min(W - h, Math.max(h, none ? W / 2 : X(at))) + "px";
  $("#kg").hidden = !f.gust; $("#src").hidden = !f.src; $("#src").textContent = f.src || "";
  if (none && !f.avgs.some(has)) return void ($("#det").innerHTML = "There's no hourly forecast to show yet.");
  if (S.win == null || !has(f.avgs[S.win])) return void ($("#det").innerHTML = `<b>Whole day:</b> ${none ? "" : `averaging ${sp(xs.reduce((a, i) => a + f.wind[i], 0) / xs.length)} ${un()}${has(f.deg) ? ` from the ${pt(f.deg)}` : ""}, strongest around ${clock(pk)}.`} Pick a ride window for its details.`);
  const [n, l, , i, j] = WIN[S.win];
  const gu = f.gust ? f.gust.slice(i, j + 1).filter(has) : [], dir = pd(f, i, j), tr = trend(i, j);
  $("#det").innerHTML = `<b>${n}, ${l}:</b> ${f.passed[S.win] ? "This window has passed. It averaged" : `${f.ch && has(f.ch[S.win]) ? `${f.ch[S.win]}% chance it's ${storm ? "windy, not a promise it's safe" : "rideable"}. ` : ""}${tr ? `${tr}${dir ? ` from the ${dir}` : ""}, averaging` : "Averaging"}`} ${sp(f.avgs[S.win])} ${un()}${f.passed[S.win] ? " in the forecast" : ""}${gu.length ? ` with gusts to ${sp(Math.max(...gu))}` : ""}.`;
}
function all() {
  const b = (attr, k, label, on, cls = "", sel = "pressed") => `<button type="button" class="${cls}" data-${attr}="${k}" aria-${sel}="${on}"${sel === "selected" ? ' role="tab"' : ""}>${label}</button>`;

  if (night() || real() && RN()?.after) S.tab = "today";
  $("#tabs").innerHTML = (night() || real() && RN()?.after ? [["today", "Tonight", 0]] : [["today","Today",0],["tomorrow","Tomorrow",1]]).map(([k, n, p]) => b("t", k, `${n}<small>${DAYNAMES[((real() && LV.s ? dowOf(RN().today) : S.dow) + p) % 7]}</small>`, S.tab === k, "im", "selected")).join("");
  $("#units").innerHTML = b("u", "mph", "mph", S.unit === "mph", "mo") + b("u", "kt", "knots", S.unit === "kt", "mo");
  skin(); say(); draw();
}
const dlg = $("#dlg");
function decks() {
  const on = S.deck ?? themeDay();
  $("#dk").innerHTML = [0,1,2,3,4,5,6].map(p => { const d = (S.dow + p) % 7, t = THEMES[d]; return `<button type="button" data-k="${d}" aria-pressed="${d === on}"><img src="${IMG[t.k].replace(".webp", "-small.webp")}" alt="${t.alt}" loading="lazy"><span>${t.n}<small class="mo">${p === 0 ? "Today" : p === 1 ? "Tomorrow" : FULL[d]}${d === on ? `<b class="ck"> ✓</b>` : ""}</small></span></button>`; }).join("");
}
/* a pick lasts for this visit only: it is never saved, so a reload goes back to the day's deck */
$("#deck").addEventListener("click", () => { decks(); dlg.showModal(); $("#dx").focus(); });
$("#dx").addEventListener("click", () => dlg.close());


dlg.addEventListener("click", e => { if (e.target === dlg) return dlg.close(); const b = e.target.closest("[data-k]"); if (!b) return; S.deck = +b.dataset.k; dlg.close(); skin(); say(); draw(); });
setInterval(() => { const d = pacificDay(); if (d !== S.dow) { S.dow = d; all(); if (dlg.open) decks(); } }, 30000);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-d],[data-l],[data-y],[data-s],[data-n],[data-t],[data-u],[data-w]"); if (!b) return; const d = b.dataset, id = Object.keys(d)[0], val = d[id];
  if (d.d) S.day = d.d; if (d.y) S.lay = d.y; if (d.s) S.sign = d.s; if (d.n) S.nx = d.n; if (d.l) S.look = d.l; if (d.t) S.tab = d.t; if (d.u) S.unit = d.u; if (d.w) S.win = S.win === +d.w ? null : +d.w; if (d.d || d.t) pick(); S.at = null; if (d.w) draw(); else all();
  const again = $(`[data-${id}="${val}"]`); if (again) again.focus({preventScroll:true});
});
const gw = $(".gw"), move = e => { const r = gw.getBoundingClientRect(); S.at = Math.max(0, Math.min(19, Math.round((e.clientX - r.left) / r.width * 19))); draw(); };
gw.addEventListener("pointermove", move); gw.addEventListener("pointerdown", move); gw.addEventListener("pointerleave", () => { S.at = null; draw(); });
let lastW = 0; const ro = new ResizeObserver(() => { if (gw.clientWidth !== lastW) { lastW = gw.clientWidth; draw(); fit(); } }); ro.observe(gw);
LV.busy = true;
/* the tracker's file, refreshed about every 15 minutes: from waddellwind.com, or straight from GitHub if that is down */
const SOURCES = ["https://waddellwind.com/status.json", "https://raw.githubusercontent.com/kashaaron-hub/waddell-wind-tracker-beta/status/status.json"];
async function get(url) {
  const r = await fetch(url + "?t=" + Math.floor(Date.now() / 6e4), {cache:"no-store", signal:AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined}); if (!r.ok) throw 0;
  const s = await r.json(); if (!s || !s.generated_at) throw 0; return s;
}
let started = false;
async function load() {
  for (const u of SOURCES) try { const s = await get(u); if (!LV.s || s.generated_at >= LV.s.generated_at) LV.s = s; if (when(LV.s).age < STALE) break; } catch (_) { /* try the next one, then keep what we have: an old call drops off by itself */ }
  LV.busy = false; if (!started) { started = true; pick(); } all();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
setInterval(load, 5 * 6e4); load();

pick(); all(); document.fonts.ready.then(() => { draw(); fit(); });
/* each deck's lettering loads the first time it is shown, so measure again once it is in */
document.fonts.addEventListener("loadingdone", fit);
