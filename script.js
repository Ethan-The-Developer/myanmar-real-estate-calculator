const translations = {
  en: {
    appTitle: "Myanmar Real Estate Calculator",
    langBtn: "မြန်မာ",
    tabPrice: "Price",
    tabLoan: "Loan",
    tabRoi: "ROI",
    tabLand: "Land",
    tabBuild: "Build",
    tabCurr: "FX",
    tabIrd: "IRD",
    tabHistory: "History",
    priceTitle: "Property Price Calculator",
    priceDesc: "Enter the area and price per sq ft to see the total cost.",
    labelArea: "Area (Sq Ft)",
    labelPrice: "Price per Sq Ft (MMK)",
    calcBtn: "Calculate",
    priceResultLabel: "Total Price:",
    loanTitle: "Loan & Installment Calculator",
    loanDesc: "Estimate your monthly payment based on loan amount, interest, and term.",
    labelLoanAmount: "Loan Amount (MMK)",
    labelInterest: "Annual Interest Rate (%)",
    labelYears: "Loan Term (Years)",
    loanResultLabel: "Monthly Payment:",
    roiTitle: "ROI & Rental Yield Calculator",
    roiDesc: "Calculate your annual rental yield percentage and yearly income.",
    labelRoiPrice: "Property Price (MMK)",
    labelRoiRent: "Monthly Rent (MMK)",
    labelRoiExpenses: "Yearly Expenses (MMK)",
    roiYieldLabel: "Net Rental Yield:",
    roiIncomeLabel: "Net Yearly Income:",
    landTitle: "Land Measurement Calculator",
    landDesc: "Convert land size between Square Feet, Square Meters, Acres, and Hectares.",
    labelLandValue: "Enter Land Size",
    labelLandUnit: "Select Unit",
    convertBtn: "Convert",
    resSqftLabel: "Sq Ft:",
    resSqmLabel: "Sq M:",
    resAcreLabel: "Acres:",
    resHectareLabel: "Hectares:",
    buildTitle: "Construction Cost Calculator",
    buildDesc: "Estimate total building cost based on floor area, floors, and rate per sq ft.",
    labelBuildArea: "Area per Floor (Sq Ft)",
    labelBuildFloors: "Number of Floors",
    labelBuildRate: "Cost per Sq Ft (MMK)",
    buildAreaLabel: "Total Floor Area:",
    buildCostLabel: "Estimated Cost:",
    currTitle: "Currency Converter (Offline)",
    currDesc: "Convert between MMK and foreign currencies using your preferred exchange rate.",
    labelCurrAmount: "Amount",
    labelCurrFrom: "From",
    labelCurrTo: "To",
    labelCurrRate: "1 Foreign Unit = ? MMK (custom rate)",
    currResultLabel: "Converted Amount:",
    irdTitle: "IRD Tax Calculator",
    irdDesc: "Calculate buying or selling tax using IRD fixed rates or sale price.",
    labelIrdMode: "Tax Type",
    optIrdBuy: "Buying Tax",
    optIrdSell: "Selling Tax (Capital Gains)",
    labelIrdTsp: "Township (Official IRD Rate)",
    labelIrdRate: "IRD Fixed Rate per Sq Ft (MMK)",
    labelIrdWidth: "Width (ft)",
    labelIrdLength: "Length (ft)",
    labelIrdSale: "Current Sale Price (MMK) — Optional",
    labelIrdProof: "Income Tax Proof",
    optProofNo: "Cannot show income tax (7.5%)",
    optProofYes: "Can show enough income tax (4.5%)",
    labelIrdBuyCost: "Original Buying Cost (MMK)",
    labelIrdMaint: "Maintenance & Other Fees (MMK)",
    irdBaseLabel: "Taxable Value (Higher):",
    irdResultLabel: "Estimated IRD Tax:",
    irdSellNote: "Note: Capital gains tax (10%) must be paid within 1 month.",
    irdNoGainNote: "No capital gain — taxable gain is 0 MMK.",
    historyTitle: "Calculation History",
    clearBtn: "Clear",
    emptyHistory: "No calculations yet.",
    unit: "MMK",
    sqftUnit: "Sq Ft",
    copyBtn: "Copy Quote",
    shareBtn: "Share / Viber",
    copiedMsg: "Quote copied for Viber!"
  },
  my: {
    appTitle: "မြန်မာ အိမ်ခြံမြေ တွက်ချက်စက်",
    langBtn: "English",
    tabPrice: "ဈေးနှုန်း",
    tabLoan: "ချေးငွေ",
    tabRoi: "ROI",
    tabLand: "မြေအကျယ်",
    tabBuild: "ဆောက်လုပ်စရိတ်",
    tabCurr: "ငွေလဲ",
    tabIrd: "ရာဖြတ်နှုန်း",
    tabHistory: "မှတ်တမ်း",
    priceTitle: "အိမ်ခြံမြေ ဈေးနှုန်း တွက်ချက်စက်",
    priceDesc: "စုစုပေါင်း ကျသင့်ငွေကို သိရန် ဧရိယာနှင့် တစ်စတုရန်းပေ ဈေးနှုန်းကို ထည့်သွင်းပါ။",
    labelArea: "ဧရိယာ (စတုရန်းပေ)",
    labelPrice: "တစ်စတုရန်းပေ ဈေးနှုန်း (ကျပ်)",
    calcBtn: "တွက်ချက်မည်",
    priceResultLabel: "စုစုပေါင်း ဈေးနှုန်း:",
    loanTitle: "ချေးငွေနှင့် အရစ်ကျ တွက်ချက်စက်",
    loanDesc: "ချေးငွေပမာဏ၊ အတိုးနှုန်းနှင့် ကာလအပေါ် မူတည်၍ လစဉ်ပေးသွင်းငွေကို ခန့်မှန်းတွက်ချက်ပါ။",
    labelLoanAmount: "ချေးငွေ ပမာဏ (ကျပ်)",
    labelInterest: "နှစ်စဉ် အတိုးနှုန်း (%)",
    labelYears: "ချေးငွေ ကာလ (နှစ်)",
    loanResultLabel: "လစဉ် ပေးသွင်းငွေ:",
    roiTitle: "ROI နှင့် အငှားအကျိုးအမြတ် တွက်ချက်စက်",
    roiDesc: "နှစ်စဉ် အငှားအကျိုးအမြတ် ရာခိုင်နှုန်းနှင့် တစ်နှစ်စာ အသားတင်ဝင်ငွေကို တွက်ချက်ပါ။",
    labelRoiPrice: "အိမ်ခြံမြေ တန်ဖိုး (ကျပ်)",
    labelRoiRent: "လစဉ် အိမ်လခ (ကျပ်)",
    labelRoiExpenses: "နှစ်စဉ် ကုန်ကျစရိတ် (ကျပ်)",
    roiYieldLabel: "အသားတင် အငှားအကျိုးအမြတ်:",
    roiIncomeLabel: "နှစ်စဉ် အသားတင်ဝင်ငွေ:",
    landTitle: "မြေအကျယ်အဝန်း တွက်ချက်စက်",
    landDesc: "စတုရန်းပေ၊ စတုရန်းမီတာ၊ ဧက နှင့် ဟက်တာ အကြား ပြောင်းလဲတွက်ချက်ပါ။",
    labelLandValue: "မြေအကျယ်အဝန်း ထည့်သွင်းပါ",
    labelLandUnit: "ယူနစ် ရွေးချယ်ပါ",
    convertBtn: "ပြောင်းလဲမည်",
    resSqftLabel: "စတုရန်းပေ:",
    resSqmLabel: "စတုရန်းမီတာ:",
    resAcreLabel: "ဧက:",
    resHectareLabel: "ဟက်တာ:",
    buildTitle: "ဆောက်လုပ်ရေး ကုန်ကျစရိတ် တွက်ချက်စက်",
    buildDesc: "အထပ်အကျယ်၊ အထပ်အရေအတွက်နှင့် တစ်စတုရန်းပေ နှုန်းထားအပေါ် မူတည်၍ ခန့်မှန်းတွက်ချက်ပါ။",
    labelBuildArea: "တစ်ထပ် ဧရိယာ (စတုရန်းပေ)",
    labelBuildFloors: "အထပ် အရေအတွက်",
    labelBuildRate: "တစ်စတုရန်းပေ ဆောက်လုပ်ခ (ကျပ်)",
    buildAreaLabel: "စုစုပေါင်း အထပ်ဧရိယာ:",
    buildCostLabel: "ခန့်မှန်း ကုန်ကျစရိတ်:",
    currTitle: "ငွေလဲလှယ်နှုန်း ပြောင်းလဲစက် (အော့ဖ်လိုင်း)",
    currDesc: "မိမိသတ်မှတ်ထားသော ငွေလဲနှုန်းဖြင့် ကျပ်ငွေနှင့် နိုင်ငံခြားငွေ အကြား ပြောင်းလဲတွက်ချက်ပါ။",
    labelCurrAmount: "ပမာဏ",
    labelCurrFrom: "မှ",
    labelCurrTo: "သို့",
    labelCurrRate: "နိုင်ငံခြားငွေ ၁ ယူနစ် = ? ကျပ်",
    currResultLabel: "ပြောင်းလဲပြီး ပမာဏ:",
    irdTitle: "ရာဖြတ်နှုန်း အခွန်တွက်ချက်စက်",
    irdDesc: "ရာဖြတ်နှုန်း သို့မဟုတ် လက်ရှိရောင်းဈေးဖြင့် အဝယ်/အရောင်း အခွန်ကို တွက်ချက်ပါ။",
    labelIrdMode: "အခွန်အမျိုးအစား",
    optIrdBuy: "အဝယ်ခွန်",
    optIrdSell: "အရောင်းခွန် (အမြတ်ခွန်)",
    labelIrdTsp: "မြို့နယ် (တရားဝင် ရာဖြတ်နှုန်း)",
    labelIrdRate: "၁ စတုရန်းပေ ရာဖြတ်နှုန်း (ကျပ်)",
    labelIrdWidth: "အကျယ် (ပေ)",
    labelIrdLength: "အရှည် (ပေ)",
    labelIrdSale: "လက်ရှိ ရောင်းဈေး (ကျပ်) — မထည့်လည်းရပါ",
    labelIrdProof: "ဝင်ငွေခွန် ပြသနိုင်မှု",
    optProofNo: "ဝင်ငွေခွန် မပြနိုင်ပါ (၇.၅%)",
    optProofYes: "ဝင်ငွေခွန် လုံလောက်စွာ ပြနိုင်ပါသည် (၄.၅%)",
    labelIrdBuyCost: "မူလ ဝယ်ယူခဲ့သည့် တန်ဖိုး (ကျပ်)",
    labelIrdMaint: "ပြုပြင်ထိန်းသိမ်းစရိတ်နှင့် အခြားစရိတ် (ကျပ်)",
    irdBaseLabel: "အခွန်စည်းကြပ်မည့် တန်ဖိုး (အမြင့်ဆုံး):",
    irdResultLabel: "ခန့်မှန်း ရာဖြတ်အခွန်:",
    irdSellNote: "မှတ်ချက် - အရောင်းအမြတ်ခွန် (၁၀%) ကို ၁ လအတွင်း ပေးဆောင်ရပါမည်။",
    irdNoGainNote: "အမြတ်မရှိပါ — အခွန်စည်းကြပ်မည့် အမြတ် ၀ ကျပ် ဖြစ်ပါသည်။",
    historyTitle: "တွက်ချက်မှု မှတ်တမ်း",
    clearBtn: "ဖျက်မည်",
    emptyHistory: "မှတ်တမ်း မရှိသေးပါ။",
    unit: "ကျပ်",
    sqftUnit: "စတုရန်းပေ",
    copyBtn: "ကော်ပီကူးမည်",
    shareBtn: "မျှဝေမည် / Viber",
    copiedMsg: "Viber အတွက် ကော်ပီကူးပြီးပါပြီ!"
  }
};

