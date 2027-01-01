// reports.js

// ==== SHOP CONFIG (paste encrypted keys from Python output) ====
const shopConfig = {
  "TNS": {
    "url": "https://tns.marammuralidhar3234.workers.dev/rest/",
//    "url": "https://innosmartisca-d3db.restdb.io/rest/",
    "encKey": "ki62s6ktea89p72RjFNDDrqVjKrUUT9i7d78cup3kqCEK1KvuFaLDkY7PdjUrnT5S5eQzFF2/9FGDGrt3SflYA==",
    "name": "Thanisandra",
    "whatsapp_number": ["8722036021"],
    "passEncKey": "69ld7qHQJoJPBF4DOVjuosBi4TolejRpqs10lV3u2eBiwynC+1RwkThiB/y20HZZ"
  },
  "JKR": {
    "url": "https://jkr.marammuralidhar3234.workers.dev/rest/",
//    "url": "https://innosmartiscajkr-30a7.restdb.io/rest/",
    "encKey": "Fr4R+Qu6i1p+hdfcmDrm4bywTHY/b863GlNnuA9p9uo3x5nnahlJqvssPOJRt1BcDXLw34a2rIrcT81DmMe7xQ==",
    "name": "Jakkur",
    "whatsapp_number": ["9743823134", "7892256106"],
    "passEncKey": "du5XypdqcGbw8BpvfSdpOllLtzuSp4Kgdp7y+pFq5DKzls/oE384l2qCLOOv2+bY"
  },
  "KNKN": {
    // "url": "https://jkr.marammuralidhar3234.workers.dev/rest/",
    "url": "https://scaknk-bb9b.restdb.io/rest/",
    "encKey": "wdnHapRRTSCp15Tf0HskoK+FKgdLO8DeM9BeFbqAy1Oe8dqD1ja6UfKXGfhu7N4CuW10y9Fn2Wce+58++xpYWw==",
    "name": "Kanaka Nagar",
    "whatsapp_number": ["9591312316"],
    "passEncKey": "69ld7qHQJoJPBF4DOVjuosBi4TolejRpqs10lV3u2eBiwynC+1RwkThiB/y20HZZ"
  },
  "HRLR": {
    "url": "https://hrlr.marammuralidhar3234.workers.dev/rest/",
//    "url": "https://ylgharalur-be6e.restdb.io/rest/",
    "encKey": "bKuxUJfSNeOtp67m3v4WC39P+xPn/7a5QJNCYF1ogTW0OXSgOaxpNb+jvSBQq+93kZGHU3Bj87QFi9FAk7No+g==",
    "name": "Haralur",
//    "whatsapp_number": ["8073959696"]
    "whatsapp_number": ["8073959696"],
    "passEncKey": "96Q6YnI4d5LGf/rFIyMWOWKu4JF6nc6tdnysCG45u0A9OhkkjA8qxc8qKHTfbz98"
  }
//  ,
//  "ADYAR": {
//    "url": "https://adyar-e5d4.restdb.io/rest/",
//    "encKey": "TWmA4zjwdd3mWhsFEHnJmP9adh8snZ6+Bkx/VOXgoiUExZnhCAG53crsV3iu3TcRBn3i8TZ3ku/uvd+fBuMyMQ==",
//    "name": "Adyar",
//    "whatsapp_number": ["9591312316"]
//  }
};

//  "HRLR": { "url": "https://ylghrlr-1795.restdb.io/rest/",
//    "encKey": "2BX/pNW9wc4beTsrRlfC8N1CGsgPK0AMLDJvWzivhHdfg2Wsn76QMwqdAHEUCy6dIxTLGEWQVGF9CRu2LnBWOw==" }
//  "HRLR": { "url": "https://ylgharalur-be6e.restdb.io/rest/",
//    "encKey": "bKuxUJfSNeOtp67m3v4WC39P+xPn/7a5QJNCYF1ogTW0OXSgOaxpNb+jvSBQq+93kZGHU3Bj87QFi9FAk7No+g==" }


table_columns = {
  "detailedBills" : ['TicketID', 'Date', 'Time', 'Name', 'Phone', 'Price', 'Discount', 'NetSale', 'Tax', 'Gross', 'Services', 'ServiceDesc', 'EmpName', 'PaymentType', 'Cash', 'UPI', 'Card'],
  "bills" : ['TicketID', 'Date', 'Time', 'Name', 'Phone', 'Services', 'Price', 'Discount', 'NetSale', 'Gross', 'PaymentType'],
  "services" : ['TicketID', 'Date', 'Time', 'Name', 'Phone', 'ServiceName', 'EmpName', 'Price', 'Discount', 'NetSale', 'PaymentType', 'Section'],
  "employeeSales": ['Name', 'Bills', 'Services', 'Price', 'Discount', 'NetSale', 'ABV', 'ASB'],
  "callBacks": ['Phone', 'Name', 'Visits', 'BillsSummary', 'TotalNetSale', 'TicketID', 'ServiceDesc', 'EmpName', 'NetSale', 'Notes', 'Action'],
  "callBacksOnHold": ['Phone', 'Name', 'UpdatedDate', 'DueDate', 'Status', 'Notes', 'Action'],
  "dailyCash": ['Date', 'OpeningBalance', 'Cash', 'CashGiven', 'CashGivenTo', 'ChangeMissed', 'CashInBox'],
  "serviceWiseSales": ['Name', 'Count', 'Price', 'Discount', 'NetSale', 'Section', 'Providers'],
  "packages": ['TicketID', 'Phone', 'Name', 'NetSale', 'Type', 'Amount', 'Balance', 'Ratio'],
  "packagesBalances": ['TicketID', 'Phone', 'Name', 'NetSale', 'Amount', 'Balance'],
  "GSTDetails": ['Month', 'StartingBill', 'LastBill', 'TotalBills', 'Cancelled', 'Price', 'Discount', 'NetSale', 'Tax', 'Gross']
};

table_click_links = {
  "callBacks": {
    "Phone": ["detailedAllBills", "Phone"]
  },
  "employeeSales": {
    "Name": ["services", "EmpName"],
    "Shop": ["employeeSales", "Shop"]
  },
  "employeeSectionSales": {
    "Name": ["services", "EmpName"]
  },
  "serviceWiseSales": {
    "Name": ["services", "Name"],
    "Section": ["services", "Section"]
  },
  "sectionWiseSales": {
    "Name": ["services", "Section"]
  },
  "daywiseSales": {
    "Date": ["detailedBills", "Date"],
    "Shop": ["detailedBills", "Shop"]
  },
  "detailedBills": {
    "TicketID": ["services", "TicketID"],
    "Phone": ["detailedAllBills", "Phone"],
    "Shop": ["services", "Shop"]
  },
  "services": {
    "Phone": ["detailedAllBills", "Phone"],
    "Section": ["services", "Section"]
  },
  "bills": {
    "TicketID": ["services", "TicketID"],
    "Phone": ["detailedAllBills", "Phone"]
  },
  "detailedAllBills": {
    "Phone": ["detailedAllBills", "Phone"]
  },
  "callBacksOnHold": {
    "Phone": ["detailedAllBills", "Phone"]
  },
  "packages": {
    "TicketID": ["detailedAllBills", "TicketID"],
    "Phone": ["detailedAllBills", "Phone"]
  },
  "packagesBalances": {
    "TicketID": ["detailedAllBills", "TicketID"],
    "Phone": ["packages", "Phone"]
  },
  "monthlySales": {
    "Shop": ["daywiseSales", "Shop"]
  }
}

const common_pkg_cols = ["SCAPackage", "PackagesSold"]
const nrs_pkg_cols = ["NRSPackage"]
const ylg_pkg_cols = ["HomeBSC", "OtherBSC", "BSCSold"]
const moneyColumns = ['Tax', 'Gross', 'Cash', 'UPI', 'Card', ...common_pkg_cols, ...nrs_pkg_cols, ...ylg_pkg_cols]
const numericColumns = ['Price', 'Discount', 'NetSale', 'ABV', 'ASB', 'TotalNetSale', 'RealNetSale', ...moneyColumns];
const excludeColumnsInSearchTable = ['PaymentType', ...moneyColumns];

employee_name_map = {
  "Guru": "Guru prasad",
  "Komati": "Komathi",
  "sarita": "Sarita",
  "Ritu": "Sharmila",
  "Ali": "Lucky",
  "Mariya": "Rekha",
  'Mary': "mary L",
  'Kavya': "Ashwini",
  'Sneha': 'Suprita',
  'Toheed': "Sameer",
  "Bhanu": "Bhuvaneshwari",
  "Rahil": "Raheel",
  "bhuvaneshwari": "Bhuvaneshwari",
  "sajid": "Sajid",
  "sona": "Sona",
  "Margareat": "Danish",
  "Ritika": "Sharmila"
};


function is_all_stores(){
  return shopSelect.value === "";
}

function is_ylg(){
  return ["HRLR", "ADYAR"].includes(shopSelect.value);
}

function get_emp_name(service){
  emp_name = service.empname;
  if(service.ServiceName.indexOf("BSC -") >= 0) {
    return "BSC Sales";
  }
  if(service.ServiceName.indexOf("SCA Package") >= 0) {
    return "Package Sales";
  }
  return employee_name_map[emp_name.trim()] || emp_name.trim();
}

function get_ticket_id(ticket_id){
  return is_ylg() ? ticket_id.toLowerCase().replace("mmd", "") : ticket_id;
}

range_columns = ["Bills", "Services", 'Price', "Discount", "NetSale", "Tax", "Gross", "ABV", "ASB", "Cash", "UPI", "Card"];
daywise_reports = ["daywiseSales", "daywiseSplit", "daywiseNRSOnly"];
monthly_reports = ["monthlySales", "monthlySplit", "monthlyNRSOnly"];
paymode_reports = [...daywise_reports, ...monthly_reports, "detailedBills", "detailedAllBills"];
tables_for_all_stores = {"daywiseSales" : "Daily Sales", "monthlySales" : "Monthly Sales",
                          "employeeSales" : "Emp Sales", "detailedBills" : "Bills", "services" : "Services",
                          "detailedAllBills": "All Bills", "packages": "Packages", "GSTDetails": "GST Details"};

daywise_reports.forEach(reportType => {
  table_columns[reportType] = ["Date"].concat(range_columns);
});
monthly_reports.forEach(reportType => {
  table_columns[reportType] = ["Month"].concat(range_columns);
});


sections_map = {
  "Pedi Mani": ["pedi", "mani", "reflexology", "Cut and Polish"],
  "Hair Coloring": ["grey coverage", "coloring", "highlight", "ammonia", "Root Touch", "colour"],
  "Hair Treatments": ["treatment", "botox", "keratin", "dandruf", "hairfall", "Fibre", "Botoplexx", "smooth", "HAIR FALL"],
  "Hair Spa & Massage": ["spa", "massage", "pro fiber", "rejuvenate", "frizz"],
  "Hair Cuts & Styles": ["cut", "blow", "beard", "bangs", "hair styl", "shave", "tongs", "hair do",
                        "change of styl", "conditioning", "ironing", "hair wash", "trim", "Shampoo and Condition"],
  "De-tan & Facials": ["facial", "ultimo", "fruit", "detan", "de-tan", "cleanup", "blaster", "bleach", "bliss",
                        "glow", "no tan", "hydration", "back polish", "kanpeki", "Skin Radiance", "Whitening",
                        "Under Eye", "add on mask", "sensi bright"],
  "Threading & Waxing": ["thread", "wax", "peel", "half legs", "underarm", "sides"],
  "Makeup": ["saree", "nail", "makeup", "make-up", "polish", "updo"],
  "Membership": ["membership", "bsc"],
  "Products": ["loreal", "prime", "acia oil", " shampoo", " mask", "masque", "acai", "conditioner", "face wash"],
  "Other Combos": ["combo", "package"],
  "Others": []
}

