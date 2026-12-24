/* OncoAtlas Stage 4: cancer metabolic theory, evidence and metabolic therapy.
   Educational models only; not clinical prediction or treatment guidance. */
(function () {
"use strict";
if (window.__oncoStage4Loaded) return;
window.__oncoStage4Loaded = true;
var $ = function(id){ return document.getElementById(id); };
var style=document.createElement("style");
style.id="onco-stage4-style";
style.textContent=[
"#stage4-root .s4-hero{padding:27px;border-radius:18px;background:linear-gradient(120deg,#e8f2e8,#e7edf8 62%,#f8eee2);color:#1b3030;margin:8px 0 18px}",
"#stage4-root .s4-hero h1{font-size:clamp(30px,5vw,44px);margin:8px 0}",
"#stage4-root .s4-hero p{max-width:850px;color:#465b5a}",
"#stage4-root .s4-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}",
"#stage4-root .s4-card,#stage4-root .s4-panel{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:16px;box-shadow:var(--shadow)}",
"#stage4-root .s4-card{display:block;text-decoration:none;color:var(--ink)}#stage4-root .s4-card b{display:block;font:19px var(--serif);margin:7px 0}#stage4-root .s4-card p,#stage4-root .s4-panel p{font-size:13px;color:var(--muted)}",
"#stage4-root .s4-panel{margin:16px 0;scroll-margin-top:80px}#stage4-root .s4-panel h2{margin:5px 0}",
"#stage4-root .s4-kicker{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);font-weight:800}",
"#stage4-root .s4-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}",
"#stage4-root .s4-box{background:var(--bg);border:1px solid var(--line);border-radius:11px;padding:13px}",
"#stage4-root .s4-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:10px;margin:14px 0}",
"#stage4-root .s4-control{padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}",
"#stage4-root label{display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:7px}",
"#stage4-root input[type=range]{width:100%;accent-color:var(--accent)}",
"#stage4-root select{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px;max-width:100%;width:100%}",
"#stage4-root .s4-result{border-left:4px solid var(--accent);background:var(--soft);padding:13px 15px;border-radius:0 10px 10px 0;margin:12px 0}",
"#stage4-root .s4-note{font-size:12px;color:var(--muted);background:var(--amberbg);border:1px solid color-mix(in srgb,var(--amber) 28%,transparent);padding:11px;border-radius:10px;margin-top:12px}",
"#stage4-root .s4-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px;margin:12px 0}#stage4-root .s4-metric{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px}#stage4-root .s4-metric small{display:block;color:var(--muted);font-size:10px;text-transform:uppercase}#stage4-root .s4-metric b{font-size:21px}",
"#stage4-root .s4-flow{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-items:center;margin:14px 0}#stage4-root .s4-flow div{padding:13px 8px;text-align:center;background:var(--bg);border:1px solid var(--line);border-radius:10px;font-size:12px;font-weight:700}#stage4-root .s4-flow span{text-align:center;color:var(--accent);font-size:20px}",
"#stage4-root .s4-links a{display:block;color:var(--accent);font-size:13px;text-decoration:none;margin:8px 0;overflow-wrap:anywhere}#stage4-root .s4-links a:hover{text-decoration:underline}",
"#stage4-root .s4-tag{display:inline-block;border-radius:20px;padding:3px 8px;background:var(--soft);font-size:10px;font-weight:800;color:var(--accent)}",
"@media(max-width:650px){#stage4-root .s4-panel{padding:13px}#stage4-root .s4-flow{grid-template-columns:1fr}#stage4-root .s4-flow span{transform:rotate(90deg)}}"
].join("");
document.head.appendChild(style);
function nav(){
 var top=document.querySelector(".toplinks");
 if(top&&!top.querySelector("[data-stage4-nav]")){
  var a=document.createElement("a");a.href="#stage4";a.innerHTML='Metabolic theory <span class="newb">NEW</span>';a.dataset.stage4Nav="1";a.className="opt2";top.appendChild(a);
 }
 var side=$("side");
 if(side&&!side.querySelector("[data-stage4-side]")){
  var box=document.createElement("div");box.className="tlinks";
  box.innerHTML='<h4 style="margin-top:18px">Metabolic theory <span class="newb">NEW</span></h4><a href="#stage4" data-stage4-side="1">Stage 4 overview</a><a href="#stage4-theories">Two theories</a><a href="#stage4-bioenergetics">Mitochondria &amp; metabolism</a><a href="#stage4-simulator">Metabolic systems lab</a><a href="#stage4-therapy">Metabolic therapy</a><a href="#stage4-evidence">Evidence &amp; debate</a>';
  side.appendChild(box);
 }
}
function shell(){
 var view=$("view");if(!view)return;
 view.innerHTML='<div id="stage4-root"><div class="crumbs"><a href="#home">Home</a> › Research frontiers › Stage 4</div>'+
 '<section class="s4-hero"><div class="s4-kicker">OncoAtlas · Stage 4</div><h1>Cancer as a metabolic disease?</h1><p>Explore the role of mitochondria, cellular energy, nutrient use and metabolic therapy—and examine where Thomas Seyfried’s mitochondrial metabolic theory aligns with, and differs from, contemporary cancer biology.</p><div class="s4-note"><b>Scientific framing:</b> Cancer metabolism is a major, well-supported field. The stronger claim that mitochondrial dysfunction is the primary origin of essentially all cancers remains controversial. This module presents competing explanations and evidence rather than endorsing one as settled fact.</div></section>'+
 '<h2>Five ways into the metabolic question</h2><div class="s4-grid">'+
 '<a class="s4-card" href="#stage4-theories"><span class="s4-kicker">01 · Frameworks</span><b>Two theories of cancer</b><p>Compare the somatic mutation framework with the mitochondrial metabolic theory.</p></a>'+
 '<a class="s4-card" href="#stage4-bioenergetics"><span class="s4-kicker">02 · Cell biology</span><b>Mitochondria &amp; the Warburg effect</b><p>Understand glycolysis, oxidative phosphorylation, lactate and metabolic flexibility.</p></a>'+
 '<a class="s4-card" href="#stage4-simulator"><span class="s4-kicker">03 · Interactive lab</span><b>Metabolic systems simulator</b><p>Change nutrient supply, oxygen, mitochondrial capacity and fuel flexibility.</p></a>'+
 '<a class="s4-card" href="#stage4-therapy"><span class="s4-kicker">04 · Research strategy</span><b>Metabolic therapy</b><p>Explore glucose restriction, glutamine, ketones and the press-pulse concept.</p></a>'+
 '<a class="s4-card" href="#stage4-evidence"><span class="s4-kicker">05 · Critical appraisal</span><b>Evidence &amp; debate</b><p>Separate mechanistic plausibility, preclinical results and demonstrated patient benefit.</p></a></div>'+
 '<section class="s4-panel" id="stage4-theories"><div class="s4-kicker">01 · Competing explanatory frameworks</div><h2>What comes first: mutations or metabolism?</h2><p>These frameworks emphasize different causal priorities. They are not mutually exclusive descriptions of every biological event: mutations can alter metabolism, and metabolic conditions can influence genomic stability, signaling and selection.</p>'+
 '<div class="s4-cols"><div class="s4-box"><span class="s4-tag">Somatic mutation framework</span><h3>Genetic and epigenetic change drives cancer</h3><ul><li>Acquired or inherited alterations affect growth, repair, cell death and differentiation.</li><li>Driver alterations confer selective advantages and shape tumor evolution.</li><li>Metabolic reprogramming can be a consequence and a collaborator of oncogenic signaling.</li><li>Evidence includes recurrent driver mutations, inherited cancer syndromes and therapies targeting specific alterations.</li></ul></div>'+
 '<div class="s4-box"><span class="s4-tag">Mitochondrial metabolic theory</span><h3>Energy metabolism is upstream</h3><ul><li>Seyfried argues that impaired cellular respiration is a fundamental initiating feature.</li><li>Fermentation-based energy production, including glucose fermentation and glutamine use, helps sustain tumor growth.</li><li>Genomic abnormalities may arise downstream of altered cellular energetics and oxidative stress.</li><li>The theory motivates strategies aimed at limiting fuels used by tumor cells.</li></ul></div></div>'+
 '<div class="s4-result"><b>Useful synthesis:</b> Mitochondria are not merely cellular batteries, and cancer is not explained by DNA sequence alone. Genetic, epigenetic, metabolic, immune and microenvironmental processes interact. The unresolved question is whether mitochondrial dysfunction is a universal initiating cause, a common contributor, or one of several routes into malignant transformation.</div></section>'+
 '<section class="s4-panel" id="stage4-bioenergetics"><div class="s4-kicker">02 · Bioenergetics</div><h2>Mitochondria are active in many cancers</h2><p>The Warburg effect describes elevated glucose uptake and lactate production despite oxygen availability. It does <b>not</b> mean that all cancer mitochondria are broken or that oxidative phosphorylation has stopped.</p>'+
 '<div class="s4-flow"><div>Glucose<br><small>uptake</small></div><span>→</span><div>Glycolysis<br><small>pyruvate + ATP</small></div><span>→</span><div>Lactate<br><small>export / signaling</small></div></div>'+
 '<div class="s4-cols"><div class="s4-box"><h3>Why glycolysis can help</h3><p>Rapid ATP generation, carbon intermediates for biosynthesis, adaptation to low oxygen and changes in redox balance can all favor high glycolytic flux.</p></div><div class="s4-box"><h3>Why mitochondria still matter</h3><p>The TCA cycle, oxidative phosphorylation, amino-acid metabolism, lipid oxidation, redox control and cell-death signaling remain important in many tumors.</p></div><div class="s4-box"><h3>Why tumors differ</h3><p>Fuel use varies by tissue, genotype, oxygen, nutrient supply, treatment history and microenvironment. Some tumors are highly oxidative; others rely more heavily on glycolysis or alternate fuels.</p></div></div>'+
 '<div class="s4-note">A key correction to an overly simple Warburg narrative: glycolysis and mitochondrial respiration can operate at the same time. Lactate production is not proof that mitochondria are nonfunctional.</div></section>'+
 '<section class="s4-panel" id="stage4-simulator"><div class="s4-kicker">03 · Interactive teaching model</div><h2>Metabolic systems lab</h2><p>Adjust four conceptual conditions. The output describes possible pathway pressure and compensation—not actual tumor growth, treatment sensitivity or a patient-specific metabolic profile.</p>'+
 '<div class="s4-controls"><div class="s4-control"><label for="s4-glucose">Glucose availability <output id="s4-glucose-v">70</output></label><input id="s4-glucose" type="range" min="0" max="100" value="70"></div><div class="s4-control"><label for="s4-glutamine">Glutamine availability <output id="s4-glutamine-v">65</output></label><input id="s4-glutamine" type="range" min="0" max="100" value="65"></div><div class="s4-control"><label for="s4-oxygen">Oxygen availability <output id="s4-oxygen-v">70</output></label><input id="s4-oxygen" type="range" min="0" max="100" value="70"></div><div class="s4-control"><label for="s4-mito">Mitochondrial respiratory capacity <output id="s4-mito-v">70</output></label><input id="s4-mito" type="range" min="0" max="100" value="70"></div><div class="s4-control"><label for="s4-flex">Alternative-fuel flexibility <output id="s4-flex-v">55</output></label><input id="s4-flex" type="range" min="0" max="100" value="55"></div></div>'+
 '<div class="s4-metrics" id="s4-metrics"></div><div class="s4-result" id="s4-output" aria-live="polite"></div><div class="s4-note">This is a qualitative classroom model, not a validated metabolic flux model. It omits dozens of pathways, cell types, feedback loops and patient-specific factors. Slider values are not clinical measurements.</div></section>'+
 '<section class="s4-panel" id="stage4-therapy"><div class="s4-kicker">04 · Metabolic therapy concepts</div><h2>What Seyfried proposes—and what is known</h2><p>Seyfried’s metabolic therapy concept commonly combines dietary carbohydrate restriction with strategies intended to limit glucose and glutamine availability. His “press-pulse” framing pairs a sustained metabolic pressure with intermittent additional stressors. This remains an investigational approach, not an established substitute for standard cancer treatment.</p>'+
 '<div class="s4-cols"><div class="s4-box"><h3>Glucose restriction / ketogenic diets</h3><p>A ketogenic diet can lower circulating glucose modestly and raise ketones, but tumors differ in their ability to use alternative fuels. Lowering blood glucose does not selectively starve every cancer cell.</p></div><div class="s4-box"><h3>Glutamine targeting</h3><p>Glutamine supports nitrogen transfer, nucleotide synthesis and TCA-cycle metabolism in some tumors. Dependence varies, and systemic glutamine is also important to healthy tissues and immune cells.</p></div><div class="s4-box"><h3>Ketone metabolism</h3><p>Some tumor models use ketone bodies; others may not. The idea that ketones broadly nourish healthy cells but cannot fuel cancer is not established as a universal rule.</p></div><div class="s4-box"><h3>Press-pulse strategy</h3><p>The proposed strategy combines ongoing dietary/metabolic pressure with timed therapies or other stressors. Clinical efficacy, optimal combinations and safety require rigorous human trials.</p></div></div>'+
 '<div class="s4-result"><b>Clinical safety:</b> Do not start fasting, ketogenic diets, supplements or glutamine-restriction strategies as cancer treatment without the oncology team and an oncology dietitian. Weight loss, malnutrition, cachexia, diabetes medications and treatment toxicities can make restrictive diets hazardous. Never delay or replace evidence-based cancer treatment.</div></section>'+
 '<section class="s4-panel" id="stage4-evidence"><div class="s4-kicker">05 · Evidence desk</div><h2>Where the evidence stands</h2><div class="s4-cols"><div class="s4-box"><span class="s4-tag">Strong evidence</span><h3>Cancer metabolism matters</h3><p>Metabolic reprogramming is a recognized hallmark-like feature of cancer biology. Mitochondria remain functionally important in many cancers, and metabolic pathways are active therapeutic research targets.</p></div><div class="s4-box"><span class="s4-tag">Active debate</span><h3>Universal mitochondrial origin</h3><p>The claim that mitochondrial dysfunction is the primary cause of essentially all cancers is not established consensus. Tumor biology supports diverse combinations of genetic, epigenetic and metabolic drivers.</p></div><div class="s4-box"><span class="s4-tag">Limited clinical evidence</span><h3>Ketogenic diets as cancer treatment</h3><p>Human studies remain small and heterogeneous. A 2022 ASCO guideline found insufficient evidence to recommend for or against ketogenic diets during cancer treatment to improve cancer control or patient outcomes.</p></div></div>'+
 '<h3 style="margin-top:18px">Read the primary literature and guidance</h3><div class="s4-links">'+
 '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2845135/" target="_blank" rel="noopener">Seyfried &amp; Shelton (2010) · Cancer as a metabolic disease — PMC</a>'+
 '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4493566/" target="_blank" rel="noopener">Seyfried and colleagues (2015) · Cancer as a mitochondrial metabolic disease — PMC</a>'+
 '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8467939/" target="_blank" rel="noopener">Seyfried and colleagues (2021) · Mitochondrial metabolic theory compared with somatic mutation theory — PMC</a>'+
 '<a href="https://www.nature.com/articles/nrc3365" target="_blank" rel="noopener">Wallace (2012) · Mitochondria and cancer — Nature Reviews Cancer</a>'+
 '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3466334/" target="_blank" rel="noopener">Metabolic reprogramming by oncogenic signaling — review</a>'+
 '<a href="https://ascopubs.org/doi/full/10.1200/JCO.22.00687" target="_blank" rel="noopener">ASCO guideline (2022) · Exercise, diet and weight management during cancer treatment</a>'+
 '<a href="https://pubmed.ncbi.nlm.nih.gov/33813635/" target="_blank" rel="noopener">Systematic review (2021) · Ketogenic diets in cancer patients</a>'+
 '</div><div class="s4-note"><b>How to read these sources:</b> Seyfried’s papers explain and advocate his own theory; they should not be mistaken for independent consensus statements. Review articles, clinical guidelines and controlled human studies answer different questions. Preclinical tumor responses do not establish patient benefit.</div></section>'+
 '<p class="disc">Educational content only. Not medical advice, diagnosis or treatment recommendations. Cancer metabolism is heterogeneous; decisions about nutrition and treatment belong with the patient’s oncology team.</p></div>';
}
function update(){
 var ids=["glucose","glutamine","oxygen","mito","flex"],v={};
 ids.forEach(function(k){var el=$("s4-"+k);if(!el)return;v[k]=+el.value;$("s4-"+k+"-v").textContent=el.value;});
 if(!v.glucose&&v.glucose!==0)return;
 var glycolysis=Math.round(v.glucose*.72+(100-v.oxygen)*.18);
 var respiration=Math.round(v.mito*.58+v.oxygen*.42);
 var glutaminePath=Math.round(v.glutamine*.72+v.flex*.12);
 var buffer=Math.round(v.flex*.55+Math.min(v.glucose,v.glutamine)*.18);
 function metric(label,n){return '<div class="s4-metric"><small>'+label+'</small><b>'+n+'/100</b></div>';}
 $("s4-metrics").innerHTML=metric("Glycolytic opportunity",glycolysis)+metric("Respiratory capacity",respiration)+metric("Glutamine pathway supply",glutaminePath)+metric("Fuel substitution capacity",buffer);
 var text="";
 if(v.oxygen<30)text="Low oxygen can constrain oxidative phosphorylation even when mitochondria are intact. Hypoxia can also trigger adaptive signaling and change nutrient use.";
 else if(v.mito<30)text="The selected low respiratory-capacity setting creates a conceptual mitochondrial bottleneck. Cells may increase glycolysis or use other pathways, but compensation is not unlimited.";
 else if(v.glucose<30&&v.glutamine<30)text="Both glucose and glutamine availability are low in this model. Multiple biosynthetic and energy pathways could be pressured; healthy tissues also depend on these nutrients.";
 else if(v.flex>70)text="High fuel flexibility allows greater potential rerouting among substrates. This can buffer a single nutrient constraint, although each alternative pathway has limits.";
 else text="The selected conditions permit several energy and biosynthetic routes. A tumor could use glycolysis and mitochondrial metabolism simultaneously; the balance varies by tumor context.";
 $("s4-output").innerHTML="<b>Interpretation:</b> "+text+"<p>These scores are arithmetic teaching indicators, not measured fluxes or predictions. The model intentionally avoids converting nutrient settings into a tumor-killing or treatment-response score.</p>";
}
function bind(){
 ["glucose","glutamine","oxygen","mito","flex"].forEach(function(k){var el=$("s4-"+k);if(el&&!el.dataset.bound){el.dataset.bound="1";el.addEventListener("input",update);}});
 update();
}
function route(){
 nav();var h=location.hash.slice(1);
 if(h==="stage4"||h.indexOf("stage4-")===0){
  shell();bind();
  var id=h==="stage4"?"":h.replace("stage4-","stage4-");
  if(id)setTimeout(function(){var e=$(id);if(e)e.scrollIntoView({behavior:"smooth",block:"start"});},20);
  document.querySelectorAll("[data-stage4-nav]").forEach(function(a){a.classList.add("on")});
  if(window.matchMedia("(max-width:900px)").matches)document.body.classList.remove("nav");
 }else document.querySelectorAll("[data-stage4-nav]").forEach(function(a){a.classList.remove("on")});
}
window.addEventListener("hashchange",route);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",route);else route();
var side=$("side");if(side&&window.MutationObserver)new MutationObserver(nav).observe(side,{childList:true});
})();