// Official IRD Township Rates (MMK per sq ft)
// When you get updated PDF rates, add them here like: "bahan": 150000,
const townshipRates = {
  // example: 100000
};

let currentLang = "en";
let calcHistory = JSON.parse(localStorage.getItem("mmRealEstateHistory")) || [];
const globalShareBar = document.getElementById("global-share-bar");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const shareQuoteBtn = document.getElementById("share-quote-btn");
const copyToast = document.getElementById("copy-toast");

function showToast(msg) {
  copyToast.textContent = msg;
  copyToast.classList.add("show");
  setTimeout(() => copyToast.classList.remove("show"), 2000);
}

function formatQuoteText(item) {
  const title = currentLang === "en" ? item.typeEn : item.typeMy;
  return `Mingalar Realty — ${title}\n${item.details}\nResult: ${item.resultText}`;
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(translations[currentLang].copiedMsg);
    });
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(translations[currentLang].copiedMsg);
  }
}

function shareText(text) {
  if (navigator.share) {
    navigator.share({ text }).catch(() => copyText(text));
  } else {
    copyText(text);
  }
}

copyQuoteBtn.addEventListener("click", () => {
  if (calcHistory.length > 0) copyText(formatQuoteText(calcHistory[0]));
});

shareQuoteBtn.addEventListener("click", () => {
  if (calcHistory.length > 0) shareText(formatQuoteText(calcHistory[0]));
});