table_columns["detailedAllBills"] = [...table_columns["detailedBills"]];
table_columns["sectionWiseSales"] = [...table_columns["serviceWiseSales"]];
table_columns["sectionWiseSales"].push("Services");
table_columns["employeeSectionSales"] = ["Name"];
Object.keys(sections_map).forEach(section_name => {table_columns["employeeSectionSales"].push(section_name)});

bill_reports = ["bills", "detailedBills", "detailedAllBills"];
non_group_reports = ["services", "bills", "detailedBills", "detailedAllBills", "callBacks", "callBacksOnHold",
                      "dailyCash", "packages", "packagesBalances"];
never_call_again_list = ["Not Happy", "Moved Out of Town", "Never Call Again"];
non_shop_reports = ["bills", "daywiseSplit", "monthlySplit", "monthlyNRSOnly", "summaryNRSOnly", "daywiseNRSOnly", "GSTDetails"];
non_sum_row_reports = ["callBacks", "callBacksOnHold", "dailyCash", "packages", "packagesBalances", "GSTDetails"];
non_net_sales_reports = ["employeeSectionSales", ...non_sum_row_reports]

let db_config = {}
let db_url = "";
let db_headers = {};
let last_data = [];
let full_data = [];
let packages_data = [];
let packages_balance = {};
let packages_ratio = {};
let pkgs_bills_to_add = [];
let current_rows = [];
let all_bills = {};
let call_backs = {};
let services_config = {};
let servicesDict = {};
let employees_config = {};
let empNames = null;
let cash_rows = {};
let dt_table = null;
let store_view = true;
let only_today = false;
let only_today_all_bills_dt_filter = null;
let all_emp_names = new Set();
let all_section_names = new Set();
let next_bill_number = null;


// ==== CRYPTO DECRYPT FUNCTION ====
function decryptApiKey(encryptedKey, password) {
  const raw = CryptoJS.enc.Base64.parse(encryptedKey);

  // Split salt (16 bytes), IV (16 bytes), ciphertext
  const salt = CryptoJS.lib.WordArray.create(raw.words.slice(0, 4), 16);
  const iv   = CryptoJS.lib.WordArray.create(raw.words.slice(4, 8), 16);
  const ciphertext = CryptoJS.lib.WordArray.create(raw.words.slice(8));

  // Derive key with PBKDF2
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: 256/32,
    iterations: 100000
  });

  // Decrypt with AES-CBC + PKCS7
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: ciphertext },
    key,
    { iv: iv, padding: CryptoJS.pad.Pkcs7, mode: CryptoJS.mode.CBC }
  );

  return decrypted.toString(CryptoJS.enc.Utf8);
}

// ==== POPULATE SHOP DROPDOWN ====
window.onload = function() {
  for (const shop in shopConfig) {
    let opt = document.createElement("option");
    opt.value = shop;
    opt.textContent = shop;
    shopSelect.appendChild(opt);
  }
  resizeCanvas();

  document.querySelectorAll(".report-trigger").forEach(trigger_element => {
    trigger_element.addEventListener("change", fetchReport);
  });
  document.querySelectorAll(".cash-trigger").forEach(trigger_element => {
    trigger_element.addEventListener("change", calculate_cash_in_box);
  });

  const params = new URLSearchParams(window.location.search);
  const shopParam = params.get("shop");
  const pswParam = params.get("psw");
  only_today = params.get("only_today") == "true";
  store_view = params.get("from_store") == "true";
  if (pswParam) {
    loginDiv.style.display = "none"
    password.value = pswParam;
  }

  if (shopParam) {
    shopSelect.value = {"2339": "JKR", "1526": "TNS"}[shopParam] || shopParam;
    console.log("🔹 Default shop set from URL:", shopParam);
    shopSelectDiv.style.display = "none"
  }

  if(store_view) {
    non_shop_reports.forEach(option_to_remove => {
      for (let i = 0; i < reportTypeSelector.options.length; i++) {
        if (option_to_remove == reportTypeSelector.options[i].value) {
          reportTypeSelector.remove(i);
          break;
        }
      }
    });
  }

  if(is_all_stores()){
    // remove all entries in reportTypeSelector except tables_for_all_stores
    for (let i = reportTypeSelector.options.length - 1; i >= 0; i--) {
      reportTypeSelector.remove(i);
    }
    Object.entries(tables_for_all_stores).forEach(tbl_entries => {
      let opt = document.createElement("option");
      opt.value = tbl_entries[0];
      opt.textContent = tbl_entries[1];
      reportTypeSelector.appendChild(opt);
    });
  }
  if (pswParam) {
    login();
  }
};

function set_from_date_to_month_beginning(today) {
  today = (new Date(today.getTime() - 330 * 60000));
  fromDatePicker.value = (new Date(Date.UTC(today.getFullYear(), today.getMonth(), 1))).toISOString().split('T')[0];
}

function process_packages_data(){
  packages_balance = [];
  packages_ratio = [];
  packages_data.forEach(pr => {
    if(!(pr.phone in packages_balance)){
      packages_balance[pr.phone] = 0
    }
    packages_balance[pr.phone] += pr.amount;
    if(pr.amount > 0){
      if(!(pr.phone in packages_ratio)){
        packages_ratio[pr.phone] = [0, 0]
      }
      packages_ratio[pr.phone][0] += pr.netsale;
      packages_ratio[pr.phone][1] += pr.amount;
    }
  });
}

function get_packages_net_sale(package_sale, phone_num){
  pr = 1;
  if(phone_num in packages_ratio && package_sale > 0){
    pr = packages_ratio[phone_num][0] / packages_ratio[phone_num][1];
  }
  return package_sale * pr;
}

function getSection(serviceName) {
  const lowerService = serviceName.toLowerCase();

  for (const [section, keywords] of Object.entries(sections_map)) {
    if (keywords.some(keyword => lowerService.includes(keyword.toLowerCase()))) {
      return section;
    }
  }
  return "Others";
}

function get_yesterday_date_num(today_date) {
  const yesterday = new Date(today_date);
  yesterday.setDate(yesterday.getDate() - 1);
  return parseInt(yesterday.toISOString().split('T')[0].replace(/-/g, ""), 10)
}

function reset_date_pickers(){
  if(is_all_stores() || only_today){
    rangeSelector.value = "today";
  }
  else{
    rangeSelector.value = "thisMonth";
  }
  rangeChanged(false);
}

function get_ist_date(){
  const nowUtc = new Date();
  return new Date(nowUtc.getTime() + 330 * 60000);
}

function get_duplicates(){
  all_nums = [];
  duplicates = [];
  full_data.forEach(daySale => {
    daySale['bills'].forEach(bill => {
        tkt_id = bill.TicketID;
        if(all_nums.includes(tkt_id)){ duplicates.push(tkt_id)}
        else {all_nums.push(tkt_id)}
    });
  });
  return duplicates;
}

function delete_duplicates(){
  delete_bills(get_duplicates());
}

function rangeChanged(update_report=true) {
  rangeValue = rangeSelector.value;
  const today = new Date();
  let fromDate, toDate;
  toDate = today
  if (rangeValue === "today") {
    toDate = today;
    fromDate = today;
  }
  else if (rangeValue === "yesterday") {
    toDate = new Date(today.getTime() - 24 * 3600 * 1000);
    fromDate = toDate;
  }
  else if (rangeValue === "thisWeek") {
    const dayOfWeek = today.getDay(); // Sunday - Saturday : 0 - 6
    const diffToMonday = (dayOfWeek + 6) % 7; // Convert Sunday=0 to 6, Monday=1 to 0, ..., Saturday=6 to 5
    fromDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - diffToMonday);
  }
  else if (rangeValue === "lastWeek") {
    const dayOfWeek = today.getDay();
    const diffToLastMonday = (dayOfWeek + 6) % 7 + 7; // Go back to last week's Monday
    fromDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - diffToLastMonday);
    toDate = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + 6); // Last week's Sunday
  }
  else if (rangeValue === "thisMonth") {
    fromDate = new Date(today.getFullYear(), today.getMonth(), 1);
  }
  else if (rangeValue === "lastMonth") {
    fromDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    toDate = new Date(today.getFullYear(), today.getMonth(), 0);
  }
  else if (rangeValue === "thisYear") {
    fromDate = new Date(today.getFullYear(), 0, 1);
  }
  else if (rangeValue === "lastYear") {
    fromDate = new Date(today.getFullYear() - 1, 0, 1);
    toDate = new Date(today.getFullYear() - 1, 11, 31);
  }
  else{
    alert("Invalid range selection", rangeValue);
    return
  }
  const offset = today.getTimezoneOffset()
  fromDate = new Date(fromDate.getTime() - offset * 60000);
  toDate = new Date(toDate.getTime() - offset * 60000);
  fromDatePicker.value = fromDate.toISOString().split('T')[0];
  toDatePicker.value = toDate.toISOString().split('T')[0];
  if(update_report){
    fetchReport();
  }
}

function reportsShopSelectorChanged(){
  if(reportsShopSelector.value === "all"){
    dt_table.column(0).search('').draw();
  }
  else{
    dt_table.column(0).search('^' + reportsShopSelector.value + '$', true, false).draw();
  }
}

