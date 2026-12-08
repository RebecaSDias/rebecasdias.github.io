(function () {
  "use strict";

  // Preencha quando tiver os links (deixe vazio para esconder o botão/link).
  var CV_PT = "";          // ex.: "cv/Rebeca-Sirio-Dias-CV-PT.pdf"
  var CV_EN = "";          // ex.: "cv/Rebeca-Sirio-Dias-CV-EN.pdf"
  var NINKSCRIPT_URL = ""; // ex.: "https://rebecasdias.github.io/ninkscript-os/"

  var EN = {
    skip: "Skip to content",
    nav_projects: "Projects", nav_about: "About", nav_path: "Path", nav_contact: "Contact",
    badge: "Open to opportunities: internship and junior",
    h1_a: "Building software with", h1_b: "AI, web, games and hardware",
    lead: "I'm Rebeca Sirio Dias, a Software Engineering student. I'm looking for an internship or junior role in Full Stack, Artificial Intelligence or game development, with experience in automation, front end and teamwork.",
    cta_projects: "View projects", cta_mail: "Send email", cta_cv: "Download CV",
    f1_k: "Education", f1_v: "Software Engineering, USJT · 7th semester · 2027",
    f2_k: "Highlight", f2_v: "1st place at Hackathon Atria",
    f3_k: "Location", f3_v: "Guarulhos, SP, Brazil · open to remote",
    f4_k: "English", f4_v: "B1+ with good conversation skills",
    h_projects: "Projects",
    jt_award: "🏆 1st place · Hackathon Atria",
    jt_desc: "A contract platform for lawyers, built by a team of 5. I was responsible for the n8n automations and the front end, integrating AI, Supabase and other services.",
    l_code: "Code on GitHub ↗",
    bm_tag: "Solo · Game · AI",
    bm_desc: "A text-based pirate RPG with turn-based combat, class selection and attribute progression. Built for an AI course, it applies rule-based symbolic AI: enemies choose their actions from the state of the battle.",
    ss_tag: "Team of 5 · C",
    ss_desc: "Home alarm simulation with webcam motion detection (grayscale image comparison). Built for a Computer Organization and Operating Systems course. I implemented password change, motion detection and simulation options such as \"customer inside the house\".",
    ir_tag: "Team · Hardware",
    ir_desc: "An irrigation system in C, built with an Arduino Uno: 3 inputs (soil moisture, manual button and water level float) and 2 outputs (pump and alert LED). The pump turns on below 30% moisture and only turns off at 60% or above, and never runs with an empty tank. Serial Monitor at 9600 baud.",
    ar_tag: "Web · original",
    ar_desc: "An interactive experience with a retro computer look: a \"humanity\" test with an exportable report, bilingual interface, a terminal with secret commands and the Snake.exe mini-game. Built without frameworks.",
    h_about: "About",
    about_1: "I'm in the 7th semester of Software Engineering at Universidade São Judas Tadeu, graduating at the end of 2027. I like turning ideas into products that work, whether it's an AI automation, an interface or a game.",
    about_2: "My creativity shows in my personal projects, and my discipline comes from teamwork and academic projects. I want to bring both to an internship or junior role.",
    h_stack: "Technologies",
    s1_k: "Automation and AI", s1_v: "system integrations",
    s2_k: "Languages", s3_k: "Games", s4_k: "Hardware",
    h_path: "Path",
    t1_t: "Artificial Intelligence teaching assistant",
    t1_d: "Universidade São Judas Tadeu. Supported students in the course classes.",
    t2_time: "Hackathon", t2_t: "1st place at Hackathon Atria",
    t2_d: "With JuriTech, in a team of 5. I handled the n8n automations and the front end.",
    t3_t: "Software Engineering",
    t3_d: "Universidade São Judas Tadeu. Currently in the 7th semester; graduating at the end of 2027.",
    t4_time: "May/2025", t4_t: "4 Cisco Networking Academy certifications",
    t4_d: "Completed between May 20 and 23, 2025.",
    h_certs: "Certifications",
    c1: "Introduction to Cybersecurity",
    c2: "Introduction to IoT and Digital Transformation",
    c3: "Computer Hardware Fundamentals",
    c4: "Introduction to Data Science",
    h_contact: "Contact",
    contact_lead: "Let's talk? I answer emails and LinkedIn messages.",
    foot_os: "See the interactive version (NinkScript OS) ↗"
  };

  var PT = {}; // preenchido a partir do HTML original
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (n) { PT[n.getAttribute("data-i18n")] = n.textContent; });

  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "pt" || q === "en") return q;
    try { var s = localStorage.getItem("lang"); if (s === "pt" || s === "en") return s; } catch (e) {}
    return (navigator.language || "pt").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }

  function setLang(lang, save) {
    var dict = lang === "en" ? EN : PT;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (dict[k] !== undefined) n.textContent = dict[k];
    });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    var cv = document.getElementById("cv-btn");
    var url = lang === "en" ? (CV_EN || CV_PT) : (CV_PT || CV_EN);
    if (url) { cv.href = url; cv.hidden = false; } else { cv.hidden = true; }
    document.title = lang === "en"
      ? "Rebeca Sirio Dias | Full Stack, AI and Games"
      : "Rebeca Sirio Dias | Full Stack, IA e Games";
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
    document.getElementById("egg-out").textContent = "";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });

  var os = document.getElementById("ninkscript");
  if (NINKSCRIPT_URL) { os.href = NINKSCRIPT_URL; os.hidden = false; }

  setLang(pickLang(), false);

  // Efeito CRT (liga/desliga, lembra a escolha)
  var crt = document.getElementById("crt");
  function setCrt(on, save) {
    document.documentElement.classList.toggle("crt", on);
    crt.setAttribute("aria-pressed", String(on));
    if (save) { try { localStorage.setItem("crt", on ? "1" : "0"); } catch (e) {} }
  }
  var savedCrt = null;
  try { savedCrt = localStorage.getItem("crt"); } catch (e) {}
  setCrt(savedCrt !== "0", false);
  crt.addEventListener("click", function () {
    setCrt(crt.getAttribute("aria-pressed") !== "true", true);
  });

  // Toque pessoal: "sudo hire rebeca"
  var out = document.getElementById("egg-out");
  document.getElementById("egg").addEventListener("click", function () {
    var en = document.documentElement.lang === "en";
    out.textContent = en
      ? "[sudo] permission granted. Opening your email client..."
      : "[sudo] permissão concedida. Abrindo seu cliente de e-mail...";
    setTimeout(function () {
      location.href = "mailto:becca.siriodias@gmail.com?subject=" +
        encodeURIComponent(en ? "Opportunity for Rebeca" : "Oportunidade para a Rebeca");
    }, 900);
  });
})();
