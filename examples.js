/* OncoAtlas "Learn by Example": treatment pathway, pathology report decoder, landmark trials, survival history. */
(function () {
"use strict";
var root = document.getElementById("view");
if (!root) return;
function h(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function el(id) { return document.getElementById(id); }
function pm(id) { return "https://pubmed.ncbi.nlm.nih.gov/" + id + "/"; }

// ---------- 1. Breast cancer pathway ----------
var SETTINGS = [["dcis", "DCIS (stage 0)"], ["early", "Stage I–II"], ["local", "Stage III"], ["met", "Stage IV"]];
var TYPES = [["hr", "HR-positive, HER2-negative"], ["her2", "HER2-positive"], ["tn", "Triple-negative"]];
var RT = ["Radiation", "Usually given after lumpectomy, and after mastectomy when lymph nodes are involved or the tumor is large. Some older adults with small, low-risk, hormone-sensitive tumors can safely discuss skipping it."];
var SURG = ["Surgery", "Lumpectomy or mastectomy, with a sentinel node biopsy for many patients. For most early cancers, lumpectomy plus radiation gives the same survival as mastectomy (NSABP B-06)."];
var PATH = {
dcis: [["Confirm the diagnosis", "DCIS means abnormal cells are still inside the milk ducts. It is not invasive, and chemotherapy is not used."], ["Surgery", "Lumpectomy, or mastectomy if the area is large or in several places."], ["Radiation?", "Often advised after lumpectomy. It lowers the chance of recurrence in the breast but has not been shown to lengthen life for most people."], ["Hormone therapy?", "If the cells are ER-positive, tamoxifen or an aromatase inhibitor can lower the risk of a new cancer in either breast."], ["Follow-up", "Regular mammograms of any remaining breast tissue."]],
early: {
hr: [SURG, ["Genomic test", "A 21-gene or similar test estimates whether chemotherapy would help. It is mainly used with 0–3 positive nodes."], ["Decision: chemotherapy?", "High score: usually yes. Midrange score with no positive nodes: hormone therapy alone was as good for most people; some aged 50 or younger had some benefit from chemotherapy (TAILORx)."], RT, ["Hormone therapy", "Tamoxifen or an aromatase inhibitor for 5–10 years, sometimes with ovarian suppression before menopause."], ["Higher risk of recurrence?", "A CDK4/6 inhibitor may be added. Olaparib is an option for some people with an inherited BRCA mutation."]],
her2: [["Decision: drugs or surgery first?", "Small tumor with clear nodes: often surgery first, then paclitaxel plus trastuzumab. Larger tumor or positive nodes: usually drugs first."], ["Drugs before surgery", "Chemotherapy with trastuzumab and pertuzumab; trastuzumab deruxtecan now also has early-stage uses."], SURG, ["Decision: any cancer left?", "None left: complete about a year of HER2 treatment. Some left: switch to an antibody–drug conjugate."], RT, ["Also HR-positive?", "Add hormone therapy."]],
tn: [["Decision: drugs or surgery first?", "Very small tumors with clear nodes may go straight to surgery. Stage II is usually treated with drugs first."], ["Chemotherapy + pembrolizumab", "Given before surgery. In stage II–III disease it raised 5-year overall survival from 81.7% to 86.6% (KEYNOTE-522)."], SURG, ["Decision: any cancer left?", "None left: usually complete pembrolizumab. Some left: capecitabine, or olaparib with an inherited BRCA mutation, may be considered with or instead of it."], RT]},
local: {
hr: [["Scans", "CT and bone scan, or PET-CT, to check for distant spread."], ["Drugs first", "Usually chemotherapy; hormone therapy first for some people."], ["Surgery", "Often mastectomy with lymph node surgery. Lumpectomy may be possible after a good response, but not for inflammatory breast cancer."], ["Radiation", "To the breast or chest wall and nearby lymph nodes."], ["Hormone therapy + CDK4/6 inhibitor", "Long-term treatment to lower the risk of recurrence. Olaparib is an option for some people with an inherited BRCA mutation."]],
her2: [["Scans", "CT and bone scan, or PET-CT, to check for distant spread."], ["Drugs first", "Chemotherapy with HER2-directed drugs."], ["Surgery", "Often mastectomy with lymph node surgery."], ["Decision: any cancer left?", "None left: complete HER2 treatment. Some left: switch to an antibody–drug conjugate."], ["Radiation", "To the breast or chest wall and nearby lymph nodes. Add hormone therapy if also HR-positive."]],
tn: [["Scans", "CT and bone scan, or PET-CT, to check for distant spread."], ["Chemotherapy + pembrolizumab", "Given before surgery (KEYNOTE-522)."], ["Surgery", "Often mastectomy with lymph node surgery."], ["Decision: any cancer left?", "Guides what follows: pembrolizumab, capecitabine or, with an inherited BRCA mutation, olaparib."], ["Radiation", "To the breast or chest wall and nearby lymph nodes."]]},
met: {
hr: [["Biopsy a metastasis", "Receptors can change, so they are tested again if possible. Tumor or blood DNA is checked for ESR1, PIK3CA and other changes."], ["First treatment", "Hormone therapy plus a CDK4/6 inhibitor for most people."], ["Decision: what changed?", "At progression, mutations guide the next hormone-based combination."], ["Later treatment", "Antibody–drug conjugates or chemotherapy. In HER2-low disease, trastuzumab deruxtecan improved survival over chemotherapy (DESTINY-Breast04)."], ["Throughout", "Bone-strengthening drugs if bones are involved, radiation for symptoms, and early palliative care."]],
her2: [["Biopsy a metastasis", "Confirms HER2 and hormone receptor status."], ["First treatment", "Trastuzumab deruxtecan plus pertuzumab, or a taxane with trastuzumab and pertuzumab."], ["Decision: brain metastases?", "Tucatinib combinations and trastuzumab deruxtecan can work in the brain; surgery or focused radiation is considered."], ["Later treatment", "Other HER2-directed combinations, plus hormone therapy if HR-positive."], ["Throughout", "Heart checks, symptom control and early palliative care."]],
tn: [["Biopsy a metastasis", "Test PD-L1, HER2-low status and inherited BRCA."], ["Decision: PD-L1 positive?", "Yes: pembrolizumab-based treatment. No: an antibody–drug conjugate or chemotherapy."], ["Inherited BRCA mutation?", "A PARP inhibitor (olaparib or talazoparib) is an option."], ["Later treatment", "Sacituzumab govitecan, trastuzumab deruxtecan if HER2-low, or chemotherapy. Ask about trials."], ["Throughout", "Symptom control and early palliative care."]]}};
var pS = "early", pT = "hr";
function steps() { return pS === "dcis" ? PATH.dcis : PATH[pS][pT]; }
function drawPath() {
  el("lx-type").hidden = pS === "dcis";
  root.querySelectorAll("[data-ps]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.ps === pS); });
  root.querySelectorAll("[data-pt]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.pt === pT); });
  el("lx-path").innerHTML = steps().map(function (s) { var q = /\?$/.test(s[0]); return '<li class="' + (q ? "q" : "") + '"><b>' + h(s[0]) + "</b><p>" + h(s[1]) + "</p></li>"; }).join("");
}

// ---------- 2. Pathology report (fictional) ----------
var REPORT = [
["Procedure", "Right breast, lumpectomy with sentinel lymph node biopsy", "The breast lump was removed with some normal tissue around it, along with the first lymph nodes that drain the area."],
["Histologic type", "Invasive ductal carcinoma (no special type)", "The most common type. “Invasive” means cells have grown out of the milk duct into nearby tissue. It does not mean the cancer has spread through the body."],
["Histologic grade", "Nottingham grade 2 (tubules 3, nuclei 2, mitoses 1; total 6 of 9)", "Grade is how abnormal the cells look, from 1 (closest to normal) to 3. It is different from stage, which is how far cancer has spread. Totals of 3–5 are grade 1, 6–7 grade 2 and 8–9 grade 3."],
["Tumor size", "1.8 cm in greatest dimension", "Measured under the microscope. This is usually more accurate than the size on a scan."],
["Ductal carcinoma in situ", "Present, about 10% of tumor", "Non-invasive cancer cells still inside the ducts. Common next to invasive cancer; it matters mainly for clear margins."],
["Margins", "Negative; closest margin 3 mm (posterior)", "No cancer at the cut edge. For invasive cancer, “no ink on tumor” is generally considered enough. A positive margin often means more surgery."],
["Lymphovascular invasion", "Not identified", "No cancer cells were seen inside small blood or lymph vessels. When present, it raises the risk of spread somewhat."],
["Lymph nodes", "1 of 3 sentinel nodes positive; macrometastasis 4 mm; no extranodal extension", "One of three nodes contained cancer. A deposit over 2 mm is called a macrometastasis. The cancer had not broken through the node's outer capsule."],
["Estrogen receptor (ER)", "Positive, 95%, strong", "The cancer uses estrogen signals, so hormone therapy is likely to help."],
["Progesterone receptor (PR)", "Positive, 60%, moderate", "Another hormone marker. Supports the ER result."],
["HER2", "IHC 1+ (negative)", "Not HER2-positive. IHC 1+ is now often called “HER2-low”, which matters for some drugs if the cancer is ever metastatic."],
["Ki-67", "18%", "The share of cells that are dividing. Laboratories measure it differently, so it is read alongside grade and genomic tests rather than alone."],
["Pathologic stage", "pT1c pN1a(sn)", "“p” means based on surgery. T1c: over 1 cm and up to 2 cm. N1a: 1–3 nodes with at least one deposit over 2 mm. “sn”: found by sentinel node biopsy. The full stage also uses M (distant spread), which this report does not give."]];
function drawReport() {
  el("lx-report").innerHTML = REPORT.map(function (r) { return "<details><summary><span>" + h(r[0]) + "</span><b>" + h(r[1]) + "</b></summary><p>" + h(r[2]) + "</p></details>"; }).join("");
}

// ---------- 3. Landmark trials ----------
// [name, year published, topic, cancer id, cancer label, question, result, limits, PMID, doi]
var TOPICS = [["all", "All"], ["immune", "Immune & cell therapy"], ["target", "Targeted & ADC"], ["local", "Surgery & radiation"], ["less", "Less treatment"], ["care", "Screening & living well"]];
var TRIALS = [
["NSABP B-06", 2002, "local", "breast", "Breast", "Is lumpectomy as safe as mastectomy?", "After 20 years, survival was no different. Adding radiation to lumpectomy cut recurrence in the breast from 39.2% to 14.3%.", "Began in 1976, before modern drugs and imaging; recurrence is lower today.", 12393820, "10.1056/NEJMoa022152"],
["Early palliative care (Temel)", 2010, "care", "nsclc", "Metastatic lung", "Does palliative care from diagnosis help?", "Better quality of life, less depression (16% vs 38%), and longer median survival (11.6 vs 8.9 months).", "One center, 151 patients; survival was not the main goal of the study.", 20818875, "10.1056/NEJMoa1000678"],
["NLST", 2011, "care", "nsclc", "Lung screening", "Does low-dose CT screening save lives in heavy smokers?", "Lung cancer deaths fell 20% (309 to 247 per 100,000 person-years) compared with chest X-ray.", "Nearly 1 in 4 CT screens was positive, and 96.4% of those were false alarms.", 21714641, "10.1056/NEJMoa1102873"],
["IRIS", 2017, "target", "cml", "Chronic myeloid leukemia", "Do imatinib's results last?", "An estimated 83.3% of people assigned to imatinib were alive at 10 years.", "Most of the comparison group switched to imatinib, so long-term survival could not be fairly compared.", 28273028, "10.1056/NEJMoa1609324"],
["TAILORx", 2018, "less", "breast", "HR+ breast, node-negative", "Who can skip chemotherapy?", "With a midrange 21-gene score, 9-year survival was 93.9% with hormone therapy alone and 93.8% with chemotherapy added.", "Some people aged 50 or younger did benefit from chemotherapy.", 29860917, "10.1056/NEJMoa1804710"],
["VISION", 2021, "target", "prostate", "Metastatic prostate", "Does targeted radiation (Lu-177-PSMA) extend life?", "Median survival 15.3 vs 11.3 months with standard care alone.", "Only for PSMA-positive cancer on PET; severe side effects were more common (52.7% vs 38.0%).", 34161051, "10.1056/NEJMoa2107322"],
["DESTINY-Breast04", 2022, "target", "breast", "HER2-low metastatic breast", "Can a HER2 drug work when HER2 is low?", "Median survival 23.4 vs 16.8 months with chemotherapy.", "Lung inflammation in 12.1%, fatal in 0.8%. Few patients had hormone-negative disease.", 35665782, "10.1056/NEJMoa2203690"],
["ProtecT", 2023, "less", "prostate", "Localized prostate", "Monitoring, surgery or radiation?", "After 15 years about 3% had died of prostate cancer in every group (3.1%, 2.2%, 2.9%).", "Metastases were about twice as common with monitoring (9.4% vs 4.7–5.0%).", 36912538, "10.1056/NEJMoa2214122"],
["ZUMA-7", 2023, "immune", "dlbcl", "Large B-cell lymphoma", "Is CAR-T better than transplant after a first early relapse?", "4-year survival 54.6% with axi-cel vs 46.0% with standard care.", "Only for people who relapsed early or did not respond, and were fit enough for treatment.", 37272527, "10.1056/NEJMoa2301665"],
["CARTITUDE-4", 2023, "immune", "mm", "Multiple myeloma", "Does earlier CAR-T help?", "At 12 months, 75.9% were alive without progression with cilta-cel vs 48.6% with standard care.", "This first report did not show a clear survival difference. 9.1% had cranial nerve palsy.", 37272512, "10.1056/NEJMoa2303379"],
["ADAURA", 2023, "target", "nsclc", "EGFR-mutated lung, after surgery", "Does osimertinib after surgery extend life?", "5-year survival 88% vs 78% with placebo (stage IB–IIIA).", "Three years of daily treatment. Only for cancers with specific EGFR mutations.", 37272535, "10.1056/NEJMoa2304594"],
["EV-302", 2024, "immune", "bladder", "Advanced bladder", "Can chemotherapy be replaced as first treatment?", "Median survival 31.5 months with enfortumab vedotin + pembrolizumab vs 16.1 with chemotherapy.", "Open-label, with median follow-up of 17.2 months at this report.", 38446675, "10.1056/NEJMoa2312117"],
["KEYNOTE-522", 2024, "immune", "breast", "Triple-negative breast", "Does immunotherapy before surgery save lives?", "5-year survival 86.6% with pembrolizumab + chemotherapy vs 81.7% with chemotherapy.", "Immune side effects can be permanent. Most people did well without it, so benefit varies.", 39282906, "10.1056/NEJMoa2409932"],
["ADRIATIC", 2024, "immune", "sclc", "Limited-stage small cell lung", "Does immunotherapy after chemoradiation help?", "Median survival 55.9 vs 33.4 months with placebo.", "Only for people whose cancer had not progressed after chemoradiation.", 39268857, "10.1056/NEJMoa2404873"],
["CheckMate 067", 2025, "immune", "melanoma", "Advanced melanoma", "How long do checkpoint inhibitor results last?", "Median survival at 10 years of follow-up: 71.9 months with nivolumab + ipilimumab, 36.9 with nivolumab, 19.9 with ipilimumab.", "The trial was not designed to compare the combination with nivolumab alone.", 39282897, "10.1056/NEJMoa2407417"],
["CHALLENGE", 2025, "care", "crc", "Colon, after chemotherapy", "Does a structured exercise program help?", "8-year survival 90.3% vs 83.2% with health education alone.", "Three-year coached program; more muscle and joint injuries (18.5% vs 11.5%).", 40450658, "10.1056/NEJMoa2502760"],
["RASolute 302", 2026, "target", "pancreas", "Metastatic pancreatic", "Can a RAS-blocking pill beat chemotherapy?", "Median survival 13.2 months with daraxonrasib vs 6.7 with chemotherapy.", "Open-label, in people who had already had treatment. Severe side effects in 61.8% (69.6% with chemotherapy).", 42223072, "10.1056/NEJMoa2605555"]];
var tT = "all";
function drawTrials() {
  root.querySelectorAll("[data-tt]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tt === tT); });
  el("lx-trials").innerHTML = TRIALS.filter(function (t) { return tT === "all" || t[2] === tT; }).sort(function (a, b) { return b[1] - a[1]; }).map(function (t) {
    return '<article class="card lx-trial"><div class="muted">' + t[1] + ' · <a href="#' + t[3] + '">' + h(t[4]) + "</a></div><h3>" + h(t[0]) + '</h3><p class="lx-q">' + h(t[5]) + "</p><p>" + h(t[6]) + '</p><p class="muted"><b>Keep in mind:</b> ' + h(t[7]) + '</p><a class="xlink" href="' + pm(t[8]) + '" target="_blank" rel="noopener">PubMed ' + t[8] + ' ↗</a> <a class="xlink" href="https://doi.org/' + t[9] + '" target="_blank" rel="noopener">Paper ↗</a></article>';
  }).join("");
}

// ---------- 4. Survival history (ACS Cancer Facts & Figures 2026, Table 7) ----------
var HIST = {"All cancers": [49, 63, 70], "Brain & nervous system": [23, 32, 33], "Breast (female)": [75, 87, 92], "Cervix": [69, 73, 68], "Colon & rectum": [50, 61, 65], "Esophagus": [5, 13, 22], "Hodgkin lymphoma": [72, 84, 89], "Kidney": [50, 62, 79], "Leukemia": [34, 48, 68], "Liver": [3, 7, 22], "Lung": [12, 15, 28], "Melanoma": [82, 91, 95], "Myeloma": [25, 32, 62], "Non-Hodgkin lymphoma": [47, 56, 74], "Oral cavity & throat": [53, 58, 69], "Ovary": [36, 43, 52], "Pancreas": [3, 4, 13], "Prostate": [68, 97, 98], "Stomach": [15, 22, 38], "Testis": [83, 96, 95], "Thyroid": [92, 95, 98], "Urinary bladder": [72, 80, 79], "Uterine corpus": [87, 84, 81]};
var NOTES = {
"Prostate": "PSA testing spread in the late 1980s and found many slow-growing cancers earlier. That raised survival even where the course of the disease did not change.",
"Thyroid": "Wider use of neck imaging found many tiny cancers that would never have caused harm.",
"Breast (female)": "Reflects both better treatment and mammography, which finds cancers earlier, including some that would not have caused harm.",
"Melanoma": "More skin checks and biopsies find more thin melanomas. Drugs since 2011 have also clearly improved survival in advanced disease.",
"Myeloma": "Follows the arrival of transplant, then proteasome inhibitors, lenalidomide-type drugs and antibodies.",
"Leukemia": "Mixes very different diseases. Targeted pills transformed chronic myeloid leukemia.",
"Lung": "Reflects earlier detection, better surgery and radiation, and targeted and immune drugs.",
"Cervix": "Screening removes precancers, which prevents many cancers altogether. The cancers that remain are not the easiest ones, so survival can stay flat even while deaths fall.",
"Uterine corpus": "One of the few with lower survival than in the 1970s. The mix of tumor types and patients has changed, so these periods are not a like-for-like comparison."};
function drawHist() {
  var k = el("lx-hist-sel").value, v = HIST[k], yrs = ["1975–77", "1995–97", "2015–21"];
  el("lx-hist").innerHTML = '<div class="lx-bars">' + v.map(function (p, i) { return '<div><span>' + yrs[i] + '</span><div class="lx-bar"><i style="width:' + p + '%"></i></div><b>' + p + "%</b></div>"; }).join("") + "</div><p>" + h(k + ": " + (v[2] - v[0] >= 0 ? "up " : "down ") + Math.abs(v[2] - v[0]) + " percentage points since the mid-1970s. ") + h(NOTES[k] || "Changes in detection, diagnosis and treatment can all contribute; survival figures alone cannot separate them.") + "</p>";
}
function drawLead() {
  var a = +el("lx-lead").value, y = 70 - a;
  el("lx-lead-out").innerHTML = "Diagnosed at <b>" + a + "</b>, died at <b>70</b>: lived <b>" + y + (y === 1 ? " year" : " years") + "</b> after diagnosis and " + (y >= 5 ? '<b style="color:var(--green)">counts as a 5-year survivor</b>' : '<b style="color:var(--red)">does not count as a 5-year survivor</b>') + ". The length of life did not change.";
}
function drawOver() {
  var n = +el("lx-over").value, s = Math.round((400 + n) / (1000 + n) * 100);
  el("lx-over-out").innerHTML = "<b>" + n.toLocaleString("en-US") + "</b> extra harmless cancers found: 5-year survival is <b>" + s + "%</b>. Deaths within 5 years: still <b>600</b>.";
}

var CSS = `
.lx section{margin:34px 0;scroll-margin-top:80px}
.lx .lx-seg{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}
.lx .lx-seg[hidden]{display:none}
.lx .lx-seg button{font:inherit;font-size:14px;min-height:40px;padding:6px 14px;border:1px solid var(--line);border-radius:20px;background:var(--panel);color:var(--ink);cursor:pointer}
.lx .lx-seg button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
.lx-path{list-style:none;counter-reset:s;margin:0;padding:0}
.lx-path li{counter-increment:s;position:relative;padding:0 0 18px 48px}
.lx-path li::before{content:counter(s);position:absolute;left:0;top:0;width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:600}
.lx-path li.q::before{border-radius:7px;background:var(--amber);color:#1c1c1c}
.lx-path li:not(:last-child)::after{content:"";position:absolute;left:15px;top:36px;bottom:4px;width:2px;background:var(--line)}
.lx-path p{margin:3px 0 0;color:var(--muted)}
.lx-rep details{border-top:1px solid var(--line)}
.lx-rep details:first-child{border-top:0}
.lx-rep summary{display:grid;grid-template-columns:210px 1fr 18px;gap:12px;padding:12px 0;cursor:pointer;list-style:none;font-size:15px}
.lx-rep summary::-webkit-details-marker{display:none}
.lx-rep summary::after{content:"+";color:var(--accent);font-weight:700;text-align:right}
.lx-rep details[open] summary::after{content:"–"}
.lx-rep summary span{color:var(--muted)}
.lx-rep summary b{font-weight:500}
.lx-rep details p{margin:0 0 14px;padding:10px 14px;background:var(--soft);border-radius:8px}
.lx-fict{display:inline-block;font-size:12.5px;font-weight:600;color:var(--red);border:1px solid var(--red);border-radius:6px;padding:2px 8px;margin-bottom:6px}
.lx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.lx-trial h3{margin:4px 0}.lx-trial p{margin:6px 0;font-size:15px}.lx-trial .muted{font-size:13.5px}.lx-trial .muted a{color:var(--accent)}
.lx-trial .lx-q{font-weight:600}.lx-trial .xlink{margin-right:12px}
.lx select{font:inherit;min-height:44px;max-width:100%;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink)}
.lx input[type=range]{width:100%;min-height:36px;accent-color:var(--accent)}
.lx-bars{margin:16px 0}
.lx-bars>div{display:grid;grid-template-columns:74px 1fr 46px;gap:10px;align-items:center;margin:8px 0;font-size:14.5px}
.lx-bar{height:18px;border-radius:5px;background:var(--soft);overflow:hidden}.lx-bar i{display:block;height:100%;background:var(--accent)}
.lx .two .card label{display:block;font-size:14px;color:var(--muted);margin-top:10px}
@media (max-width:900px){.lx section{scroll-margin-top:130px}}
@media (max-width:640px){.lx-rep summary{grid-template-columns:1fr 18px}.lx-rep summary b{grid-column:1;grid-row:2}}`;

function seg(attr, arr) { return arr.map(function (x) { return '<button type="button" data-' + attr + '="' + x[0] + '">' + h(x[1]) + "</button>"; }).join(""); }
function render() {
  if (!el("lx-style")) { var st = document.createElement("style"); st.id = "lx-style"; st.textContent = CSS; document.head.appendChild(st); }
  root.innerHTML = `<div class="lx">
  <div class="crumbs"><a href="#home">Home</a> › Learn by Example</div>
  <h1>Learn by Example</h1>
  <p class="lede">See how treatment decisions are made, how to read a pathology report, which trials changed care, and what survival trends can and cannot tell you.</p>
  <section id="examples-pathway"><h2>Breast cancer treatment pathway</h2>
    <p class="secnote">Choose a stage and type to see the usual order of decisions. Orange squares are decision points. This is a simplified teaching example, not reviewed by a clinician; real plans also depend on age, health, menopause and preferences.</p>
    <div class="card"><div class="lx-seg" role="group" aria-label="Stage">${seg("ps", SETTINGS)}</div><div class="lx-seg" id="lx-type" role="group" aria-label="Type">${seg("pt", TYPES)}</div><ol class="lx-path" id="lx-path" aria-live="polite"></ol></div>
    <p class="secnote" style="margin-top:10px"><a class="xlink" href="#breast">Full breast cancer page →</a> · <a class="xlink" href="https://www.cancer.gov/types/breast/patient/breast-treatment-pdq" target="_blank" rel="noopener">NCI: Breast cancer treatment ↗</a></p></section>
  <section id="examples-report"><h2>Pathology report decoder</h2>
    <p class="secnote">Tap any line to see what it means.</p>
    <div class="card"><span class="lx-fict">Fictional example — not a real patient</span><div class="lx-rep" id="lx-report"></div></div>
    <div class="card k-early" style="margin-top:12px"><h3>What this report does not tell you</h3><p style="margin:0">Whether cancer has spread elsewhere, the final overall stage, a genomic score, or how one person will do. Good questions to ask: “Are my margins clear?”, “Do I need more tests before we choose treatment?” and “How do these results change my plan?”</p></div></section>
  <section id="examples-trials"><h2>Landmark trials</h2>
    <p class="secnote">${TRIALS.length} randomized trials that changed care or our understanding of it. Figures come from each paper's abstract on PubMed, by year of publication. Results describe the people in the trial and may not apply to everyone.</p>
    <div class="lx-seg" role="group" aria-label="Topic">${seg("tt", TOPICS)}</div><div class="lx-grid" id="lx-trials"></div></section>
  <section id="examples-history"><h2>Survival since the 1970s</h2>
    <p class="secnote">5-year relative survival by period of diagnosis.</p>
    <div class="card"><select id="lx-hist-sel" aria-label="Cancer">${Object.keys(HIST).map(function (k) { return "<option>" + h(k) + "</option>"; }).join("")}</select><div id="lx-hist" aria-live="polite"></div><p class="muted" style="font-size:13px;margin-bottom:0">Source: <a class="xlink" href="https://www.cancer.org/content/dam/cancer-org/research/cancer-facts-and-statistics/annual-cancer-facts-and-figures/2026/2026-cancer-facts-and-figures.pdf" target="_blank" rel="noopener">American Cancer Society, Cancer Facts &amp; Figures 2026, Table 7 ↗</a></p></div>
    <h3 style="margin-top:22px">Why higher survival doesn't always mean fewer deaths</h3>
    <p class="secnote">Both examples use made-up numbers to show the idea. Survival counts people who have been diagnosed; the death rate (mortality) counts everyone. That is why screening is judged by deaths, not survival.</p>
    <div class="two"><div class="card"><h3>Lead-time bias</h3><p>Someone will die of cancer at 70 however early it is found.</p><label for="lx-lead">Age at diagnosis</label><input type="range" id="lx-lead" min="60" max="69" value="67"><p id="lx-lead-out" aria-live="polite"></p></div>
    <div class="card"><h3>Overdiagnosis</h3><p>Of 1,000 people with cancer, 400 are alive at 5 years. Now add harmless cancers found only by testing.</p><label for="lx-over">Harmless cancers added</label><input type="range" id="lx-over" min="0" max="2000" step="100" value="0"><p id="lx-over-out" aria-live="polite"></p></div></div></section>
  <div class="disc">Educational content only. It does not replace evaluation by your own oncology team.</div></div>`;
  root.querySelectorAll("[data-ps]").forEach(function (b) { b.addEventListener("click", function () { pS = b.dataset.ps; drawPath(); }); });
  root.querySelectorAll("[data-pt]").forEach(function (b) { b.addEventListener("click", function () { pT = b.dataset.pt; drawPath(); }); });
  root.querySelectorAll("[data-tt]").forEach(function (b) { b.addEventListener("click", function () { tT = b.dataset.tt; drawTrials(); }); });
  el("lx-hist-sel").addEventListener("change", drawHist);
  el("lx-lead").addEventListener("input", drawLead);
  el("lx-over").addEventListener("input", drawOver);
  drawPath(); drawReport(); drawTrials(); drawHist(); drawLead(); drawOver();
}
function route() {
  var x = location.hash.slice(1);
  if (x !== "examples" && x.indexOf("examples-") !== 0) return;
  render();
  if (x !== "examples") setTimeout(function () { var e = el(x); if (e) e.scrollIntoView({behavior: "smooth", block: "start"}); }, 0);
  if (matchMedia("(max-width:900px)").matches) document.body.classList.remove("nav");
}
window.addEventListener("hashchange", route); route();
})();