// ==== LOGIN HANDLER ====
async function login() {
  spinnerOverlay.style.display = "flex";
  const shop = shopSelect.value;
  const passwd = password.value;

  try {
    db_config = {};
    full_data = [];
    packages_data = [];
    packages_balance = {};
    packages_ratio = {};
    call_backs = {};
    services_config = {};
    employees_config = {};
    empNames = null;
    all_emp_names = new Set();
    all_section_names = new Set();

    pay_modes_to_add = is_all_stores() ? [...nrs_pkg_cols, ...ylg_pkg_cols] : is_ylg() ? ylg_pkg_cols : nrs_pkg_cols;
    pay_modes_to_add = [...common_pkg_cols, ...pay_modes_to_add];
    pay_modes_to_add.forEach(bsc => {
      paymode_reports.forEach(tblType => {
        if(!table_columns[tblType].includes(bsc)){
          table_columns[tblType].push(bsc);
        }
      });
    });

    Object.keys(table_columns).forEach(tblType => {
      if (!non_net_sales_reports.includes(tblType)){
        if(!table_columns[tblType].includes("RealNetSale")){
          table_columns[tblType].push("RealNetSale");
        }
      }
    });

    daywise_reports.forEach(reportType => {
      if(!table_columns[reportType].includes("NewClients")){
        table_columns[reportType].push("NewClients");
      }
    });

    if (is_all_stores()) {
      // Attempt to fetch config/daysales from all shops in parallel
      const shopEntries = Object.entries(shopConfig);
      const shopPromises = shopEntries.map(async ([shopCode, cfg]) => {
        try {
          const encKey = cfg.encKey;
          const url = cfg.url;
          const encPasswd = decryptApiKey(cfg.passEncKey, passwd);
          const apiKey = decryptApiKey(encKey, encPasswd);
          if (!apiKey) {
            console.warn(`Skipping ${shopCode} - bad password/API key`);
            return null;
          }
          const headers = { headers: { "Content-Type": "application/json", "x-apikey": apiKey, "cache-control": "no-cache" } };

          // fetch config
          const cfgResp = await fetch(url + "config", headers);
          if (!cfgResp.ok) throw new Error(`${shopCode} config fetch failed ${cfgResp.status}`);
          const cfgData = await cfgResp.json();
          // merge config entries (caller code expects db_config keys)
          cfgData.forEach(row => {
            db_config[row["config_name"]] = row["config_value"];
            if (row["config_name"] == "callback"){
              // merge callback maps (later shops may override same phone)
              call_backs = Object.assign(call_backs || {}, { config_value: Object.assign({}, (call_backs.config_value || {}), row["config_value"]) });
            }
            if (row["config_name"] == "services"){
              services_config = services_config || row;
              servicesDict = Object.assign(servicesDict || {}, row["config_value"]);
            }
            if (row["config_name"] == "employees"){
              employees_config = employees_config || row;
              empNames = empNames || row["config_value"];
            }
          });

          // fetch packages
          const pkResp = await fetch(url + "scapackages", headers);
          if (pkResp.ok) {
            const pkData = await pkResp.json();
            // tag package rows with shop
            pkData.forEach(p => { p._Shop = shopCode; p._ShopName = cfg.name; packages_data.push(p); });
            packages_data.sort((a, b) => (a.bill_id < b.bill_id ? -1 : 1))
          }

          // fetch daysales and tag with shop
          const daysResp = await fetch(url + "daysales?max=5000", headers);
          if (!daysResp.ok) throw new Error(`${shopCode} daysales fetch failed ${daysResp.status}`);
          const days = await daysResp.json();
          days.forEach(day => {
            // tag day and each bill inside with Shop and ShopName
            day._Shop = shopCode;
            day._ShopName = cfg.name;
            if (Array.isArray(day.bills)) {
              day.bills.forEach(b => {
                b._Shop = shopCode;
                b._ShopName = cfg.name;
              });
            }
            full_data.push(day);
          });

          return shopCode;
        } catch (err) {
          console.warn(`Skipping ${shopCode}:`, err);
          return null;
        }
      });

      await Promise.all(shopPromises);
      process_packages_data();
      // After aggregated fetches, continue UI setup like single-shop login success
      spinnerOverlay.style.display = "none";
      loginDiv.style.display = "none";
      document.title = "All Stores Combined";

      reset_date_pickers();
      populate_all_bills();
      populateSearchLists();
      reportTypeSelector.value = "daywiseSales";
      reportsShopSelector.innerHTML = `<option value="all">All Stores</option>` +
      Object.entries(shopConfig).map(([code, cfg]) => `<option value="${code}">${cfg.name}</option>`).join("");
      reportsShopSelector.value = 'all';
      reportsShopSelectorDiv.style.display = "block";
      fetchReport();
      spinnerOverlay.style.display = "none";
      dataDiv.style.display = "block";
      return;
    }

    // Original single-shop login flow (unchanged)
    const encKey = shopConfig[shop].encKey;
    db_url = shopConfig[shop].url;
    const apiUrl = db_url + "config";
    const db_apiKey = decryptApiKey(encKey, passwd);

    if (!db_apiKey) throw "Bad password";
    db_headers = {
      headers: {
        "Content-Type": "application/json",
        "x-apikey": db_apiKey,
        "cache-control": "no-cache"
      }
    }

    // Test fetch
    fetch(apiUrl, db_headers)
    .then(res => {
      if (res.status === 429) {
        return res.json().then(errData => {
          const match = errData.msg && errData.msg.match(/(\d+):(\d+):(\d+)/);
          if (match) {
            const hours = parseInt(match[1], 10);
            const minutes = parseInt(match[2], 10);
            const seconds = parseInt(match[3], 10);

            const now = new Date();
            const unblockTime = new Date(now.getTime() +
              (hours * 3600 + minutes * 60 + seconds) * 1000
            );

            // Format date and time in 12h with AM/PM
            const options = {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              second: '2-digit',
              hour12: true
            };
            const formattedDateTime = unblockTime.toLocaleString(undefined, options);

            alert(
              `⚠️ DB Requests limit hit!\n${errData.msg}\n\n` +
              `You can retry after: ${formattedDateTime}`
            );
          } else {
            alert(`⚠️ DB Requests limit hit!\n${errData.msg}\n\nContact Murali with this Error Message`);
          }
          return null; // Stop further processing
        });
      }
      console.log(res);
      if (!res.ok) throw "Login failed - " + res.status;
      return res.json();
    })
    .then(data => {
      if (data == null) {return};
      console.log(data);
      loginDiv.style.display = "none";
      document.title = shopConfig[shop].name;

      if(is_ylg()){
        if(!store_view){
          ["bills", "detailedBills", "services"].forEach(tblType => {
            if(!table_columns[tblType].includes("BSC")){
              table_columns[tblType].push("BSC");
            }
          });
        }
      }

      document.querySelectorAll(".ylgOnly").forEach(item => { item.style.display = is_ylg() ? "block" : "none" });
      document.querySelectorAll(".nrsOnly").forEach(item => { item.style.display = is_ylg() ? "none" : "block" });
      document.querySelectorAll(".ownerOnly").forEach(item => { item.style.display = store_view ? "none" : "block" });

      // Simple render for debugging
      console.log("✅ Data:", data);
      data.forEach(row => {
        db_config[row["config_name"]] = row["config_value"];
        if (row["config_name"] == "callback"){
          call_backs = row;
        }
        if (row["config_name"] == "services"){
          services_config = row;
          servicesDict = services_config["config_value"];
        }
        if (row["config_name"] == "employees"){
          employees_config = row;
          empNames = employees_config["config_value"];
        }
      });

      if(only_today) {
        document.getElementById("rangeSelector").disabled = true
        document.getElementById("fromDatePicker").disabled = true
        document.getElementById("toDatePicker").disabled = true
      }

      reset_date_pickers();
      fetch(db_url + "scapackages", db_headers).then(packages_resp => {
        return packages_resp.json();
      }).then(packages_resp_data => {
        packages_data = packages_resp_data;
        packages_data.sort((a, b) => (a.bill_id < b.bill_id ? -1 : 1))
        process_packages_data();
        fetch(db_url + "daysales?max=5000", db_headers).then(data_res => {
          return data_res.json();
        }).then(data_response => {
          full_data = data_response;
          populate_all_bills()

          populateSearchLists();

          full_data.forEach(day_sale => {
            cash_data = day_sale["cashdata"];
            if (cash_data){
              cash_rows[day_sale["datenum"]] = cash_data;
            }
          });
          fetchReport();
          dataDiv.style.display = "block";
          spinnerOverlay.style.display = "none";
        });
      });
    })
    .catch(err => {
      loginError.textContent = `Invalid password or API key - ${err.message || err}`;
      spinnerOverlay.style.display = "none";
      console.log(err);
      alert(`Invalid password or API key - ${err.message || err}`);
    });
  } catch (e) {
    console.log(e);
    loginError.textContent = `Invalid password - ${e}`;
    alert(`Invalid password - ${e}`);
    spinnerOverlay.style.display = "none";
  }
}

function populate_all_bills() {
  all_bills = {};
  max_bill_id = 1;
  formatReportData(full_data, "bills").forEach(bill_entry => {
    if (!(bill_entry.Phone in all_bills)){
      all_bills[bill_entry.Phone] = {"bills": [], "last_bill_date": null};
    }
    all_bills[bill_entry.Phone]["bills"].push(bill_entry);
    all_bills[bill_entry.Phone]["last_bill_date"] = bill_entry.Date;

    if(bill_entry.TicketID > max_bill_id) {
      max_bill_id = bill_entry.TicketID;
    }
  });
  next_bill_number = parseInt(max_bill_id) + 1;
}

function calcPayments(bill, gst_percent) {
  let cash = 0, upi = 0, card = 0, home_bsc = 0, other_bsc = 0, nrs_pkg=0, sca_pkg=0, pkg_sold=0, bsc_sold=0;
  const payment_types = new Set();

  bill.payment.forEach(p => {
    p_amount = p.Tender || 0;
    if(p_amount < 1){
      return;
    }
    const mode = (p.ModeofPayment || "").toLowerCase();
    if (mode === "cash") {
      payment_types.add("Cash");
      cash += p_amount - (p.ChangeAmt || 0);
    } else if (mode === "ewallet") {
      payment_types.add("UPI");
      upi += p_amount;
    } else if (mode === "otherbsc") {
      payment_types.add("OtherBSC");
      other_bsc += p_amount;
    } else if (mode.indexOf("bsc") > -1) {
      payment_types.add("HomeBSC");
      home_bsc += p_amount;
    } else if (mode.indexOf("amex") > -1 || mode.indexOf("scapackage") > -1) {
      payment_types.add("SCAPackage");
      sca_pkg += p_amount;
    } else {
      payment_types.add("Card")
      card += p_amount;
    }
  });
  bill_ph = bill.Phone;
  adv_amount = bill.AdvanceAmount || 0;
  if(adv_amount > 0){
    payment_types.add("NRSPackage");
    nrs_pkg += adv_amount || 0;
    bill_ph = "NotAPhone";
  }
  payment_type = Array.from(payment_types).join("/");
  service_name_for_real_sale = bill.ticket[0]["ServiceName"].toLowerCase();
  if (service_name_for_real_sale.indexOf("bsc") >= 0){
    real_net_sale = 0;
    real_ratio = 0;
    bsc_sold = bill.ticket[0].Price;
  }
  else if (service_name_for_real_sale.indexOf("sca package") >= 0){
    real_net_sale = 0;
    real_ratio = 0;
    pkg_sold = bill.ticket[0].Price;
  }
  else{
    real_gross = cash + upi + card + (other_bsc * 0.45) + (home_bsc * 0.60) + (nrs_pkg * 0.9) + get_packages_net_sale(sca_pkg, bill_ph);
    real_net_sale =  real_gross / (1 + gst_percent);
    real_ratio = real_gross / (cash + upi + card + other_bsc + home_bsc + nrs_pkg + sca_pkg) || 0;
  }
  return { cash, upi, card, home_bsc, other_bsc, nrs_pkg, sca_pkg,
          real_net_sale, real_ratio, payment_type, pkg_sold, bsc_sold };
}

function calcTickets(tickets) {
  let servicesCount = 0;
  let discountSum = 0;
  let priceSum = 0;
  const serviceNames = [];
  const empNamesSet = new Set();
  emp_sale = {};
  section_sale = {};

  tickets.forEach(service => {
    discount = service.DiscountAmount || 0;
    discountSum += discount;
    price = service.Qty * (service.Price || 0);
    priceSum += price;
    netSale = price - discount;
    servicesCount += service.Qty || 0;
    serviceNames.push(service.ServiceName);
    emp_name = get_emp_name(service);
    empNamesSet.add(emp_name);
    if(!emp_sale[emp_name]){
      emp_sale[emp_name] = 0;
    }
    emp_sale[emp_name] += netSale;
    section_name = getSection(service.ServiceName);
    if(!section_sale[section_name]){
      section_sale[section_name] = 0;
    }
    section_sale[section_name] += netSale;
    all_emp_names.add(emp_name);
    all_section_names.add(section_name);
  });
  netSalesSum = priceSum - discountSum;

  return { servicesCount, priceSum, discountSum, netSalesSum, serviceNames, empNamesSet, emp_sale, section_sale };
}

function get_bsc_sale_flag(bill) {
  bsc_flag = 0;
  if(is_ylg()) {
  //  "HomeBSC", "OtherBSC"
    is_home_bsc = false;
    is_other_bsc = false;
    bill.payment.find(payment => {
      if(payment["ModeofPayment"] == "HomeBSC") {
        bsc_flag = 1;
      }
      if(payment["ModeofPayment"] == "OtherBSC") {
        bsc_flag = 2;
      }
      return bsc_flag > 0;
    });
  }
  return bsc_flag;
}

function get_real_net_sales(real_net_sale_ratio, service, is_single=false)  {
  net_sale = ((!is_single? service.Qty : 1) * service.Price)
  net_sale = net_sale - (service.DiscountAmount / (! is_single ? 1 : service.Qty));
  return net_sale * real_net_sale_ratio;
}

function is_call_back_on_hold(call_back_data){
  const today = get_ist_date();
  today_string = today.toISOString().split('T')[0];
  return never_call_again_list.includes(call_back_data.Status) || (call_back_data.DueDate > today_string);
}