// Tab Switching
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-tab");

    tabBtns.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(targetId).classList.add("active");

    if (targetId === "history-tab") {
      renderHistory();
    }
    globalShareBar.style.display =
      targetId !== "history-tab" && calcHistory.length > 0 ? "flex" : "none";
  });
});

// Elements
const langToggleBtn = document.getElementById("lang-toggle");

const areaInput = document.getElementById("area-input");
const priceInput = document.getElementById("price-input");
const calcPriceBtn = document.getElementById("calc-price-btn");
const priceResultValue = document.getElementById("price-result-value");

const loanAmountInput = document.getElementById("loan-amount");
const interestRateInput = document.getElementById("interest-rate");
const loanYearsInput = document.getElementById("loan-years");
const calcLoanBtn = document.getElementById("calc-loan-btn");
const loanResultValue = document.getElementById("loan-result-value");

const roiPriceInput = document.getElementById("roi-price");
const roiRentInput = document.getElementById("roi-rent");
const roiExpensesInput = document.getElementById("roi-expenses");
const calcRoiBtn = document.getElementById("calc-roi-btn");
const roiYieldValue = document.getElementById("roi-yield-value");
const roiIncomeValue = document.getElementById("roi-income-value");

const landValueInput = document.getElementById("land-value");
const landUnitSelect = document.getElementById("land-unit");
const calcLandBtn = document.getElementById("calc-land-btn");
const resSqft = document.getElementById("res-sqft");
const resSqm = document.getElementById("res-sqm");
const resAcre = document.getElementById("res-acre");
const resHectare = document.getElementById("res-hectare");

