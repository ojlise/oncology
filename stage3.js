/* OncoAtlas Stage 3: cancer engineering, evolution and systems biology.
   Educational interactive models only; not clinical prediction or treatment guidance. */
(function () {
"use strict";
if (window.__oncoStage3Loaded) return;
window.__oncoStage3Loaded = true;
var $ = function (id) { return document.getElementById(id); };
var style = document.createElement("style");
style.id = "onco-stage3-style";
style.textContent = [
"#stage3-root{--s3-accent:#167f82}",
"#stage3-root .s3-hero{padding:26px;border-radius:18px;background:linear-gradient(120deg,#e4f2f1,#e9eafa 65%,#f8eee3);color:#172a35;margin:8px 0 18px}",
"#stage3-root .s3-hero h1{font-size:clamp(30px,5vw,44px);margin:8px 0}",
"#stage3-root .s3-hero p{max-width:820px;color:#42545d}",
"#stage3-root .s3-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}",
"#stage3-root .s3-card,#stage3-root .s3-panel{background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:16px;box-shadow:var(--shadow)}",
"#stage3-root .s3-card{display:block;text-decoration:none;color:var(--ink)}#stage3-root .s3-card b{display:block;font:19px var(--serif);margin:7px 0}#stage3-root .s3-card p,#stage3-root .s3-panel p{font-size:13px;color:var(--muted)}",
"#stage3-root .s3-panel{margin:16px 0;scroll-margin-top:80px}#stage3-root .s3-panel h2{margin:5px 0}",
"#stage3-root .s3-kicker{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);font-weight:800}",
"#stage3-root .s3-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:10px;margin:14px 0}",
"#stage3-root .s3-control{padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}",
"#stage3-root label{display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:7px}",
"#stage3-root input[type=range]{width:100%;accent-color:var(--accent)}",
"#stage3-root select{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:9px;max-width:100%}",
"#stage3-root .s3-result{border-left:4px solid var(--accent);background:var(--soft);padding:13px 15px;border-radius:0 10px 10px 0;margin:12px 0}",
"#stage3-root .s3-note{font-size:12px;color:var(--muted);background:var(--amberbg);border:1px solid color-mix(in srgb,var(--amber) 28%,transparent);padding:11px;border-radius:10px;margin-top:12px}",
"#stage3-root .s3-viz{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px;overflow:hidden}#stage3-root svg{width:100%;height:auto;display:block}",
"#stage3-root .s3-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}#stage3-root .s3-tabs button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:20px;padding:8px 12px;font:inherit;font-size:12px}#stage3-root .s3-tabs button.active{background:var(--accent);color:white}",
"#stage3-root .s3-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px;margin:12px 0}#stage3-root .s3-metric{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px}#stage3-root .s3-metric small{display:block;color:var(--muted);font-size:10px;text-transform:uppercase}#stage3-root .s3-metric b{font-size:21px}",
"#stage3-root table{width:100%;border-collapse:collapse;font-size:12px}#stage3-root th,#stage3-root td{padding:9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}#stage3-root th{color:var(--muted)}",
"#stage3-root .s3-pill{display:inline-block;border-radius:20px;padding:3px 8px;background:var(--soft);font-size:10px;font-weight:800;color:var(--accent)}",
"@media(max-width:650px){#stage3-root .s3-panel{padding:13px}#stage3-root table{font-size:11px}}"
].join("");
document.head.appendChild(style);

function addNavigation() {
  var top = document.querySelector(".toplinks");
  if (top && !top.querySelector("[data-stage3-nav]")) {
    var a = document.createElement("a");
    a.href = "#stage3";
    a.innerHTML = 'Frontiers <span class="newb">NEW</span>';
    a.dataset.stage3Nav = "1";
    a.className = "opt2";
    top.appendChild(a);
  }
  var side = $("side");
  if (side && !side.querySelector("[data-stage3-side]")) {
    var box = document.createElement("div");
    box.className = "tlinks";
    box.innerHTML = '<h4 style="margin-top:18px">Research frontiers <span class="newb">NEW</span></h4><a href="#stage3" data-stage3-side="1">Stage 3 overview</a><a href="#stage3-cart">CAR-T engineering</a><a href="#stage3-evolution">Tumor evolution</a><a href="#stage3-metabolism">Cancer metabolism</a><a href="#stage3-resistance">Immunotherapy resistance</a><a href="#stage3-compare">Cross-cancer targets</a>';
    side.appendChild(box);
  }
}
function shell() {
  var root = $("stage3-root");
  if (root) return root;
  var view = $("view");
  if (!view) return null;
  view.innerHTML = '<div id="stage3-root"><div class="crumbs"><a href="#home">Home</a> › Research frontiers</div>' +
  '<section class="s3-hero"><div class="s3-kicker">OncoAtlas · Stage 3</div><h1>Engineer the fight. Understand the evolution.</h1><p>Explore how living therapies are designed, how cancer populations adapt, how tumors rewire metabolism and how immune escape can undermine treatment.</p><div class="s3-note"><b>Model boundaries:</b> interactive outputs are conceptual teaching aids, not validated biological simulations, patient-specific estimates or treatment recommendations. Biology is simplified; real tumors and therapies involve many interacting variables.</div></section>' +
  '<h2>Five research frontiers</h2><div class="s3-grid">' +
  '<a class="s3-card" href="#stage3-cart"><span class="s3-kicker">01 · Cell engineering</span><b>CAR-T engineering lab</b><p>Explore antigen density, binding, co-stimulation, persistence and safety trade-offs.</p></a>' +
  '<a class="s3-card" href="#stage3-evolution"><span class="s3-kicker">02 · Evolution</span><b>Tumor evolution</b><p>See how pre-existing diversity and treatment selection reshape a tumor population.</p></a>' +
  '<a class="s3-card" href="#stage3-metabolism"><span class="s3-kicker">03 · Systems biology</span><b>Cancer metabolism</b><p>Investigate glucose, glutamine, oxygen and metabolic flexibility.</p></a>' +
  '<a class="s3-card" href="#stage3-resistance"><span class="s3-kicker">04 · Immune escape</span><b>Immunotherapy resistance</b><p>Compare antigen loss, T-cell dysfunction, immune exclusion and suppressive signaling.</p></a>' +
  '<a class="s3-card" href="#stage3-compare"><span class="s3-kicker">05 · Precision oncology</span><b>Cross-cancer targets</b><p>Compare shared molecular alterations and the contexts in which they matter.</p></a></div>' +
  '<section class="s3-panel" id="s3-cart"><div class="s3-kicker">Frontier 01 · Cell engineering</div><h2>CAR-T engineering lab</h2><p>A chimeric antigen receptor (CAR) combines an antigen-binding domain with intracellular signaling modules. Tune the conceptual design and inspect the trade-offs.</p>' +
  '<div class="s3-controls"><div class="s3-control"><label for="s3-antigen">Target antigen density <output id="s3-antigen-v">70</output></label><input id="s3-antigen" type="range" min="0" max="100" value="70"></div><div class="s3-control"><label for="s3-affinity">Binding strength <output id="s3-affinity-v">65</output></label><input id="s3-affinity" type="range" min="0" max="100" value="65"></div><div class="s3-control"><label for="s3-costim">Co-stimulation <output id="s3-costim-v">70</output></label><input id="s3-costim" type="range" min="0" max="100" value="70"></div><div class="s3-control"><label for="s3-persist">Persistence potential <output id="s3-persist-v">60</output></label><input id="s3-persist" type="range" min="0" max="100" value="60"></div><div class="s3-control"><label for="s3-safety">On-target/off-tumor safety margin <output id="s3-safety-v">55</output></label><input id="s3-safety" type="range" min="0" max="100" value="55"></div></div>' +
  '<div class="s3-viz"><svg id="s3-car-svg" viewBox="0 0 680 210" role="img" aria-label="Conceptual CAR T cell contacting a tumor cell"><circle cx="125" cy="105" r="66" fill="#7bb7ce" opacity=".28" stroke="#3687a5" stroke-width="3"/><circle cx="125" cy="105" r="30" fill="#3687a5" opacity=".5"/><path d="M185 105 C240 105 255 105 300 105" stroke="#3687a5" stroke-width="9" stroke-linecap="round"/><path d="M300 105 l-14 -13 m14 13 l-14 13" stroke="#3687a5" stroke-width="5" fill="none"/><rect x="300" y="82" width="34" height="46" rx="8" fill="#e2a64c" stroke="#98672b" stroke-width="2"/><path d="M334 105 H390" stroke="#98672b" stroke-width="5"/><circle cx="505" cy="105" r="76" fill="#d98282" opacity=".23" stroke="#ba6666" stroke-width="3"/><circle cx="505" cy="105" r="38" fill="#ba6666" opacity=".35"/><g id="s3-antigen-dots" fill="#ba6666"><circle cx="440" cy="55" r="5"/><circle cx="505" cy="28" r="5"/><circle cx="570" cy="55" r="5"/><circle cx="581" cy="125" r="5"/><circle cx="450" cy="160" r="5"/></g><text x="125" y="195" text-anchor="middle" font-size="13" fill="currentColor">CAR-T cell</text><text x="505" y="195" text-anchor="middle" font-size="13" fill="currentColor">Tumor cell</text><text x="315" y="60" text-anchor="middle" font-size="12" fill="currentColor">CAR</text></svg></div><div class="s3-metrics" id="s3-car-metrics"></div><div class="s3-result" id="s3-car-result" aria-live="polite"></div><div class="s3-note">Clinical context: approved CAR-T products use specific constructs and indications. Greater binding or signaling is not automatically better; target expression on healthy tissue, antigen heterogeneity, cytokine-release syndrome, neurotoxicity and manufacturing factors all matter.</div></section>' +
  '<section class="s3-panel" id="s3-evolution"><div class="s3-kicker">Frontier 02 · Evolution</div><h2>Tumor evolution under treatment</h2><p>Start with a mixed population of treatment-sensitive and less-sensitive clones. Adjust starting diversity, treatment pressure and the relative growth advantage of resistant clones.</p><div class="s3-controls"><div class="s3-control"><label for="s3-diversity">Initial resistant fraction <output id="s3-diversity-v">12%</output></label><input id="s3-diversity" type="range" min="1" max="60" value="12"></div><div class="s3-control"><label for="s3-pressure">Treatment pressure <output id="s3-pressure-v">65</output></label><input id="s3-pressure" type="range" min="0" max="100" value="65"></div><div class="s3-control"><label for="s3-fitness">Resistant-clone fitness <output id="s3-fitness-v">75</output></label><input id="s3-fitness" type="range" min="0" max="100" value="75"></div></div><div class="s3-viz"><svg id="s3-evo-svg" class="chart" viewBox="0 0 680 320" role="img" aria-label="Illustrative tumor burden and resistant fraction curves"></svg></div><div class="s3-metrics" id="s3-evo-metrics"></div><div class="s3-result" id="s3-evo-result" aria-live="polite"></div><div class="s3-note">This is a deliberately simplified selection model. Real tumor evolution includes mutation, migration, cell-state plasticity, microenvironmental effects, treatment combinations and changing drug exposure. A rising resistant fraction does not necessarily mean total tumor burden is rising.</div></section>' +
  '<section class="s3-panel" id="s3-metabolism"><div class="s3-kicker">Frontier 03 · Systems biology</div><h2>Cancer metabolism explorer</h2><p>Many cancers alter nutrient use and energy production. Select a condition to see why a metabolic pathway may become important—and why metabolic dependencies differ between tumors.</p><div class="s3-controls"><div class="s3-control"><label for="s3-nutrient">Available nutrient</label><select id="s3-nutrient"><option value="glucose">Glucose</option><option value="glutamine">Glutamine</option><option value="oxygen">Oxygen</option><option value="lipid">脂肪酸 / fatty acids</option></select></div><div class="s3-control"><label for="s3-demand">Cell growth demand <output id="s3-demand-v">70</output></label><input id="s3-demand" type="range" min="0" max="100" value="70"></div><div class="s3-control"><label for="s3-flex">Metabolic flexibility <output id="s3-flex-v">55</output></label><input id="s3-flex" type="range" min="0" max="100" value="55"></div></div><div class="s3-viz"><svg id="s3-met-svg" viewBox="0 0 680 190" role="img" aria-label="Conceptual metabolic pathway flow"><rect x="20" y="55" width="150" height="75" rx="12" fill="#7bb7ce" opacity=".35" stroke="#3687a5" stroke-width="2"/><rect x="265" y="55" width="150" height="75" rx="12" fill="#e2a64c" opacity=".3" stroke="#98672b" stroke-width="2"/><rect x="510" y="55" width="150" height="75" rx="12" fill="#70b48d" opacity=".3" stroke="#39865c" stroke-width="2"/><path d="M170 92 H265 M415 92 H510" stroke="currentColor" stroke-width="3"/><path d="M252 84 l13 8 -13 8 M497 84 l13 8 -13 8" fill="none" stroke="currentColor" stroke-width="3"/><g fill="currentColor" font-size="14" text-anchor="middle"><text id="s3-met-left" x="95" y="85">Glucose</text><text x="95" y="106" font-size="11">nutrient input</text><text id="s3-met-mid" x="340" y="85">Glycolysis</text><text x="340" y="106" font-size="11">metabolic routing</text><text x="585" y="85">ATP + biomass</text><text x="585" y="106" font-size="11">cell functions</text></g></svg></div><div class="s3-result" id="s3-met-result" aria-live="polite"></div><div class="s3-note">The Warburg effect describes increased glucose uptake and lactate production despite available oxygen in many cancer contexts; it is not universal and does not mean mitochondria are simply switched off. Glutamine, fatty acids and other substrates can also support biosynthesis and energy needs.</div></section>' +
  '<section class="s3-panel" id="s3-resistance"><div class="s3-kicker">Frontier 04 · Immune escape</div><h2>Why immunotherapy can stop working</h2><p>Explore four broad mechanisms that can limit immune recognition or activity. The conceptual score illustrates relative barriers, not an individual patient's response probability.</p><div class="s3-controls"><div class="s3-control"><label for="s3-antloss">Antigen loss / presentation defects <output id="s3-antloss-v">35</output></label><input id="s3-antloss" type="range" min="0" max="100" value="35"></div><div class="s3-control"><label for="s3-exhaust">T-cell dysfunction / exhaustion <output id="s3-exhaust-v">50</output></label><input id="s3-exhaust" type="range" min="0" max="100" value="50"></div><div class="s3-control"><label for="s3-exclusion">Immune exclusion <output id="s3-exclusion-v">45</output></label><input id="s3-exclusion" type="range" min="0" max="100" value="45"></div><div class="s3-control"><label for="s3-suppress">Suppressive signals / cells <output id="s3-suppress-v">40</output></label><input id="s3-suppress" type="range" min="0" max="100" value="40"></div></div><div class="s3-metrics" id="s3-res-metrics"></div><div class="s3-result" id="s3-res-result" aria-live="polite"></div><div class="s3-note">Resistance may be primary (present before treatment) or acquired (emerging during treatment). Mechanisms can coexist, vary between tumor regions and change over time. Research strategies include combinations, bispecific antibodies, cellular therapies and approaches that alter the tumor microenvironment.</div></section>' +
  '<section class="s3-panel" id="s3-compare"><div class="s3-kicker">Frontier 05 · Precision oncology</div><h2>Shared targets across cancer types</h2><p>A molecular alteration can appear in multiple cancers, but its frequency, biological meaning and treatment evidence depend on tumor lineage and clinical context. Choose an alteration to compare.</p><div class="s3-controls"><div class="s3-control"><label for="s3-target">Molecular alteration</label><select id="s3-target"><option value="braf">BRAF V600E</option><option value="her2">HER2 amplification / overexpression</option><option value="ntrk">NTRK fusion</option><option value="msi">MSI-H / dMMR</option><option value="brca">BRCA1 / BRCA2</option><option value="kras">KRAS G12C</option><option value="egfr">EGFR activating mutations</option></select></div></div><div id="s3-compare-content"></div><div class="s3-note">Tumor-agnostic approvals are specific regulatory indications, not proof that a drug works equally well in every cancer. Biomarker testing method, exact variant, prior therapy, contraindications and current label all matter.</div></section>' +
  '<p class="muted" style="font-size:12px">Stage 3 is an educational layer. For clinical decisions, use current specialist guidance, validated diagnostic testing and up-to-date regulatory information.</p></div>';
  return $("stage3-root");
}
function bindRange(id, suffix) {
  var el = $(id), out = $(id + "-v");
  if (!el || el.dataset.bound) return;
  el.dataset.bound = "1";
  el.addEventListener("input", function () { if (out) out.textContent = el.value + (suffix || ""); updateAll(); });
}
function metric(label, value) { return '<div class="s3-metric"><small>' + label + '</small><b>' + value + '</b></div>'; }
function updateCar() {
  var a=+$("s3-antigen").value,b=+$("s3-affinity").value,c=+$("s3-costim").value,p=+$("s3-persist").value,s=+$("s3-safety").value;
  var recog=Math.round(a*b/100),signal=Math.round(recog*(.45+c/180)),dur=Math.round((p*.65+c*.2+b*.15)),margin=Math.round(s-(a*(100-s)/250));
  $("s3-car-metrics").innerHTML=metric("Recognition opportunity",recog+"/100")+metric("Illustrative signal",signal+"/100")+metric("Persistence design",dur+"/100")+metric("Safety margin index",margin+"/100");
  $("s3-car-result").innerHTML="<b>Design interpretation:</b> "+(recog<25?"Low target density or weak binding may limit recognition.":recog>75?"Recognition conditions are strong in this simplified design; stronger binding is not necessarily safer.":"Recognition is intermediate in this simplified design.")+" "+(dur>70?"The selected co-stimulation and persistence settings favor a durable activation profile, which must be balanced against prolonged toxicity and exhaustion.":"The selected settings imply a more limited persistence/activation profile.")+" "+(margin<20?"The illustrative safety margin is narrow; target expression on healthy tissues would be a major concern.":"Safety still depends on real-world antigen distribution, construct design and clinical monitoring.");
  $("s3-antigen-dots").style.opacity=String(.15+a/120);
}
function updateEvolution() {
  var start=+$("s3-diversity").value,pressure=+$("s3-pressure").value,fitness=+$("s3-fitness").value;
  var resistant=start,burden=100,pts=[],max=0;
  for(var i=0;i<=20;i++){var sensGrowth=.055-pressure/100*.105;var resGrowth=.035+(fitness/100)*.045-pressure/100*.025;var sens=Math.max(.15,(100-start)/100)*Math.exp(sensGrowth*i);var res=(start/100)*Math.exp(resGrowth*i);var total=sens+res;burden=100*total/(1+(pressure/100)*i*.12);var frac=100*res/total;pts.push({t:i,b:burden,r:frac});max=Math.max(max,burden)}
  var x=function(t){return 48+t*29.2}, y=function(v){return 270-v/Math.max(120,max)*215};
  var d1="",d2="";pts.forEach(function(q,i){d1+=(i?"L":"M")+x(q.t).toFixed(1)+" "+y(q.b).toFixed(1)+" ";d2+=(i?"L":"M")+x(q.t).toFixed(1)+" "+(260-q.r*1.8).toFixed(1)+" "});
  var svg='<g stroke="var(--line)" stroke-dasharray="3 4"><path d="M48 55H632 M48 125H632 M48 195H632 M48 270H632"/></g><path d="'+d1+'" fill="none" stroke="#16838a" stroke-width="3"/><path d="'+d2+'" fill="none" stroke="#c27a38" stroke-width="3" stroke-dasharray="6 4"/><g fill="currentColor" font-size="11"><text x="50" y="18">Relative total burden (solid)</text><text x="630" y="18" text-anchor="end">Resistant fraction (dashed)</text><text x="340" y="306" text-anchor="middle">Model time (arbitrary intervals)</text>';
  for(var j=0;j<=4;j++)svg+='<text x="38" y="'+(55+j*53.75)+'" text-anchor="end">'+(100-j*25)+'</text>';
  svg+='</g>';$("s3-evo-svg").innerHTML=svg;
  var end=pts[20],rise=Math.round(end.r-start),delta=Math.round(end.b-100);
  $("s3-evo-metrics").innerHTML=metric("Starting resistant fraction",start+"%")+metric("Final resistant fraction",Math.round(end.r)+"%")+metric("Burden change", (delta>0?"+":"")+delta+"%")+metric("Selection shift",(rise>0?"+":"")+rise+" points");
  $("s3-evo-result").innerHTML="<b>Interpretation:</b> "+(rise>10?"The less-sensitive clone gains a larger share of the modeled population.":"The resistant share changes relatively little in this run.")+" Selection can enrich variants that were already present; treatment does not need to create every resistant mutation. The total burden and the composition of the tumor are separate quantities.";
}
var metabolism={
 glucose:{left:"Glucose",mid:"Glycolysis",text:"Glucose can feed glycolysis, generate lactate and supply carbon for biosynthesis. High uptake may support rapid growth, but glucose use varies by tumor and tissue environment."},
 glutamine:{left:"Glutamine",mid:"Glutaminolysis",text:"Glutamine can supply nitrogen for nucleotide and amino-acid synthesis and carbon for the TCA cycle. Some tumors are glutamine-dependent; others can compensate with alternative fuels."},
 oxygen:{left:"Oxygen",mid:"Oxidative phosphorylation",text:"Oxygen supports mitochondrial oxidative phosphorylation. Low oxygen can stabilize hypoxia-response programs and reshape angiogenesis, invasion, immune function and metabolism."},
 lipid:{left:"Fatty acids",mid:"Fatty-acid oxidation",text:"Fatty acids can support membrane synthesis and, in some contexts, mitochondrial energy production. Lipid use is highly context-dependent and can support survival under nutrient stress."}
};
function updateMetabolism(){
 var k=$("s3-nutrient").value,d=+$("s3-demand").value,f=+$("s3-flex").value,m=metabolism[k];
 $("s3-met-left").textContent=m.left;$("s3-met-mid").textContent=m.mid;
 $("s3-met-result").innerHTML="<b>"+m.mid+":</b> "+m.text+"<p>With growth demand at "+d+"/100 and metabolic flexibility at "+f+"/100, the teaching model suggests "+(d>70&&f<35?"a potential bottleneck if this pathway is constrained.":f>70?"greater capacity to reroute metabolism, although alternative pathways also have limits.":"an intermediate dependence that may be buffered by other nutrient sources.")+"</p>";
}
function updateResistance(){
 var a=+$("s3-antloss").value,b=+$("s3-exhaust").value,c=+$("s3-exclusion").value,d=+$("s3-suppress").value;
 var avg=Math.round((a+b+c+d)/4),items=[["Antigen / presentation",a],["T-cell dysfunction",b],["Immune exclusion",c],["Suppressive milieu",d]].sort(function(x,y){return y[1]-x[1]});
 $("s3-res-metrics").innerHTML=metric("Combined barrier index",avg+"/100")+metric("Highest barrier",items[0][0])+metric("Lowest barrier",items[3][0]);
 var desc={ "Antigen / presentation":"Tumor cells may lose a target antigen or impair antigen processing and display, making recognition harder.","T-cell dysfunction":"Repeated stimulation and suppressive signals can reduce T-cell function; exhaustion is a differentiated state, not simply temporary tiredness.","Immune exclusion":"Fibrotic stroma, abnormal vessels and chemokine patterns can keep T cells at the tumor edge rather than inside tumor nests.","Suppressive milieu":"Regulatory T cells, suppressive myeloid cells, adenosine, TGF-beta and other signals can inhibit anti-tumor immunity."};
 $("s3-res-result").innerHTML="<b>Dominant modeled barrier:</b> "+items[0][0]+". "+desc[items[0][0]]+"<p>Potential research directions depend on mechanism: restore antigen presentation, improve T-cell fitness, alter trafficking or reduce suppressive signaling. No single strategy addresses every resistance pattern.</p>";
}
var targets={
 braf:{name:"BRAF V600E",rows:[["Melanoma","Established targeted-treatment context; BRAF/MEK combinations are used in eligible disease."],["Colorectal cancer","Biology differs from melanoma; combinations that address EGFR feedback are important."],["Non-small-cell lung cancer","A recognized actionable alteration in a subset; treatment depends on exact disease setting."],["Thyroid cancer","Can occur in papillary thyroid cancer; relevance depends on histology and treatment context."]]},
 her2:{name:"HER2 amplification / overexpression",rows:[["Breast cancer","Established predictive biomarker for multiple HER2-directed therapies."],["Gastric / gastroesophageal cancer","HER2 testing can guide targeted treatment in eligible advanced disease."],["Colorectal cancer","A subset is HER2-positive; selected patients may be eligible for HER2-directed strategies."],["Lung and other tumors","HER2 mutations and amplification are distinct findings; the specific alteration matters."]]},
 ntrk:{name:"NTRK gene fusion",rows:[["Secretory breast / salivary tumors","Rare histologies can be enriched for NTRK fusions."],["Thyroid cancer","Can occur in a subset, particularly some papillary tumors."],["Lung and other solid tumors","Rare across many lineages; tumor-agnostic therapy exists for qualifying fusions."],["Key distinction","A true gene fusion is not the same as increased NTRK expression or an ordinary sequence variant."]]},
 msi:{name:"MSI-H / dMMR",rows:[["Colorectal cancer","Important biomarker for immunotherapy; may indicate Lynch syndrome evaluation."],["Endometrial cancer","A meaningful subset has mismatch-repair deficiency."],["Gastric and other GI cancers","Can identify tumors with high mutation burden and potential immunotherapy sensitivity."],["Other solid tumors","Tumor-agnostic immunotherapy eligibility is label- and context-specific."]]},
 brca:{name:"BRCA1 / BRCA2",rows:[["Ovarian / fallopian tube cancer","Homologous-recombination deficiency can inform PARP-inhibitor and platinum sensitivity."],["Breast cancer","Germline and somatic findings may affect therapy and hereditary risk assessment."],["Prostate cancer","BRCA alterations can predict benefit from selected PARP-based approaches."],["Pancreatic cancer","Germline BRCA status can inform platinum and maintenance-treatment decisions in eligible cases."]]},
 kras:{name:"KRAS G12C",rows:[["Non-small-cell lung cancer","A clinically actionable subset has approved targeted options in defined settings."],["Colorectal cancer","Combination approaches are generally needed because feedback signaling can limit single-agent activity."],["Other solid tumors","Less common; evidence and access vary by tumor type and exact indication."],["Key distinction","KRAS G12C is one specific variant; other KRAS mutations are not interchangeable."]]},
 egfr:{name:"EGFR activating mutations",rows:[["Non-small-cell lung cancer","A major precision-oncology setting; exact mutation and resistance profile guide therapy."],["Glioblastoma","EGFR alterations are common, but amplification/variant biology and drug response differ."],["Head and neck cancer","EGFR is an established therapeutic target, but activating mutation testing has a different role."],["Key distinction","Mutation, amplification and protein expression are different biomarkers."]]}
};
function updateCompare(){
 var d=targets[$("s3-target").value];var h='<h3>'+d.name+'</h3><div style="overflow-x:auto"><table><thead><tr><th>Cancer context</th><th>Why the alteration matters</th></tr></thead><tbody>';
 d.rows.forEach(function(r){h+='<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td></tr>'});h+='</tbody></table></div>';
 $("s3-compare-content").innerHTML=h;
}
function updateAll(){if(!$("s3-cart"))return;updateCar();updateEvolution();updateMetabolism();updateResistance();updateCompare();}
function bind(){
 [["s3-antigen",""],["s3-affinity",""],["s3-costim",""],["s3-persist",""],["s3-safety",""],["s3-diversity","%"],["s3-pressure",""],["s3-fitness",""],["s3-demand",""],["s3-flex",""],["s3-antloss",""],["s3-exhaust",""],["s3-exclusion",""],["s3-suppress",""]].forEach(function(x){bindRange(x[0],x[1])});
 ["s3-nutrient","s3-target"].forEach(function(id){var el=$(id);if(el&&!el.dataset.bound){el.dataset.bound="1";el.addEventListener("change",updateAll)}});
 updateAll();
}
function route(){
 addNavigation();
 var h=location.hash.slice(1);
 if(h==="stage3"||h.indexOf("stage3-")===0){
   shell();bind();
   var map={"stage3-cart":"s3-cart","stage3-evolution":"s3-evolution","stage3-metabolism":"s3-metabolism","stage3-resistance":"s3-resistance","stage3-compare":"s3-compare"};
   if(map[h])setTimeout(function(){var e=$(map[h]);if(e)e.scrollIntoView({behavior:"smooth",block:"start"})},20);
   document.querySelectorAll("[data-stage3-nav]").forEach(function(a){a.classList.add("on")});
   if(window.matchMedia("(max-width:900px)").matches)document.body.classList.remove("nav");
 }else{
   document.querySelectorAll("[data-stage3-nav]").forEach(function(a){a.classList.remove("on")});
 }
}
window.addEventListener("hashchange",route);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",route);else route();
var side=$("side");
if(side&&window.MutationObserver){new MutationObserver(function(){addNavigation()}).observe(side,{childList:true});}
})();