function formatReportData(rawData, reportType) {
  const grouped = {};
  const direct_rows = [];

  if (reportType == "callBacks"){
    const today = get_ist_date();
    today_string = today.toISOString().split('T')[0];
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    const fortyFiveDaysAgo = new Date(today);
    fortyFiveDaysAgo.setDate(today.getDate() - 45);

    Object.values(all_bills).filter(entry => {
      const entryDate = new Date(entry.last_bill_date);
      return entryDate >= oneYearAgo && entryDate <= fortyFiveDaysAgo;
    }).forEach(selected_entry => {
      row = selected_entry.bills.at(-1);
      row.Notes = "";
      row.TotalNetSale = 0;
      row.Visits = selected_entry.bills.length;
      row.BillsSummary = [];
      selected_entry.bills.forEach(bill => {
        row.BillsSummary.push(bill.Date + " : " + bill.NetSale.toFixed(0));
        row.TotalNetSale += bill.NetSale;
      });
      row.BillsSummary = row.BillsSummary.join("<br />");
      if (row.Phone in call_backs["config_value"]) {
        call_back_data = call_backs["config_value"][row.Phone]
        if (is_call_back_on_hold(call_back_data)) {
          return;
        }
        else {
          row.Notes = call_back_data.DueDate + "<br />" + call_back_data.Status + " : " + call_back_data.Notes;
        }
      }
      row.Action = "Update";
      direct_rows.push(row);
    });
  }
  else if (reportType == "callBacksOnHold"){
    Object.entries(call_backs["config_value"]).forEach(function([phone_num, call_back_data]) {
      if(is_call_back_on_hold(call_back_data)) {
        row = {...call_back_data};
        row.Phone = phone_num;
        row.Action = "Delete";
        direct_rows.push(row);
      }
    });
  }
  else if (reportType == "dailyCash"){
    rawData.forEach(day => {
      if(day["cashdata"]){
        row = {...day["cashdata"]};
        const str = day["datenum"].toString();
        row.Date = str.slice(0, 4) + "-" + str.slice(4, 6) + "-" + str.slice(6, 8);
        direct_rows.push(row);
      }
    });
  }
  else if (reportType.indexOf("packages") >= 0){
    packages_data.forEach(pr => {
      phone = pr["phone"];
      net_sale = pr.netsale || 0;
      if (net_sale == 0 && reportType != "packages"){
        return;
      }
      row = {"TicketID": pr.bill_id, "Phone": phone, "NetSale": net_sale, "Shop": pr._Shop,
              "Amount": net_sale > 0 ? pr["amount"] : 0 - pr["amount"],
              "Balance": net_sale > 0 ? packages_balance[phone] : "-",
              "Ratio": net_sale > 0 ? (packages_ratio[phone][0] / packages_ratio[phone][1]).toFixed(2) : "-",
              "Type": net_sale > 0 ? "Sale" : "Redemption",
              "Name": all_bills[phone] ? all_bills[phone].bills[0].Name : "Unknown"};
      direct_rows.push(row);
      direct_rows.sort((a, b) => (a.TicketID < b.TicketID ? 1 : -1))
    });
  }
  else {
    rawData.forEach(day => {
      const bills = day.bills || [];
      gst_percent = day.datenum > 20250921 ? 0.05 : 0.18;
      bills.forEach(bill => {
        // Format date -> YYYY-MM-DD
        const [datePart, timePart] = bill.TimeMark.split(" ");
        if (reportType.endsWith("NRSOnly") && bill.mmd) return;

        bsc_flag = get_bsc_sale_flag(bill);
        report_bsc_flag = bsc_flag == 0 ? "No BSC" : bsc_flag == 1 ? "Home BSC" : "Other BSC";
        const { cash, upi, card, home_bsc, other_bsc, nrs_pkg, sca_pkg,
                real_net_sale, real_ratio, payment_type, pkg_sold, bsc_sold } = calcPayments(bill, gst_percent);

        if (non_group_reports.includes(reportType)) {
          if (reportType === "services") {
            bill.ticket.forEach(service => {
              for (let i = 0; i < service.Qty; i++) {
                row = {
                  Shop: bill._Shop,
                  TicketID: get_ticket_id(bill.TicketID),
                  Date: datePart,
                  Time: timePart,
                  Phone: bill.Phone,
                  Name: bill.Name,
                  ServiceID: service.ServiceID,
                  ServiceName: service.ServiceName,
                  Price: service.Price,
                  Discount: (service.DiscountAmount / service.Qty),
                  NetSale: service.Price - (service.DiscountAmount / service.Qty),
                  RealNetSale: get_real_net_sales(real_ratio, service, 1),
                  EmpName: get_emp_name(service),
                  PaymentType: payment_type,
                  Section: getSection(service.ServiceName),
                  GSTPercent: gst_percent,
                  BSC: report_bsc_flag
                };
                direct_rows.push(row)
              }
            });
          } else if (bill_reports.includes(reportType)) {
            const { servicesCount, priceSum, discountSum, netSalesSum, serviceNames, empNamesSet } = calcTickets(bill.ticket);

            row = {
              Shop: bill._Shop,
              TicketID: get_ticket_id(bill.TicketID),
              Date: datePart,
              Time: timePart,
              Phone: bill.Phone,
              Name: bill.Name,
              Price: priceSum,
              Discount: discountSum,
              NetSale: netSalesSum,
              RealNetSale: real_net_sale,
              Tax: Number((netSalesSum * gst_percent).toFixed(2)),
              Gross: Number((netSalesSum * (1 + gst_percent)).toFixed(2)),
              Services: servicesCount,
              ServiceDesc: serviceNames.join("/"),
              EmpName: Array.from(empNamesSet).join("/"),
              PaymentType: payment_type,
              Cash: cash,
              UPI: upi,
              OtherBSC: other_bsc,
              HomeBSC: home_bsc,
              Card: card,
              SCAPackage: sca_pkg,
              NRSPackage: nrs_pkg,
              PackagesSold: pkg_sold,
              BSCSold: bsc_sold,
              GSTPercent: gst_percent,
              BSC: report_bsc_flag
            };
            direct_rows.push(row)
          }
        } else if (reportType === "employeeSales") {
          const emp_in_bill = new Set();
          bill.ticket.forEach(service => {

            let emp_name_key = get_emp_name(service);
            let key = emp_name_key;
            if(is_all_stores()){
              key += "-" + bill._Shop;
            }
            emp_in_bill.add(key)
            if (!grouped[key]) {
              grouped[key] = {
                Shop: bill._Shop,
                Name: emp_name_key,
                Bills: 0,
                Services: 0,
                Price: 0,
                Discount: 0,
                NetSale: 0,
                RealNetSale: 0,
                PackagesSold: 0,
                BSCSold: 0,
                ABV: 0,
                ASB: 0,
                GSTPercent: gst_percent
              };
            }

            const row = grouped[key];
            row.Services += service.Qty;
            row.Price += service.Qty * service.Price;
            row.Discount += service.DiscountAmount;
            row.NetSale += (service.Qty * service.Price) - service.DiscountAmount;
            row.RealNetSale += get_real_net_sales(real_ratio, service);
            row.PackagesSold += pkg_sold;
            row.BSCSold += bsc_sold;
          });
          emp_in_bill.forEach(empName => {
              grouped[empName].Bills += 1;
          });
        } else if (reportType === "employeeSectionSales") {
          bill.ticket.forEach(service => {
            let key = get_emp_name(service);
            if (!grouped[key]) {
              grouped[key] = {};
              table_columns["employeeSectionSales"].forEach(section_name => {
                grouped[key][section_name] = 0;
              });
              grouped[key]["Name"] = key;
            }
            emp_sec_name = getSection(service.ServiceName);
            grouped[key][emp_sec_name] += get_real_net_sales(real_ratio, service);
          });
          Object.keys(grouped).forEach(emp_name => {
            Object.keys(grouped[emp_name]).forEach(emp_sec_name => {
              if (emp_sec_name == "Name"){ return }
              grouped[emp_name][emp_sec_name] = parseInt(grouped[emp_name][emp_sec_name]);
            });
          });
        } else if (["serviceWiseSales", "sectionWiseSales"].includes(reportType)) {
          bill.ticket.forEach(service => {
            key = reportType == "sectionWiseSales" ? getSection(service.ServiceName) : service.ServiceName;
            if (!grouped[key]) {
              grouped[key] = {
                Name: key,
                Count: 0,
                Price: 0,
                Discount: 0,
                NetSale: 0,
                RealNetSale: 0,
                Services: new Set(),
                Providers: new Set(),
                Section: getSection(key),
                GSTPercent: gst_percent
              };
            }

            const row = grouped[key];
            row.Count += service.Qty;
            row.Services.add(service.ServiceName);
            row.Price += service.Qty * service.Price;
            row.Discount += service.DiscountAmount;
            row.NetSale += (service.Qty * service.Price) - service.DiscountAmount;
            row.RealNetSale += get_real_net_sales(real_ratio, service);
            row.Providers.add(get_emp_name(service));
          });
        } else if (reportType == "GSTDetails") {
          if (bill.mmd && bill._Shop != "HRLR") { return; }
          let key = datePart.slice(0, 7);
          let month = key;
          if (is_all_stores()){
            key += "-" + bill._Shop;
          }

          if (!grouped[key]) {
            grouped[key] = {
              Month: month,
              Shop: bill._Shop,
              StartingBill: 99999999999999,
              LastBill: 0,
              TotalBills: 0,
              Cancelled: 0,
              Price: 0,
              Discount: 0,
              NetSale: 0,
              Tax: 0,
              GSTPercent: gst_percent,
              Gross: 0
            };
          }
          const row = grouped[key];
          const { servicesCount, priceSum, discountSum, netSalesSum, emp_sale, section_sale } = calcTickets(bill.ticket);

          ticket_id = Number(String(bill.TicketID).toLowerCase().replace("mmd", ""))
          if(row.StartingBill > ticket_id){
            row.StartingBill = ticket_id
          }
          if(row.LastBill < ticket_id){
            row.LastBill = ticket_id
          }
          row.TotalBills += 1;
          row.Price += priceSum;
          row.Discount += discountSum;
          row.NetSale += netSalesSum;

        } else {
          let key = datePart;
          if (reportType.startsWith("monthly")) {
            key = datePart.slice(0, 7);
          }
          if (reportType.endsWith("Split")) {
            key += "-" + (bill.mmd ? "SCA" : "NRS");
          }
          dateOrMonth = key;
          if (is_all_stores()){
            key += "-" + bill._Shop;
          }
          if (!grouped[key]) {
            grouped[key] = {
              Date: dateOrMonth,
              Month: dateOrMonth,
              Shop: bill._Shop,
              Bills: 0,
              Services: 0,
              Price: 0,
              Discount: 0,
              NetSale: 0,
              RealNetSale: 0,
              Tax: 0,
              Gross: 0,
              ABV: 0,
              ASB: 0,
              Cash: 0,
              UPI: 0,
              OtherBSC: 0,
              HomeBSC: 0,
              Card: 0,
              SCAPackage: 0,
              NRSPackage: 0,
              PackagesSold: 0,
              BSCSold : 0,
              NewClients: 0,
              EmpSale: {},
              SectionSale: {},
              GSTPercent: gst_percent
            };
          }

          const row = grouped[key];

          const { servicesCount, priceSum, discountSum, netSalesSum, emp_sale, section_sale } = calcTickets(bill.ticket);

          row.Bills += 1;
          row.Services += servicesCount;
          row.Price += priceSum;
          row.Discount += discountSum;
          row.NetSale += netSalesSum;
          row.RealNetSale += real_net_sale;
          row.Cash += cash;
          row.UPI += upi;
          row.OtherBSC += other_bsc;
          row.HomeBSC += home_bsc;
          row.Card += card;
          row.SCAPackage += sca_pkg;
          row.NRSPackage += nrs_pkg;
          row.PackagesSold += pkg_sold;
          row.BSCSold += bsc_sold;
          row.NewClients += all_bills[bill.Phone]["bills"].length == 1? 1:0;
          Object.entries(emp_sale).forEach(([emp_name, emp_net_sale]) => {
            if(!row.EmpSale[emp_name]){
              row.EmpSale[emp_name] = 0;
            }
            row.EmpSale[emp_name] += emp_net_sale;
          });
          Object.entries(section_sale).forEach(([section_name, section_net_sale]) => {
            if(!row.SectionSale[section_name]){
              row.SectionSale[section_name] = 0;
            }
            row.SectionSale[section_name] += section_net_sale;
          });
        }
      });
    });
  }

  let rows = Object.values(grouped);
  if (non_group_reports.includes(reportType)) {
    rows = direct_rows
    if (reportType === "callBacks") {
      rows.sort((a, b) => (a.NetSale < b.NetSale ? 1 : -1));
    } else {
      rows.sort((a, b) => {
        if (a.Date === b.Date) {
          return a.Time > b.Time ? 1 : -1;
        }
        return a.Date > b.Date ? 1 : -1;
      });
    }
  }
  else {
    if (["serviceWiseSales", "sectionWiseSales"].includes(reportType)){
      rows.forEach(row => {
        row.Providers = Array.from(row.Providers).join("/");
        row.Services = Array.from(row.Services).join("/");
      });
    } else {
      rows.forEach(row => {
        row.Tax = Number((row.NetSale * row.GSTPercent).toFixed(2));
        row.Gross = Number(parseFloat(row.NetSale + row.Tax).toFixed(2));
        if(reportType != "GSTDetails") {
          row.ABV = row.Bills > 0 ? parseFloat((row.RealNetSale / row.Bills).toFixed(2)) : 0;
          row.ASB = row.Bills > 0 ? parseFloat((row.Services / row.Bills).toFixed(2)) : 0;
        }
        else {
          row.Cancelled = (row.LastBill - row.StartingBill + 1) - row.TotalBills
          if (row.Cancelled < 0 && row.Shop == "HRLR"){
            row.TotalBills = row.LastBill - row.StartingBill + 1
            row.Cancelled = 0
          }
        }
      });
    }
    if (["employeeSales", "serviceWiseSales", "sectionWiseSales", "employeeSectionSales"].includes(reportType)) {
      rows.sort((a, b) => (a.Name > b.Name ? 1 : -1));
    } else {
      rows.sort((a, b) => (a.Date > b.Date ? 1 : -1));
    }
  }
  return rows;
}