const buildAreaInput = document.getElementById("build-area");
const buildFloorsInput = document.getElementById("build-floors");
const buildRateInput = document.getElementById("build-rate");
const calcBuildBtn = document.getElementById("calc-build-btn");
const buildTotalArea = document.getElementById("build-total-area");
const buildTotalCost = document.getElementById("build-total-cost");

const currAmountInput = document.getElementById("curr-amount");
const currFromSelect = document.getElementById("curr-from");
const currToSelect = document.getElementById("curr-to");
const currRateInput = document.getElementById("curr-rate");
const calcCurrBtn = document.getElementById("calc-curr-btn");
const currResultValue = document.getElementById("curr-result-value");

// IRD Elements
const irdModeSelect = document.getElementById("ird-mode");
const irdTspSelect = document.getElementById("ird-tsp");
const irdRateInput = document.getElementById("ird-rate");
const irdWidthInput = document.getElementById("ird-width");
const irdLengthInput = document.getElementById("ird-length");
const irdSalePriceInput = document.getElementById("ird-sale-price");
const irdBuyGroup = document.getElementById("ird-buy-group");
const irdSellGroup = document.getElementById("ird-sell-group");
const irdIncomeProofSelect = document.getElementById("ird-income-proof");
const irdBuyCostInput = document.getElementById("ird-buy-cost");
const irdMaintCostInput = document.getElementById("ird-maint-cost");
const calcIrdBtn = document.getElementById("calc-ird-btn");
const irdBaseValue = document.getElementById("ird-base-value");
const irdResultValue = document.getElementById("ird-result-value");
const irdNoteEl = document.getElementById("ird-note");

const historyListEl = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history-btn");

// IRD Mode Switch (Buy vs Sell)
irdModeSelect.addEventListener("change", () => {
  if (irdModeSelect.value === "buy") {
    irdBuyGroup.style.display = "block";
    irdSellGroup.style.display = "none";
  } else {
    irdBuyGroup.style.display = "none";
    irdSellGroup.style.display = "block";
  }
  irdNoteEl.style.display = "none";
});

// IRD Township Dropdown Auto-Fill
irdTspSelect.addEventListener("change", () => {
  const selected = irdTspSelect.value;
  if (selected !== "manual" && townshipRates[selected]) {
    irdRateInput.value = townshipRates[selected];
  }
});

// History Helpers
function saveToHistory(typeEn, typeMy, details, resultText) {
  const now = new Date();
  const timeStr = now.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  calcHistory.unshift({
    typeEn,
    typeMy,
    details,
    resultText,
    timeStr
  });

  if (calcHistory.length > 50) {
    calcHistory.pop();
  }
  globalShareBar.style.display = "flex";

  localStorage.setItem("mmRealEstateHistory", JSON.stringify(calcHistory));
}