function get_empty_table(table_id){
  return '<table id="' + table_id + '" class="display"><thead><tr></tr></thead><tbody></tbody></table>'
}

function clear_only_today_all_bills_dt_filter() {
  if (only_today_all_bills_dt_filter != null) {
    const idx = $.fn.dataTable.ext.search.indexOf(only_today_all_bills_dt_filter);
    if (idx !== -1) {
      $.fn.dataTable.ext.search.splice(idx, 1);
    }
    only_today_all_bills_dt_filter = null;
  }
}

function update_all_bills_table_visibility() {
  if (only_today && all_bills_report) {
    tableHolder.style.display = tableSearch.value.trim().length > 4 ? "" : "none";
  } else {
    tableHolder.style.display = "";
  }
}

function fill_table_with_data(reportType, in_dialog=false, search_key=null, search_value=null)
{
  dataTable.style.display = 'block';
  chartsDiv.style.display = 'none';
  all_bills_report = reportType.includes("All")
  rows = formatReportData( all_bills_report ? full_data : last_data, reportType);
  current_rows = [...rows];
  dialog_rows = [];
  if(in_dialog) {
    searchTableHolder.innerHTML = get_empty_table("dataTableInDialog");
    rows.forEach(row => {
      if(row[search_key] == search_value){
        dialog_rows.push(row);
      }
    });
  }
  else {
    tableHolder.innerHTML = get_empty_table("dataTable");
  }
  data_keys = [];
  if (is_all_stores()) {
    data_keys.push("Shop");
  }
  table_columns[reportType].forEach(col_name => {
    if (in_dialog && excludeColumnsInSearchTable.includes(col_name)) { return; }
    data_keys.push(col_name);
  });
  if (!non_sum_row_reports.includes(reportType)) {
    sum_row = {};
    data_keys.forEach(dk => { sum_row[dk] = 0 });
    (in_dialog ? dialog_rows : rows).forEach(item => {
      data_keys.forEach(dk => {
        dk_value = item[dk]
        if (typeof dk_value === 'number' && !isNaN(dk_value) && !(['TicketID', 'Phone'].includes(dk))) {
          sum_row[dk] += dk_value;
        }
        else{
          sum_row[dk] = "-";
        }
      });
    });

    sum_row[data_keys[0]] = "Total";
    data_keys.forEach(dk => {
      dk_value = sum_row[dk];
      if (dk == "ABV") {
        dk_value = parseFloat((sum_row["RealNetSale"] / sum_row["Bills"]).toFixed(2));
      }
      if (dk == "ASB") {
        dk_value = parseFloat((sum_row["Services"] / sum_row["Bills"]).toFixed(2));
      }
      sum_row[dk] = dk_value;
    });
    (in_dialog ? dialog_rows : current_rows).push(sum_row);
  }

  dt_id = in_dialog ? "#dataTableInDialog" : '#dataTable';

  // If DataTable already exists, destroy it
  if ($.fn.DataTable.isDataTable(dt_id)) {
      $(dt_id).DataTable().clear().destroy();
  }

  clear_only_today_all_bills_dt_filter();
  if (only_today && all_bills_report && !in_dialog) {
    only_today_all_bills_dt_filter = function(settings) {
      if (settings.sTableId !== "dataTable") {
        return true;
      }
      return tableSearch.value.trim().length > 4;
    };
    $.fn.dataTable.ext.search.push(only_today_all_bills_dt_filter);
  }

  tableSearch.value = "";
  update_all_bills_table_visibility();
  dt_table = $(dt_id).DataTable({
    destroy: true, // reset old table
    data: in_dialog ? dialog_rows : current_rows,    // array of objects
    columns: data_keys.map(key => ({
      data: key,
      title: key,
      className: numericColumns.includes(key) ? 'dt-right' : ''
    })), // strictly use keys
    paging: false,
    ordering: true,
    searching: true,
    dom: 'rt',            // No Search in Table
    order: [],
    columnDefs: [
      {
        targets: "_all",
        render: function (data, type, row, meta) {
          // get column name (the key from data_keys)
          let colName = meta.settings.aoColumns[meta.col].data;

          // Example: numeric formatting
          if (numericColumns.includes(colName)) {
            return Number(data).toFixed(2);
          }

          if(in_dialog){
            return data;
          }

          if(row[data_keys[0]] == "Total"){
            return data;
          }

          // Example: special handling for Action column
          if (colName === "Action") {
            if (reportType === "callBacks") {
              return `<button class="gray-button" onclick="openCallbackDialog('${row.Phone}','${row.Name}')">${data}</button>`;
            } else if (reportType === "callBacksOnHold") {
              return `<button class="gray-button" onclick="deleteCallBackData('${row.Phone}')">${data}</button>`;
            }
          }

          if(table_click_links[reportType]){
            let goto_data = table_click_links[reportType][colName]
            if(goto_data){
              return `<span style="cursor:pointer; color:blue;"
                       onclick="open_selection('${goto_data[0]}','${goto_data[1]}','${data}')">${data}</span>`;
            }
          }

          // default: just return the value
          return data;
        }
      }
    ],
    createdRow: function (row, data, dataIndex) {
      if (data[data_keys[0]] === "Total") {
        $(row).css({
          "background-color": "grey",
          "font-weight": "bold",
          "color": "white"
        });
      }
    },
    rowCallback: function(row, data, displayIndex){
      // If it's the Total row, keep it visually at bottom by adding a special class
      if(data[data_keys[0]] === "Total"){
        $(row).addClass('total-row');
      }
    },
    drawCallback: function(settings){
      // Move the Total row to the bottom after each draw
      const api = this.api();
      const $table = $(api.table().node());
      const $totalRow = $table.find('tr.total-row');
      $totalRow.appendTo($table.find('tbody'));
    }
  });

  $('#searchTableSearch').off('keyup').on('keyup', function() {
    dt_table.search(this.value).draw();
  });
  $('#tableSearch').off('keyup').on('keyup', function() {
    update_all_bills_table_visibility();
    dt_table.search(this.value).draw();
  });
}

function open_selection(reportType, search_key, search_value){
  searchTableSearch.value = "";
  fill_table_with_data(reportType, true, search_key, search_value);
  report_name = reportTypeSelector.querySelector(`option[value="${reportType}"]`).text;
  searchDetailsSpan.innerHTML = `Showing details for ${search_key}:<b>${search_value}</b> from ${report_name}`;
  searchTableModel.style.display = "block";
}

function send_wa_over_link(text, phone_num=null){
  wa_link = "https://api.whatsapp.com/send/?";
  if(phone_num != null){
    wa_link = wa_link + "phone=91" + phone_num + "&";
  }
  wa_link = wa_link + "text=" + text.replace(/ /g, "%20").replace(/\n/g, "%0a");
  window.open(wa_link, '_blank');
}

function send_whatsapp(text, phone_num=null){
  fetch("http://localhost:3000/send", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({"number":"91"+phone_num, "message":text}) // full record with updated field
  })
  .then(response => {
    if(response.status === 200){
      alert(`Sent Whatsapp to ${phone_num} Successfully`);
    }
    else {
      send_wa_over_link(text);
      console.log(`Error while sending Whatsapp update - ${response.status}`);
    }
  })
  .catch(err => {
    send_wa_over_link(text);
    console.log(`Error while sending Whatsapp update - ${err}`);
  });
}

function fetchReport() {
  const fromDate = fromDatePicker.value;
  const toDate = toDatePicker.value;
  if ((new Date(toDatePicker.value)).getFullYear() < 2020 || (new Date(fromDate.value)).getFullYear() < 2020) return;
  const reportType = reportTypeSelector.value || "daywiseNRSOnly";

  if (!fromDate || !toDate) {
      return;
  }

  const startDateNum = parseInt(fromDate.replace(/-/g, ""), 10);
  const endDateNum = parseInt(toDate.replace(/-/g, ""), 10);

  try {
    last_data = [];
    full_data.forEach(date_entry => {
      if((startDateNum <= date_entry["datenum"] && date_entry["datenum"] <= endDateNum) || reportType.includes("All")){
        last_data.push(date_entry);
      }
    });
    if(last_data.length == 0 && !reportType.includes("callBacks")){
      alert(`No Sale data available between ${fromDate} and ${toDate}`);
      return;
    }
    if (reportType.includes("summary")){
      fill_charts(reportType);
      searchDiv.style.display = 'none';
    } else {
      fill_table_with_data(reportType);
      searchDiv.style.display = 'block';
    }

  } catch (error) {
    console.error(`Failed to fetch data:`, error);
    alert(`Could not fetch report. Please try again.`);
  }
  if(is_all_stores()){
    reportsShopSelectorChanged();
  }
}

function fill_charts(reportType){
  dataTable.style.display = 'none';
  chartsDiv.style.display = 'block';
  report_to_use = reportType.endsWith("NRSOnly") ? "daywiseNRSOnly" : "daywiseSales";
  current_day_wise = formatReportData(last_data, report_to_use);
  labels = [];
  daily_chart_expected = [];
  daily_chart_actual = [];
  growth_chart_expected = [];
  growth_chart_actual = [];
  total_clients = [];
  new_clients = [];
  growth_expected = 0;
  growth_actual = 0;
  last_date_pushed = null;
  emp_sale_dict = {};
  all_emp_names.forEach(emp_name => {emp_sale_dict[emp_name] = []});
  section_sale_dict = {};
  all_section_names.forEach(section_name => {section_sale_dict[section_name] = []});
  current_day_wise.forEach(day_sale => {
    labels.push(formatToMonthDay(day_sale.Date));
    last_date_pushed = day_sale.Date;
    exp_value = parseInt(db_config[getDayOfWeek(day_sale.Date)], 10);
    if(reportType.endsWith("NRSOnly")){
      exp_value = exp_value / 2;
    }
    daily_chart_expected.push(exp_value);
    daily_chart_actual.push(day_sale.RealNetSale);
    growth_expected += exp_value;
    growth_actual += day_sale.RealNetSale;
    growth_chart_expected.push(growth_expected);
    growth_chart_actual.push(growth_actual);
    total_clients.push(day_sale.Bills);
    new_clients.push(day_sale.NewClients);
    all_emp_names.forEach(emp_name => { emp_sale_dict[emp_name].push(day_sale.EmpSale[emp_name] || 0); });
    all_section_names.forEach(sec_name => { section_sale_dict[sec_name].push(day_sale.SectionSale[sec_name] || 0); });
  });

  total_called_dict = {}
  rejected_count_dict = {}
  labels.forEach(label => {
    total_called_dict[label] = 0;
    rejected_count_dict[label] = 0;
  });

  getRemainingDates(last_date_pushed).forEach(remaining_day => {
    labels.push(formatToMonthDay(remaining_day));
    exp_value = parseInt(db_config[getDayOfWeek(remaining_day)], 10);
    if(reportType.endsWith("NRSOnly")){
      exp_value = exp_value / 2;
    }
    daily_chart_expected.push(exp_value);
    growth_expected += exp_value
    growth_chart_expected.push(growth_expected);
  });

//  label1="Expected", label2="Actual"

  datasets = [{"label": "Expected", "data": daily_chart_expected}, {"label": "Actual", "data": daily_chart_actual}];
  createReportChart('dailyChart', labels, "Day wise Target", datasets);

  datasets = [{"label": "Expected", "data": growth_chart_expected}, {"label": "Actual", "data": growth_chart_actual}];
  createReportChart('growthChart', labels, "Total Target", datasets);

  datasets = [{"label": "Total", "data": total_clients}, {"label": "New", "data": new_clients}];
  createReportChart('clientsChart', labels, "Clients Trend", datasets);

  Object.entries(call_backs["config_value"]).forEach(function([phone_num, call_back_data]) {
    called_date = formatToMonthDay(call_back_data.UpdatedDate);
    total_called_dict[called_date] += 1;
    if(never_call_again_list.includes(call_back_data.Status)){
      rejected_count_dict[called_date] += 1;
    }
  });

  datasets = [{"label": "Total Called", "data": Object.values(total_called_dict)},
              {"label": "Rejected to Visit", "data": Object.values(rejected_count_dict)}];
  createReportChart('callBackChart', labels, "Callback Trend", datasets);

  datasets = [];
  Object.entries(emp_sale_dict).forEach(([emp_name, emp_sales_trend]) => {
    emp_sum = emp_sales_trend.reduce((a, v) => a + v, 0);
    if (emp_sum > 0) {
      datasets.push({"label": emp_name, "data": emp_sales_trend, "sum": emp_sum});
    }
  });
  datasets = datasets.sort((a, b) => b.sum - a.sum);
  top_datasets = datasets.slice(0, 3);
  low_datasets = datasets.slice(-3)
  createReportChart('empSaleChartTop', labels, "Employee Sale Trend (Top Performers)", top_datasets);
  createReportChart('empSaleChartLow', labels, "Employee Sale Trend (Low Performers)", low_datasets);

  datasets = [];
  Object.entries(section_sale_dict).forEach(([section_name, section_sales_trend]) => {
    section_sum = section_sales_trend.reduce((a, v) => a + v, 0);
    if (section_sum > 0) {
      datasets.push({"label": section_name, "data": section_sales_trend, "sum": section_sum});
    }
  });
  datasets = datasets.sort((a, b) => b.sum - a.sum);
  top_datasets = datasets.slice(0, 3);
  low_datasets = datasets.slice(-3)
  createReportChart('sectionSaleChartTop', labels, "Sections Sale Trend (Top Performers)", top_datasets);
  createReportChart('sectionSaleChartLow', labels, "Sections Sale Trend (Low Performers)", low_datasets);
}

function getDayOfWeek(dateString) {
  const date = new Date(dateString);
  let day = date.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6

  // shift so Monday = 1, ..., Sunday = 7
  return "day_" + (day === 0 ? 7 : day);
}

function formatToMonthDay(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);

  // Local date, no UTC shift
  const date = new Date(year, month - 1, day);

  const options = { month: "short" }; // "Jan", "Feb", ...
  const monthName = date.toLocaleString("en-US", options);

  return `${monthName}-${String(day).padStart(2, "0")}`;
}

function getRemainingDates(dateStr) {
  // Parse manually to avoid UTC shift
  const [year, month, day] = dateStr.split("-").map(Number);

  const givenDate = new Date(year, month - 1, day); // local date
  const lastDay = new Date(year, month, 0).getDate(); // last day of this month

  const remainingDates = [];

  // Start from the NEXT day
  for (let d = day + 1; d <= lastDay; d++) {
    const current = new Date(year, month - 1, d);
    remainingDates.push(
      `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, "0")}-${String(current.getDate()).padStart(2, "0")}`
    );
  }

  return remainingDates;
}

function createReportChart(canvasId, labels, title, data_points) {
  const existingChart = Chart.getChart(canvasId); // use canvas ID here

  if (existingChart) {
    existingChart.destroy(); // destroy old chart
  }

  const ctx = document.getElementById(canvasId).getContext("2d");

  colors_in_reverse_order = ["navy", "brown", "indigo", "magenta", "teal", "purple", "red", "orange", "green", "blue"];
  datasets = []
  fill = data_points.length <= 2;
  data_points.forEach(data_point => {
    dataset = {...data_point};
    dataset["borderColor"] = colors_in_reverse_order.pop();
    dataset["backgroundColor"] = "rgba(0,0,255,0.1)";
    dataset["fill"] = fill;
    datasets.push(dataset);
  });

  return new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: datasets,
    },
    options: {
      responsive: false,
      plugins: {
        legend: { position: "top", display: datasets.length <= 4 },
        title: { display: true, text: title },
      },
    }
  });
}

function daysInThisMonth(now) {
  return new Date(now.getFullYear(), now.getMonth()+1, 0).getDate();
}

function get_current_time() {
  now = new Date();
  hours = now.getHours();
  minutes = now.getMinutes().toString().padStart(2, "0");
  ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;  // convert 0 → 12
  return `${hours}:${minutes} ${ampm}`;   // Example: "9:05 PM"
}

function get_today_and_mtd(nrs_only){
  reportTypeSelector.value = nrs_only ? "daywiseNRSOnly": "daywiseSales";
  now = get_ist_date();
  set_from_date_to_month_beginning(now);
  fetchReport();
  mtd = current_rows.pop();
  today = current_rows.pop();
  success = true;

  if (today.Date != toDatePicker.value){
    alert("No Sale today, Last sale day is:" + today.Date);
    success = false;
  }
  return [now, today, mtd, success];
}

function send_update(nrs_only=false, is_update=true, client_count=0, appointments=0){
  const [now, today, mtd, success] = get_today_and_mtd(nrs_only);
  if(!success){
    return;
  }
  summary =  "Date: *" + today.Date + "*\n";
  summary += "Salon: *" + shopConfig[shopSelect.value].name + "*\n\n";
  summary += "Sales: " + today.RealNetSale.toFixed(2) + "\n";
  summary += "Bills: " + today.Bills + "\n";
  summary += "ABV: " + today.ABV.toFixed(2) + "\n";
  date_num = parseInt(today.Date.split("-")[2], 10)

  if(nrs_only) {
    summary += "\nMTD:\n  Sales: " + mtd.NetSale + "\n";
    summary += "  Bills: " + mtd.Bills + "\n";
    summary += "  ABV: " + mtd.ABV.toFixed(2) + "\n\n";
    projection = parseInt(mtd.NetSale / date_num * daysInThisMonth(now));
    summary += "Projection: " + projection + "\n";
  }
  else {
    summary += "Services: " + today.Services + "\n";
    summary += "New Clients: " + today.NewClients + "\n\n";

    today_call_backs = 0;
    today_visit_rejected = 0;
    Object.entries(call_backs["config_value"]).forEach(function([phone_num, call_back_data]) {
      if (call_back_data.UpdatedDate == today.Date){
        today_call_backs += 1;
        if(never_call_again_list.includes(call_back_data.Status)){
          today_visit_rejected += 1;
        }
      }
    });
    summary += "Callbacks: " + today_call_backs + "\n";
    summary += "Rejected Clients: " + today_visit_rejected + "\n\n";
    if (! is_update) {
      dayCloseDateNum = parseInt(today.Date.replace(/-/g, ""), 10);
      cash_data = {
        "OpeningBalance": parseInt(yesterdayCash.value, 10),
        "Cash": parseInt(todayCash.value, 10),
        "CashGiven": parseInt(cashGiven.value || "0", 10),
        "CashGivenTo": cashGivenTo.value,
        "ChangeMissed": parseInt(changeMissed.value || "0", 10),
        "CashInBox": parseInt(cashInBox.value, 10)
      };
      summary += "Cash Details: \n";
      summary += "  Yesterday Cash: " + cash_data["OpeningBalance"] + "\n";
      summary += "  Today Cash: " + cash_data["Cash"] + "\n";
      if(cash_data["CashGiven"] != 0){
        summary += "  Cash Given: " + cash_data["CashGiven"] + "\n";
        summary += "  Cash Given To: " + cash_data["CashGivenTo"] + "\n";
      }
      if(cash_data["ChangeMissed"] != 0){
        summary += "  Change Missed: " + cash_data["ChangeMissed"] + "\n";
      }
      summary += "  Cash in Box: " + cash_data["CashInBox"] + "\n\n";

      summary += "Package Details: \n";
      if(is_ylg()){
        summary += "  BSC Sales: " + today.BSCSold + "\n";
        summary += "  Home BSC Redemption: " + today.HomeBSC + "\n";
        summary += "  Other BSC Redemption: " + today.OtherBSC + "\n";
        summary += "  SCA Package Sales: " + today.PackagesSold + "\n";
        summary += "  SCA Package Redemption: " + today.SCAPackage + "\n";
      }
      else{
        summary += "  SCA Package Sales: " + today.PackagesSold + "\n";
        summary += "  SCA Package Redemption: " + today.SCAPackage + "\n";
        summary += "  NRS Package Redemption: " + today.NRSPackage + "\n";
      }
      summary += "\nClosing now, Good Night!!!\n";

      today_day_sales = full_data.filter(item => item.datenum == dayCloseDateNum)[0];
      today_day_sales["cashdata"] = cash_data;
      updateDataInDB("daysales", today_day_sales);
    }else {
      summary += "Clients In Salon: " + client_count + "\n";
      summary += "Appointments:" + appointments + "\n";
    }
    update_str = is_update ? "Update" : "Closing";
    summary += update_str + " Time: " + get_current_time()+ "\n";
  }
  shopConfig[shopSelect.value].whatsapp_number.forEach(phone_num => { send_whatsapp(summary, phone_num); });
  //  send_whatsapp(summary);
}

function openUpdateDialog() {
  updateModel.style.display = "block";
}

function submitUpdate() {
  closeDialog();
  send_update(false, true, noOfClients.value, appointments.value)
}

function openCallbackDialog(phone, name) {
  callBackPhone.value = phone;
  callBackName.value = name;
  callBackDueDate.value = get_ist_date().toISOString().split('T')[0];
  callBackStatus.value = "Appointment Booked";
  callBackNotes.value = "";
  CallBackModel.style.display = "block";
}