function renderHistory() {
  const t = translations[currentLang];
  historyListEl.innerHTML = "";

  if (calcHistory.length === 0) {
    historyListEl.innerHTML = `<p class="empty-history">${t.emptyHistory}</p>`;
    return;
  }

  calcHistory.forEach((item) => {
    const typeLabel = currentLang === "en" ? item.typeEn : item.typeMy;
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <div class="history-top">
        <span class="history-type">${typeLabel}</span>
        <span class="history-time">${item.timeStr}</span>
      </div>
      <div class="history-details">${item.details}</div>
      <div class="history-result">${item.resultText}</div>
      <div class="history-actions">
        <button type="button" class="history-mini-btn copy">${currentLang === "en" ? "Copy" : "ကော်ပီ"}</button>
        <button type="button" class="history-mini-btn share">${currentLang === "en" ? "Share" : "မျှဝေ"}</button>
      </div>
    `;

    const quote = formatQuoteText(item);
    div.querySelector(".copy").addEventListener("click", () => copyText(quote));
    div.querySelector(".share").addEventListener("click", () => shareText(quote));
    historyListEl.appendChild(div);
  });
}

clearHistoryBtn.addEventListener("click", () => {
  calcHistory = [];
  localStorage.removeItem("mmRealEstateHistory");
  renderHistory();
});

// Language Switching
langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "my" : "en";
  const t = translations[currentLang];

  document.getElementById("app-title").textContent = t.appTitle;
  langToggleBtn.textContent = t.langBtn;
  document.getElementById("tab-price").textContent = t.tabPrice;
  document.getElementById("tab-loan").textContent = t.tabLoan;
  document.getElementById("tab-roi").textContent = t.tabRoi;
  document.getElementById("tab-land").textContent = t.tabLand;
  document.getElementById("tab-build").textContent = t.tabBuild;
  document.getElementById("tab-curr").textContent = t.tabCurr;
  document.getElementById("tab-ird").textContent = t.tabIrd;
  document.getElementById("tab-history").textContent = t.tabHistory;

  document.getElementById("price-title").textContent = t.priceTitle;
  document.getElementById("price-desc").textContent = t.priceDesc;
  document.getElementById("label-area").textContent = t.labelArea;
  document.getElementById("label-price").textContent = t.labelPrice;
  calcPriceBtn.textContent = t.calcBtn;
  document.getElementById("price-result-label").textContent = t.priceResultLabel;

  document.getElementById("loan-title").textContent = t.loanTitle;
  document.getElementById("loan-desc").textContent = t.loanDesc;
  document.getElementById("label-loan-amount").textContent = t.labelLoanAmount;
  document.getElementById("label-interest").textContent = t.labelInterest;
  document.getElementById("label-years").textContent = t.labelYears;
  calcLoanBtn.textContent = t.calcBtn;
  document.getElementById("loan-result-label").textContent = t.loanResultLabel;

  document.getElementById("roi-title").textContent = t.roiTitle;
  document.getElementById("roi-desc").textContent = t.roiDesc;
  document.getElementById("label-roi-price").textContent = t.labelRoiPrice;
  document.getElementById("label-roi-rent").textContent = t.labelRoiRent;
  document.getElementById("label-roi-expenses").textContent = t.labelRoiExpenses;
  calcRoiBtn.textContent = t.calcBtn;
  document.getElementById("roi-yield-label").textContent = t.roiYieldLabel;
  document.getElementById("roi-income-label").textContent = t.roiIncomeLabel;

  document.getElementById("land-title").textContent = t.landTitle;
  document.getElementById("land-desc").textContent = t.landDesc;
  document.getElementById("label-land-value").textContent = t.labelLandValue;
  document.getElementById("label-land-unit").textContent = t.labelLandUnit;
  calcLandBtn.textContent = t.convertBtn;
  document.getElementById("res-sqft-label").textContent = t.resSqftLabel;
  document.getElementById("res-sqm-label").textContent = t.resSqmLabel;
  document.getElementById("res-acre-label").textContent = t.resAcreLabel;
  document.getElementById("res-hectare-label").textContent = t.resHectareLabel;

  document.getElementById("build-title").textContent = t.buildTitle;
  document.getElementById("build-desc").textContent = t.buildDesc;
  document.getElementById("label-build-area").textContent = t.labelBuildArea;
  document.getElementById("label-build-floors").textContent = t.labelBuildFloors;
  document.getElementById("label-build-rate").textContent = t.labelBuildRate;
  calcBuildBtn.textContent = t.calcBtn;
  document.getElementById("build-area-label").textContent = t.buildAreaLabel;
  document.getElementById("build-cost-label").textContent = t.buildCostLabel;

  document.getElementById("curr-title").textContent = t.currTitle;
  document.getElementById("curr-desc").textContent = t.currDesc;
  document.getElementById("label-curr-amount").textContent = t.labelCurrAmount;
  document.getElementById("label-curr-from").textContent = t.labelCurrFrom;
  document.getElementById("label-curr-to").textContent = t.labelCurrTo;
  document.getElementById("label-curr-rate").textContent = t.labelCurrRate;
  calcCurrBtn.textContent = t.convertBtn;
  document.getElementById("curr-result-label").textContent = t.currResultLabel;

  document.getElementById("ird-title").textContent = t.irdTitle;
  document.getElementById("ird-desc").textContent = t.irdDesc;
  document.getElementById("label-ird-mode").textContent = t.labelIrdMode;
  document.getElementById("opt-ird-buy").textContent = t.optIrdBuy;
  document.getElementById("opt-ird-sell").textContent = t.optIrdSell;
  document.getElementById("label-ird-tsp").textContent = t.labelIrdTsp;
  document.getElementById("label-ird-rate").textContent = t.labelIrdRate;
  document.getElementById("label-ird-width").textContent = t.labelIrdWidth;
  document.getElementById("label-ird-length").textContent = t.labelIrdLength;
  document.getElementById("label-ird-sale").textContent = t.labelIrdSale;
  document.getElementById("label-ird-proof").textContent = t.labelIrdProof;
  document.getElementById("opt-proof-no").textContent = t.optProofNo;
  document.getElementById("opt-proof-yes").textContent = t.optProofYes;
  document.getElementById("label-ird-buy-cost").textContent = t.labelIrdBuyCost;
  document.getElementById("label-ird-maint").textContent = t.labelIrdMaint;
  calcIrdBtn.textContent = t.calcBtn;
  document.getElementById("ird-base-label").textContent = t.irdBaseLabel;
  document.getElementById("ird-result-label").textContent = t.irdResultLabel;

  copyQuoteBtn.textContent = t.copyBtn;
  shareQuoteBtn.textContent = t.shareBtn;

  document.getElementById("history-title").textContent = t.historyTitle;
  clearHistoryBtn.textContent = t.clearBtn;

  calculatePrice(false);
  calculateLoan(false);
  calculateRoi(false);
  calculateLand(false);
  calculateBuild(false);
  calculateCurrency(false);
  calculateIrd(false);
  renderHistory();
});

// Property Price Calculator
function calculatePrice(save = true) {
  const unit = translations[currentLang].unit;
  const area = parseFloat(areaInput.value);
  const price = parseFloat(priceInput.value);

  if (isNaN(area) || isNaN(price) || area <= 0 || price <= 0) {
    priceResultValue.textContent = `0 ${unit}`;
    return;
  }

  const total = area * price;
  const resultText = `${total.toLocaleString()} ${unit}`;
  priceResultValue.textContent = resultText;

  if (save) {
    saveToHistory(
      "Property Price",
      "အိမ်ခြံမြေ ဈေးနှုန်း",
      `${area.toLocaleString()} sq ft × ${price.toLocaleString()} MMK`,
      resultText
    );
  }
}

calcPriceBtn.addEventListener("click", () => calculatePrice(true));

// Loan & Installment Calculator
function calculateLoan(save = true) {
  const unit = translations[currentLang].unit;
  const principal = parseFloat(loanAmountInput.value);
  const annualRate = parseFloat(interestRateInput.value);
  const years = parseFloat(loanYearsInput.value);

  if (isNaN(principal) || isNaN(annualRate) || isNaN(years) || principal <= 0 || years <= 0 || annualRate < 0) {
    loanResultValue.textContent = `0 ${unit}`;
    return;
  }

  const monthlyRate = annualRate / 100 / 12;
  const totalPayments = years * 12;
  let monthlyPayment = 0;

  if (monthlyRate === 0) {
    monthlyPayment = principal / totalPayments;
  } else {
    monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1);
  }

  const resultText = `${Math.round(monthlyPayment).toLocaleString()} ${unit}`;
  loanResultValue.textContent = resultText;

  if (save) {
    saveToHistory(
      "Loan Payment",
      "ချေးငွေ အရစ်ကျ",
      `${principal.toLocaleString()} MMK | ${annualRate}% | ${years} yrs`,
      `${resultText} / mo`
    );
  }
}

calcLoanBtn.addEventListener("click", () => calculateLoan(true));

// ROI & Rental Yield Calculator
function calculateRoi(save = true) {
  const unit = translations[currentLang].unit;
  const propertyPrice = parseFloat(roiPriceInput.value);
  const monthlyRent = parseFloat(roiRentInput.value);
  const yearlyExpenses = parseFloat(roiExpensesInput.value) || 0;

  if (isNaN(propertyPrice) || isNaN(monthlyRent) || propertyPrice <= 0 || monthlyRent < 0) {
    roiYieldValue.textContent = "0.00%";
    roiIncomeValue.textContent = `0 ${unit}`;
    return;
  }

  const netYearlyIncome = monthlyRent * 12 - yearlyExpenses;
  const netYield = (netYearlyIncome / propertyPrice) * 100;

  const yieldText = `${netYield.toFixed(2)}%`;
  const incomeText = `${Math.round(netYearlyIncome).toLocaleString()} ${unit}`;

  roiYieldValue.textContent = yieldText;
  roiIncomeValue.textContent = incomeText;

  if (save) {
    saveToHistory(
      "ROI & Yield",
      "ROI နှင့် အကျိုးအမြတ်",
      `Price: ${propertyPrice.toLocaleString()} | Rent: ${monthlyRent.toLocaleString()}/mo`,
      `${yieldText} (${incomeText}/yr)`
    );
  }
}

calcRoiBtn.addEventListener("click", () => calculateRoi(true));

// Land Measurement Calculator
function calculateLand(save = true) {
  const val = parseFloat(landValueInput.value);
  const unit = landUnitSelect.value;

  if (isNaN(val) || val < 0) {
    resSqft.textContent = "0";
    resSqm.textContent = "0";
    resAcre.textContent = "0";
    resHectare.textContent = "0";
    return;
  }

  let sqft = 0;
  if (unit === "sqft") sqft = val;
  if (unit === "sqm") sqft = val * 10.7639;
  if (unit === "acre") sqft = val * 43560;
  if (unit === "hectare") sqft = val * 107639.1;

  const sqm = sqft / 10.7639;
  const acre = sqft / 43560;
  const hectare = sqft / 107639.1;

  const sqftStr = sqft.toLocaleString(undefined, { maximumFractionDigits: 2 });
  const sqmStr = sqm.toLocaleString(undefined, { maximumFractionDigits: 2 });
  const acreStr = acre.toLocaleString(undefined, { maximumFractionDigits: 4 });
  const hectareStr = hectare.toLocaleString(undefined, { maximumFractionDigits: 4 });

  resSqft.textContent = sqftStr;
  resSqm.textContent = sqmStr;
  resAcre.textContent = acreStr;
  resHectare.textContent = hectareStr;

  if (save) {
    saveToHistory(
      "Land Measurement",
      "မြေအကျယ်အဝန်း",
      `${val.toLocaleString()} ${unit}`,
      `${sqftStr} Sq Ft | ${sqmStr} Sq M | ${acreStr} Acres`
    );
  }
}

calcLandBtn.addEventListener("click", () => calculateLand(true));

// Construction Cost Calculator
function calculateBuild(save = true) {
  const unit = translations[currentLang].unit;
  const sqftUnit = translations[currentLang].sqftUnit;
  const area = parseFloat(buildAreaInput.value);
  const floors = parseFloat(buildFloorsInput.value);
  const rate = parseFloat(buildRateInput.value);

  if (isNaN(area) || isNaN(floors) || isNaN(rate) || area <= 0 || floors <= 0 || rate <= 0) {
    buildTotalArea.textContent = `0 ${sqftUnit}`;
    buildTotalCost.textContent = `0 ${unit}`;
    return;
  }

  const totalArea = area * floors;
  const totalCost = totalArea * rate;

  const areaText = `${totalArea.toLocaleString()} ${sqftUnit}`;
  const costText = `${Math.round(totalCost).toLocaleString()} ${unit}`;

  buildTotalArea.textContent = areaText;
  buildTotalCost.textContent = costText;

  if (save) {
    saveToHistory(
      "Construction Cost",
      "ဆောက်လုပ်ရေး စရိတ်",
      `${area.toLocaleString()} sq ft × ${floors} floors @ ${rate.toLocaleString()}`,
      `${costText} (${areaText})`
    );
  }
}

calcBuildBtn.addEventListener("click", () => calculateBuild(true));

// Currency Converter (Offline Custom Rate)
function calculateCurrency(save = true) {
  const amount = parseFloat(currAmountInput.value);
  const fromCurr = currFromSelect.value;
  const toCurr = currToSelect.value;
  const rate = parseFloat(currRateInput.value);

  if (isNaN(amount) || amount < 0) {
    currResultValue.textContent = `0 ${toCurr}`;
    return;
  }

  if (fromCurr === toCurr) {
    currResultValue.textContent = `${amount.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${toCurr}`;
    return;
  }

  if (isNaN(rate) || rate <= 0) {
    currResultValue.textContent = currentLang === "en" ? "Enter rate" : "နှုန်းထားထည့်ပါ";
    return;
  }

  let result = 0;
  if (fromCurr === "MMK" && toCurr !== "MMK") {
    result = amount / rate;
  } else if (fromCurr !== "MMK" && toCurr === "MMK") {
    result = amount * rate;
  } else {
    currResultValue.textContent = currentLang === "en" ? "Select MMK" : "MMK ရွေးပါ";
    return;
  }

  const resultText = `${result.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${toCurr}`;
  currResultValue.textContent = resultText;

  if (save) {
    saveToHistory(
      "Currency Converter",
      "ငွေလဲလှယ်နှုန်း",
      `${amount.toLocaleString()} ${fromCurr} → ${toCurr} (rate: ${rate.toLocaleString()})`,
      resultText
    );
  }
}

calcCurrBtn.addEventListener("click", () => calculateCurrency(true));

// IRD Tax Calculator
function calculateIrd(save = true) {
  const t = translations[currentLang];
  const unit = t.unit;
  const mode = irdModeSelect.value;
  const rate = parseFloat(irdRateInput.value) || 0;
  const width = parseFloat(irdWidthInput.value) || 0;
  const length = parseFloat(irdLengthInput.value) || 0;
  const salePrice = parseFloat(irdSalePriceInput.value) || 0;

  const area = width * length;
  const irdAssessed = area * rate;
  const taxableValue = Math.max(irdAssessed, salePrice);

  if (taxableValue <= 0) {
    irdBaseValue.textContent = `0 ${unit}`;
    irdResultValue.textContent = `0 ${unit}`;
    irdNoteEl.style.display = "none";
    return;
  }

  irdBaseValue.textContent = `${Math.round(taxableValue).toLocaleString()} ${unit}`;

  if (mode === "buy") {
    const hasProof = irdIncomeProofSelect.value === "yes";
    const taxRate = hasProof ? 0.045 : 0.075;
    const taxRateLabel = hasProof ? "4.5%" : "7.5%";
    const taxAmount = taxableValue * taxRate;
    const resultText = `${Math.round(taxAmount).toLocaleString()} ${unit}`;

    irdResultValue.textContent = resultText;
    irdNoteEl.style.display = "none";

    if (save) {
      saveToHistory(
        "IRD Buying Tax",
        "ရာဖြတ် အဝယ်ခွန်",
        `Taxable: ${Math.round(taxableValue).toLocaleString()} MMK | Rate: ${taxRateLabel}`,
        resultText
      );
    }
  } else {
    const buyCost = parseFloat(irdBuyCostInput.value) || 0;
    const maintCost = parseFloat(irdMaintCostInput.value) || 0;
    const totalCost = buyCost + maintCost;
    const gain = taxableValue - totalCost;
    const taxAmount = gain > 0 ? gain * 0.1 : 0;
    const resultText = `${Math.round(taxAmount).toLocaleString()} ${unit}`;

    irdResultValue.textContent = resultText;
    irdNoteEl.textContent = gain > 0 ? t.irdSellNote : t.irdNoGainNote;
    irdNoteEl.style.display = "block";

    if (save) {
      saveToHistory(
        "IRD Selling Tax",
        "ရာဖြတ် အရောင်းခွန်",
        `Taxable: ${Math.round(taxableValue).toLocaleString()} | Cost: ${Math.round(totalCost).toLocaleString()} | Gain: ${Math.round(Math.max(gain, 0)).toLocaleString()}`,
        resultText
      );
    }
  }
}

calcIrdBtn.addEventListener("click", () => calculateIrd(true));

// Initial History Render
renderHistory();