function updateDataInDB(table_name, db_obj) {
  fetch(`${db_url}${table_name}/${db_obj._id}`, {
    method: "PUT",
    headers: db_headers["headers"],
    body: JSON.stringify(db_obj) // full record with updated field
  })
  .then(response => response.json())
  .then(updated => {
    console.log("Updated Obj:", updated);
  })
  .catch(err => {
    console.error("Error:", err);
  });
}

function insertDataInDB(table_name, db_obj) {
  fetch(db_url + table_name, {
    method: "POST",
    headers: db_headers["headers"],
    body: JSON.stringify(db_obj)
  })
  .then(response => response.json())
  .then(inserted => {
    console.log("Inserted Obj:", inserted);
  })
  .catch(err => {
    console.error("Error:", err);
  });
}

function insertNewDateBills(date_entry_obj) {
  return insertDataInDB("daysales", date_entry_obj);
}

function calculate_cash_in_box(){
  value = 0;
  value += parseInt(yesterdayCash.value, 10);
  value += parseInt(todayCash.value, 10);
  value -= parseInt(cashGiven.value || "0", 10);
  value -= parseInt(changeMissed.value || "0", 10);
  cashInBox.value = value;
}

function openDayCloseDialog() {
  const [now, today, mtd, success] = get_today_and_mtd(false);
  if(!success){
    return;
  }
  try{
    yesterdayCash.value = cash_rows[get_yesterday_date_num(today.Date)].CashInBox;
  }
  catch{
    yesterdayCash.value = 0;
  }
  todayCash.value = parseInt(today.Cash, 10);
  cashGiven.value = 0;
  cashGivenTo.value = "";
  changeMissed.value = 0;
  calculate_cash_in_box();
  DayCloseModel.style.display = "block";
}


function openPackageDialog() {
  pkgs_bills_to_add = [];
  full_data.forEach(daySale => {
    daySale.bills.forEach(bill => {
      bill.ticket.forEach(service => {
          if(service.ServiceName.toLowerCase().indexOf("sca package") >= 0) {
              bill_id = bill.TicketID;
              found = false;
              packages_data.forEach(package => {
                if(package.bill_id == bill_id){
                  found = true;
                }
              });
              if(!found){
                pkgs_bills_to_add.push({"bill_id": bill_id, "phone": bill.Phone, "netsale": service.Total});
              }
          }
      })
    })
  })
  if(pkgs_bills_to_add.length == 0){
    alert("No bills available for adding package details, \nPlease refresh if a bill added recently with package sale");
    return;
  }
  pkg_bill_id.innerHTML = "";
  pkgs_bills_to_add.forEach(bill => {
    let opt = document.createElement("option");
    opt.value = bill.bill_id;
    opt.textContent = bill.bill_id;
    pkg_bill_id.appendChild(opt);
  });
  packageBillChanged();

  addPackageModal.style.display = "block";
}

function add_Package(){
  insertPackageDataInDB(pkg_bill_id.value, pkg_phone.value, parseInt(pkg_netsale.value), parseInt(pkg_amount.value));
  closeDialog();
  reportTypeSelector.value = "packagesBalances";
  fetchReport();
}

function insertPackageDataInDB(bill_id, phone, netsale, amount) {
  pkg_data = {
    "bill_id": bill_id,
    "phone": phone,
    "netsale": netsale,
    "amount": amount
  };
  packages_data.push(pkg_data);
  process_packages_data();
  return insertDataInDB("scapackages", pkg_data);
}

function packageBillChanged(){
  selected_bill_id = pkg_bill_id.value;
  pkgs_bills_to_add.forEach(bill => {
    if(bill.bill_id == selected_bill_id){
      pkg_phone.value = bill.phone;
      pkg_netsale.value = bill.netsale;
      pkg_phone.disabled = true;
      pkg_netsale.disabled = true;
    }
  });
}

function submitDayClose() {
  if(cashInBoxConfirm.value != cashInBox.value) {
    alert("Please confirm cash in box matched with expected - " + cashInBox.value);
    cashInBoxConfirm.value = "";
    return;
  }
  closeDialog();
  send_update(false, false);
}

function updateCallBackInDB() {
  updateDataInDB("config", call_backs);
}

function add_employee(emp_name, push_to_db = true) {
  empNames.push(emp_name || employeeName.value);
  if(push_to_db) updateDataInDB("config", employees_config);
  closeDialog();
}

function add_service(service_name=null, service_price=null, push_to_db= true) {
  servicesDict[service_name || serviceName.value] = (service_price || servicePrice.value)/1.05;
  if(push_to_db) updateDataInDB("config", services_config);
  populateSearchLists();
  closeDialog();
}

function delete_bills(bill_ids){
  updated_dates = {};
  last_data.forEach(day_sale => {
    for (let i = day_sale.bills.length - 1; i >= 0; i--) {
      const ticketId = get_ticket_id(day_sale.bills[i].TicketID);
      const idx = bill_ids.indexOf(ticketId);

      if (idx !== -1) {
        // remove bill from bills
        day_sale.bills.splice(i, 1);

        // remove TicketID from bill_ids so it’s only removed once
        bill_ids.splice(idx, 1);
        updated_dates[day_sale.datenum] = day_sale;
      }
    }
  });
  Object.values(updated_dates).forEach(day_sale => {updateDataInDB("daysales", day_sale)});
  populate_all_bills();
  populateSearchLists();
}

function delete_service(service_name) {
  delete servicesDict[service_name];
  updateDataInDB("config", services_config);
  populateSearchLists();
}

function delete_employee(emp_name) {
  let index = empNames.indexOf(emp_name);
  if (index !== -1) empNames.splice(index, 1);
  updateDataInDB("config", employees_config);
}

function resetBill() {
  // Clear service rows
  const tbody = document.querySelector("#servicesTable tbody");
  tbody.innerHTML = "";

  // Reset payment inputs
  document.querySelectorAll("#newBillModal input").forEach(inp => {
    inp.value = "";
  });

  // Reset summary & totals
  recalcAll();

  // Optional: disable submit button until a new valid bill is created
  document.getElementById("submitBillBtn").disabled = true;
}

function submitBill(){
  if(validateBill()) {
    bill_to_add = generateBillObject();
    if(bill_to_add.payment[0].ModeofPayment == "SCAPackage"){
      insertPackageDataInDB(bill_to_add.TicketID, bill_to_add.Phone, 0, 0 - parseInt(bill_to_add.payment[0].Tender));
    }
    bill_date_num = parseInt(get_ist_date().toISOString().split('T')[0].replace(/-/g, ""), 10)
    updated = false;
    full_data.forEach(day_entry => {
      if(day_entry.datenum == bill_date_num && !updated){
        day_entry.bills.push(bill_to_add);
        updateDataInDB("daysales", day_entry);
        updated = true;
        return;
      }
    });
    if (!updated) {
      insertNewDateBills({"datenum": bill_date_num, "bills": [bill_to_add]});
    }
    next_bill_number += 1;
    resetBill();
    closeDialog();
    populate_all_bills();
    populateSearchLists();
    printBill(bill_to_add);
  }
}


function submitCallbackUpdate() {
  update_entry = {
    "Status": callBackStatus.value,
    "Notes": callBackNotes.value,
    "DueDate": callBackDueDate.value,
    "Name": callBackName.value,
    "UpdatedDate": get_ist_date().toISOString().split('T')[0]
  }
  call_backs["config_value"][callBackPhone.value] = update_entry
  updateCallBackInDB();
  closeDialog();
  fetchReport();
}

function deleteCallBackData(phone_num){
  delete call_backs["config_value"][phone_num];
  updateCallBackInDB();
  fetchReport();
}

function toggleMenu() {
  dropdownMenu.classList.toggle("show");
}

function resizeCanvas() {
  const screenWidth = window.innerWidth;
  const canvasWidth = screenWidth * 0.3; // 30% of screen width
  const canvasHeight = canvasWidth / 2;  // half of canvas width

  document.querySelectorAll("canvas").forEach(canvas => {
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
  });
}

function export_as_csv() {
  new $.fn.dataTable.Buttons(dt_table, {
    buttons: [
      {
        extend: 'csvHtml5',
        text: 'Export CSV',
        filename: 'report',
        exportOptions: {
          columns: ':visible',
          format: {
            body: function(data, row, column, node) {
              return typeof data === 'string' ? data.replace(/<[^>]*>/g, '') : data;
            }
          }
        }
      }
    ]
  });

  // trigger the CSV export
  dt_table.button(0).trigger();
}

function closeDialog() {
  document.querySelectorAll(".myModal").forEach(modal => {modal.style.display = "none"});
  fetchReport();
}

function openNewBillModal() {
  newBillModal.style.display = "block";
}

function openNewServiceModal() {
  serviceName.value = "";
  servicePrice.value = "";
  addServiceModal.style.display = "block";
}

function openNewEmployeeModal() {
  employeeName.value = "";
  addEmpModal.style.display = "block";
}

function addServiceRow() {
  const tbody = document.querySelector("#servicesTable tbody");
  const tr = document.createElement("tr");

  // Service input with datalist (searchable)
  let serviceInput = `
    <input type="text" class="serviceInput" list="servicesList" placeholder="Search service..." />
  `;

  // Employee dropdown
  let empSelect = `<select onchange="empChanged(this)" class="empNameInput">
    <option value="">--Emp--</option>`;
  empNames.forEach(emp => empSelect += `<option value="${emp}">${emp}</option>`);
  empSelect += `</select>`;

  tr.innerHTML = `
    <td>${serviceInput}</td>
    <td>${empSelect}</td>
    <td><input type="number" class="qtyInput" value="1" min="1" onchange="recalcRow(this)" style="width:60px"></td>
    <td class="price" style="width:80px; text-align:right">0</td>
    <td><input type="number" class="discountInput" value="0" min="0" onchange="recalcRow(this)" style="width:80px"></td>
    <td class="total" style="width:100px; text-align:right">0</td>
    <td><button onclick="this.closest('tr').remove(); recalcAll();" class="gray-button">❌</button></td>
  `;
  tbody.appendChild(tr);
}

// When employee dropdown changes
function empChanged(selectEl) {
  const row = selectEl.closest("tr");
  const newEmp = selectEl.value;

  if (!newEmp) return;

  let nextRow = row.nextElementSibling;
  while (nextRow) {
    const empDropdown = nextRow.querySelector(".empNameInput");
    if (!empDropdown.value) {
      empDropdown.value = newEmp;
    }
    nextRow = nextRow.nextElementSibling;
  }
}


function recalcRow(el) {
  const row = el.closest("tr");
  const qty = parseFloat(row.querySelector(".qtyInput").value) || 0;
  const price = parseFloat(row.querySelector(".price").textContent) || 0;
  const discount = parseFloat(row.querySelector(".discountInput").value) || 0;
  const total = (qty * price) - discount;

  row.querySelector(".total").textContent = total.toFixed(2);
  recalcAll();
}

function recalcAll() {
  const rows = document.querySelectorAll("#servicesTable tbody tr");
  let netBefore = 0, discountSum = 0, netAfter = 0;

  rows.forEach(row => {
    const qty = parseFloat(row.querySelector(".qtyInput").value) || 0;
    const price = parseFloat(row.querySelector(".price").textContent) || 0;

    netBefore += qty * price;
  });

  total_dic_amount = parseFloat(billDiscountAmount.value) || 0;
  if(total_dic_amount > 0) {
    total_disc_percent = (total_dic_amount/netBefore) * 100;
    billDiscountPercent.value = total_disc_percent.toFixed(2);
  }
  total_disc_percent = parseFloat(billDiscountPercent.value) || 0;

  if(total_disc_percent > 0) {
    rows.forEach(row => {
      const price = parseFloat(row.querySelector(".price").textContent) || 0;
      const qty = parseFloat(row.querySelector(".qtyInput").value) || 0;
      row.querySelector(".discountInput").value = ((qty * price * total_disc_percent) / 100).toFixed(2);
    });
  }

  rows.forEach(row => {
    const qty = parseFloat(row.querySelector(".qtyInput").value) || 0;
    const price = parseFloat(row.querySelector(".price").textContent) || 0;
    const discount = parseFloat(row.querySelector(".discountInput").value) || 0;

    total = (qty * price) - discount;
    discountSum += discount
    netAfter += total;
    row.querySelector(".total").textContent = total.toFixed(2);

  });

  const cgst = netAfter * 0.025;
  const sgst = netAfter * 0.025;
  const grandTotal = netAfter + cgst + sgst;

  document.getElementById("netBefore").textContent = netBefore.toFixed(2);
  document.getElementById("discountTotal").textContent = discountSum.toFixed(2);
  document.getElementById("netAfter").textContent = netAfter.toFixed(2);
  document.getElementById("cgst").textContent = cgst.toFixed(2);
  document.getElementById("sgst").textContent = sgst.toFixed(2);
  document.getElementById("grandTotal").textContent = grandTotal.toFixed(2);

  checkPayments(); // re-check payment match
}

function checkPayments() {
  let total = 0;
  document.querySelectorAll("#paymentSection input").forEach(inp => {
    total += parseFloat(inp.value) || 0;
  });

  document.getElementById("paymentTotal").textContent = total.toFixed(2);

  // Compare with grandTotal
  const grandTotal = parseFloat(document.getElementById("grandTotal").textContent) || 0;

  submitBillBtn.disabled = Math.abs(total - grandTotal) > 1.00;
}

function populateSearchLists() {
  // Populate datalist with "Phone - Name"
  const phoneList = document.getElementById("phoneList");
  phoneList.innerHTML = "";

  Object.keys(all_bills).forEach(phone => {
    const name = all_bills[phone].bills[0].Name;
    const option = document.createElement("option");
    option.value = `${phone} - ${name}`;
    phoneList.appendChild(option);
  });

  // Fill datalist only once
  const servicesList = document.getElementById("servicesList");
  servicesList.innerHTML = "";
  for (let sid in servicesDict) {
    const opt = document.createElement("option");
    opt.value = `${sid} - ${servicesDict[sid] * 1.05}`;
    servicesList.appendChild(opt);
  }
}

// Handle when user selects/inputs
function handlePhoneInput(input) {
  const val = input.value.trim();
  const nameInput = document.getElementById("nameInput");

  // Case 1: matches "{phone} - {name}"
  let phone = null;
  if (val.includes(" - ")) {
    phone = val.split(" - ")[0];
  }
  // Case 2: exact phone entered
  else if (all_bills[val]) {
    phone = val;
  }

  if (phone && all_bills[phone]) {
    nameInput.value = all_bills[phone].bills[0].Name;
    input.value = phone; // reset input to pure phone
  } else {
    // If not found, allow entering freely
    nameInput.value = "";
  }
  if(packages_balance[phone]){
    packageBalanceValue.value = packages_balance[phone];
    packageBalanceDiv.style.display = "block";
  }
  else{
    packageBalanceDiv.style.display = "none";
  }
}

function validateBill() {
  const errors = [];

  // --- Phone & Name ---
  const phone = document.getElementById("phoneInput").value.trim();
  const name = document.getElementById("nameInput").value.trim();

  if (!/^(0|\d{10})$/.test(phone)) {
    errors.push("Phone number must be either 0 or a valid 10-digit number");
  }

  if (phone !== "0" && name === "") {
    errors.push("Name is required if phone is not 0");
  }

  // --- Services Table ---
  const rows = document.querySelectorAll("#servicesTable tbody tr");
  rows.forEach(row => {
    // service name from first cell (might be select or text)
    let serviceName = row.querySelector("td").textContent;

    // empname (second <select>)
    const emp = row.querySelector(".empNameInput").value;
    if (!emp) {
      errors.push(`${serviceName}: Employee name is required`);
    }

    // qty
    const qty = parseInt(row.querySelector(".qtyInput").value, 10) || 0;
    if (qty < 1) {
      errors.push(`${serviceName}: Quantity must be at least 1`);
    }

    // discount
    const discountInput = row.querySelector(".discountInput");
    let discount = discountInput.value.trim();
    if (discount == "") discount = "0";
    if (isNaN(discount) || Number(discount) < 0) {
      errors.push(`${serviceName}: Discount must be 0 or a positive number`);
    }
  });

  // --- Result ---
  if (errors.length > 0) {
    alert("Validation failed:\n" + errors.join("\n"));
    return false;
  }
  return true;
}

function generateBillObject() {
  const phone = document.getElementById("phoneInput").value.trim();
  const name = document.getElementById("nameInput").value.trim();

  // Auto fields
  const TimeMark = get_ist_date().toISOString().slice(0,19).replace("T"," ");
  const TicketID = "MMD" + next_bill_number;

  // Collect services (ticket array)
  const ticket = [];
  document.querySelectorAll("#servicesTable tbody tr").forEach(row => {
    const serviceId = row.querySelector("td").textContent;
    if (!serviceId) return; // skip empty rows
    console.log(serviceId);
    const svc = servicesDict[serviceId];
    const empname = row.querySelector(".empNameInput").value;
    const qty = parseFloat(row.querySelector(".qtyInput").value) || 0;
    const price = parseFloat(row.querySelector(".price").textContent) || 0;
    const discount = parseFloat(row.querySelector(".discountInput").value) || 0;
    const total = parseFloat(row.querySelector(".total").textContent) || 0;

    ticket.push({
      DiscountAmount: discount,
      Price: price,
      Qty: qty,
      ServiceID: serviceId,
      ServiceName: serviceId,
      Sex: "1", // static for now
      Total: total,
      empname: empname
    });
  });

  // Collect payments
  const payment = [];
  ["Cash", "Card", "EWallet", "HomeBSC", "OtherBSC", "SCAPackage"].forEach(mode => {
    const val = parseFloat(document.getElementById("pay" + mode).value) || 0;
    if (val > 0) {
      payment.push({
        ChangeAmt: 0,
        ModeofPayment: mode,
        Tender: val
      });
    }
  });

  // Build bill object
  const bill = {
    payment,
    ticket,
    mmd: true,
    Name: name,
    Phone: phone,
    TicketID,
    TimeMark,
    Comments: null
  };

  console.log("Generated Bill:", bill);
  return bill;
}

function printBill(bill, gst_split=0.025) {
  // --- recompute totals ---
  let netBefore = bill.ticket.reduce((s, t) => s + (t.Price * t.Qty), 0);
  let discountTotal = bill.ticket.reduce((s, t) => s + (t.DiscountAmount || 0), 0);
  let netAfter = netBefore - discountTotal;
  let cgst = (netAfter * gst_split).toFixed(2);
  let sgst = (netAfter * gst_split).toFixed(2);
  let gstAmt = (parseFloat(cgst) + parseFloat(sgst)).toFixed(2);
  let grandTotal = (netAfter + parseFloat(gstAmt)).toFixed(2);

  let serviceRows = bill.ticket.map(svc => `
    <tr>
      <td class="left">${svc.ServiceName}</td>
      <td class="center">${svc.Qty}</td>
      <td class="right">${svc.Price.toFixed(2)}</td>
      <td class="right">${(svc.Price * svc.Qty).toFixed(2)}</td>
    </tr>`).join("");

  let paymentText = bill.payment.map(p => `${p.ModeofPayment}=${p.Tender}`).join(", ");

  const billHTML = `
  <html>
  <head>
    <style>
      body { font-family: monospace; font-size: 14px; }
      table { width: 100%; border-collapse: collapse; margin-top: 5px; }
      td, th { padding: 2px 4px; }
      th { border-bottom: 1px solid #000; }
      .right { text-align: right; }
      .center { text-align: center; }
      .left { text-align: left; }
      .summary td { padding: 2px 4px; }
      .clientInfo td { width: 150px }
      .clientInfo { width: 300px }
    </style>
  </head>
  <body>
    <image style="display:block; margin:0 auto;" src="https://sreechaitnaa.github.io/naturals/MMDReporting/ylg.png">
    <hr>
    <p style="text-align:center; margin-top:10px;">
      #78/1, 1st Floor, Inspira Landmark, <br />
      Haralur Main Road, Birla Circle,  <br />
      Kudlu, Bengaluru, Karnataka 560068, <br />
      Mobile - 63645 64645 <br />
      Email - AA.Haralur@gmail.com <br />
      GST: 29ACEFA8042J1Z7
    </p>
    <hr>
    <table style="clientInfo">
      <tr><td>
      Customer Name </td><td>: ${bill.Name}</td></tr><tr><td>
      Client Phone  </td><td>: ${bill.Phone}</td></tr><tr><td>
      Bill Date     </td><td>: ${bill.TimeMark}</td></tr><tr><td>
      Invoice No.   </td><td>: ${bill.TicketID.replace("MMD", "")}</td></tr>
    </table>

    <table>
      <thead>
        <tr><th>Service</th><th class="center">QTY</th><th class="right">RATE</th><th class="right">AMOUNT</th></tr>
      </thead>
      <tbody>
        ${serviceRows}
      </tbody>
    </table>
    <hr>

    <table class="summary">
      <tr><td>BASIC SALES</td><td class="right">${netBefore.toFixed(2)}</td></tr>
      <tr><td>DISCOUNT</td><td class="right">${discountTotal.toFixed(2)}</td></tr>
      <tr><td>NET AMOUNT</td><td class="right">${netAfter.toFixed(2)}</td></tr>
      <tr><td>GST AMOUNT</td><td class="right">${gstAmt}</td></tr>
      <tr><td><b>BILL AMOUNT</b></td><td class="right"><b>${grandTotal}</b></td></tr>
    </table>

    <h4>GST Tax Summary</h4>
    <table>
      <thead>
        <tr><th>GST</th><th>CGST</th><th>SGST</th><th>PCGST</th><th>PSGST</th></tr>
      </thead>
      <tbody>
        <tr>
          <td class="center">${gst_split * 200}%</td>
          <td class="center">${cgst}</td>
          <td class="center">${sgst}</td>
          <td class="center">0</td>
          <td class="center">0</td>
        </tr>
      </tbody>
    </table>
    <hr>

    <p>PAID THROUGH ${paymentText}</p>
    <hr>

    <p style="text-align:center; margin-top:10px;">
      THANK YOU. HAVE A NICE DAY.<br>
      THIS IS COMPUTERIZED INVOICE. HENCE NO SIGNATURE REQUIRED.<br><br>
      ===== PLEASE VISIT AGAIN =====.
    </p>

    <script>setTimeout(window.print, 2000)<\/script>
  </body>
  </html>
  `;

  let billWindow = window.open('', '', 'width=600');
  billWindow.document.write(billHTML);
  billWindow.document.close();
}

function get_service_name_from_selected_service(service_string){
  const idx = service_string.lastIndexOf("-");
  if (idx === -1) return service_string.trim(); // no dash found
  return service_string.slice(0, idx).trim();
}

document.addEventListener("input", function(e) {
  if (e.target.classList.contains("serviceInput")) {
    const val = e.target.value;
    const match = Object.keys(servicesDict).find(svc => get_service_name_from_selected_service(val) == svc );
    if (match) {
      const row = e.target.closest("tr");
      row.querySelector("td").textContent = match;
      // Fill Price & Recalculate
      row.querySelector(".price").textContent = servicesDict[match];
      recalcRow(row.querySelector(".qtyInput"));

      const prevRow = row.previousElementSibling;
      if (prevRow) {
        const prevEmp = prevRow.querySelector(".empNameInput").value;
        if (prevEmp) {
          row.querySelector(".empNameInput").value = prevEmp;
        }
      }
    }
  }
});


window.onclick = function(event) {
  if (!event.target.matches('.menu-button')) {
    document.querySelectorAll(".menu-content").forEach(menu => {
      menu.classList.remove("show");
    });
  }
}

window.addEventListener("resize", resizeCanvas);


