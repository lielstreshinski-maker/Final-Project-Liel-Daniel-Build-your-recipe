
// קבועים גלובליים – הגדרות נתיב/סיומת/מגבלת תוספות
const IMG_DIR = "cakeImages/";
const IMG_EXT = ".jpg";
const TOPPING_MAX = 3;

// פונקציות מיפוי ערכים לטקסטים בעברית
// (מציגות שמות יפים למשתמש לפי value של הקלטים)

function labelBase(val) {
    if (val === "classic") return "בצק פריך – קלאסי";
    if (val === "cocoa")   return "בצק פריך – קקאו";
    return "";
}
function labelCream(val) {
    if (val === "strawberry") return "קרם תות";
    if (val === "vanilla")    return "קרם וניל";
    if (val === "coconut")    return "קרם קוקוס";
    if (val === "apple")      return "קרם תפוחים";
    if (val === "chocolate")  return "קרם שוקולד";
    return "";
}
function labelTopping(val) {
    if (val === "berries")  return "פירות יער";
    if (val === "tropical") return "פירות טרופיים";
    if (val === "crumble")  return "קרמבל";
    return "";
}


// עזר: מחזיר מערך של כל האלמנטים המסומנים לפי name
// משתמש בלולאה פשוטה כמו במצגות

function getChecked(name) {
    const nodes = document.getElementsByName(name);
    const chosen = [];
    for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].checked) {
            chosen[chosen.length] = nodes[i];
        }
    }
    return chosen;
}


// תצוגת פריוויו לריבוי תמונות (קרמים/תוספות)
// בונה innerHTML של כמה <img> לפי data-imgkey

function setMultiPreview(previewId, selectedNodes) {
    const box = document.getElementById(previewId);
    if (!box) return;
    let html = "";
    for (let i = 0; i < selectedNodes.length; i++) {
        const key = selectedNodes[i].getAttribute("data-imgkey");
        if (key && key !== "") {
            html = html + '<img src="' + IMG_DIR + key + IMG_EXT + '" alt="">';
        }
    }
    box.innerHTML = html;
}


// בדיקת טופס: מפעיל/מנטרל את הכפתור לפי חוקים
// חובה: בסיס אחד + בין קרם אחד לשניים

function validateForm() {
    const baseChosen = getChecked("base");
    const creamsChosen = getChecked("cream");
    const btn = document.getElementById("buildBtn");
    if (!btn) return;

    // חובה: בסיס 1, קרמים 1–2
    if (baseChosen.length === 1 && creamsChosen.length >= 1 && creamsChosen.length <= 2) {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

// תגובה לבחירת בסיס (רדיו):
// - (אמור) לעדכן פריוויו של תמונה אחת
// - מסתיר את כל תמונות הבסיס ומציג רק את הנבחרת באזור הבחירה
// - מרענן ולידציה

function onBaseChange() {
    const baseChosen = getChecked("base");

    if (baseChosen.length === 1) {
        const key = baseChosen[0].getAttribute("data-imgkey")
    } else {
    }

    // מסתיר את כל תמונות הבסיס באזור הבחירה
    const baseImgs = document.querySelectorAll('.base-controls .fillingInput img');
    for (let i = 0; i < baseImgs.length; i++) {
        baseImgs[i].style.display = 'none';
    }

    // מציג את תמונת האופציה הנבחרת באזור הבחירה
    if (baseChosen.length === 1) {
        // input -> label -> .fillingInput
        const box = baseChosen[0].parentNode.parentNode;
        const img = box.querySelector('img');
        if (img) img.style.display = 'block';
    }

    validateForm();
}


// תגובה לשינוי בקרמים (צ'קבוקסים):
// - אכיפת מקסימום 2
// - עדכון הודעת עזרה
// - עדכון פריוויו מרובה תמונות
// - עדכון שקיפות תמונות הקרמים (1 למסומנים, 0.5 לאחרים)
// - רענון ולידציה

function onCreamChange(clicked) {
    let creams = getChecked("cream");

    // מגבלה: עד 2 קרמים
    if (creams.length > 2) {
        if (clicked) { clicked.checked = false; }
        creams = getChecked("cream");
        const help = document.getElementById("creamHelp");
        if (help) { help.innerHTML = "מקסימום 2 קרמים"; }
    } else {
        const help2 = document.getElementById("creamHelp");
        if (help2) { help2.innerHTML = "יש לבחור 1–2 קרמים"; }
    }

    // פריוויו צדדי של קרמים
    setMultiPreview("creamPreview", creams);

    // שקיפות התמונות באזור הבחירה
    const creamBoxes = document.querySelectorAll('.sectionRow .controls .fillingInput'); // כל האופציות
    for (let i = 0; i < creamBoxes.length; i++) {
        const input = creamBoxes[i].querySelector('input[type="checkbox"][name="cream"]');
        const img   = creamBoxes[i].querySelector('img');
        if (img && input) {
            img.style.opacity = input.checked ? '1' : '0.5';
        }
    }

    validateForm();
}


// תגובה לשינוי בתוספות (צ'קבוקסים):
// - אכיפת מקסימום TOPPING_MAX
// - עדכון פריוויו מרובה תמונות
// - עדכון שקיפות תמונות התוספות

function onToppingChange(clicked) {
    let tops = getChecked("topping");

    // מגבלה: עד TOPPING_MAX תוספות
    if (tops.length > TOPPING_MAX) {
        if (clicked) { clicked.checked = false; }
        tops = getChecked("topping");
    }

    // פריוויו צדדי של תוספות
    setMultiPreview("toppingPreview", tops);

    // שקיפות התמונות באזור הבחירה
    const topBoxes = document.querySelectorAll('.sectionRow .controls .toppingInput');
    for (let i = 0; i < topBoxes.length; i++) {
        const input = topBoxes[i].querySelector('input[type="checkbox"][name="topping"]');
        const img   = topBoxes[i].querySelector('img');
        if (img && input) {
            img.style.opacity = input.checked ? '1' : '0.5';
        }
    }
}


// קצפת (רשות): מוסיף/מסיר טקסט קטן בפריוויו הייעודי
function onWhipChange() {
    const cb = document.getElementById("whipped");
    const box = document.getElementById("whipPreview");
    if (!box) return;
    if (cb && cb.checked) {
        box.innerHTML = "<span>+ קצפת</span>";
    } else {
        box.innerHTML = "";
    }
}


// בניית המתכון הסופי בטקסט:
// - שם קינוח (או ברירת מחדל)
// - רשימות בסיס/קרמים/תוספות/קצפת
// - משפט הכנה מסכם
function buildRecipe() {
    const nameEl = document.getElementById("dessertName");
    const name = nameEl ? nameEl.value : "";

    const base = getChecked("base");
    let baseText = "";
    if (base.length === 1) {
        baseText = labelBase(base[0].value);
    }

    const creams = getChecked("cream");
    let creamText = "";
    for (let i = 0; i < creams.length; i++) {
        if (i > 0) creamText = creamText + " + ";
        creamText = creamText + labelCream(creams[i].value);
    }

    const tops = getChecked("topping");
    let toppingText = (tops.length === 0) ? "ללא" : "";
    for (let j = 0; j < tops.length; j++) {
        if (j > 0) toppingText = toppingText + ", ";
        toppingText = toppingText + labelTopping(tops[j].value);
    }

    const whip = (document.getElementById("whipped") && document.getElementById("whipped").checked) ? "כן" : "לא";

    const result = document.getElementById("recipe");
    if (!result) return;
    const title = (name && name !== "") ? name : "קינוח פריך בהתאמה אישית";
    result.innerHTML =
        "<h3>" + title + "</h3>" +
        "<p><b>בסיס:</b> " + baseText + "</p>" +
        "<p><b>קרמים:</b> " + creamText + "</p>" +
        "<p><b>תוספות:</b> " + toppingText + "</p>" +
        "<p><b>קצפת:</b> " + whip + "</p>" +
        "<hr>" +
        "<p><b>מתכון:</b> אפה/י בסיס " + baseText +
        ", מרח/י " + creamText +
        (tops.length ? ", פזר/י " + toppingText : "") +
        (whip === "כן" ? ", הוסף/י קצפת" : "") +
        " והגיש/י מיד.</p>";
}


// init – אתחול ראשוני בטעינת הדף:
// - חיבור אירועים לכל הקלטים
// - איפוסי תצוגה
// - סנכרון מצב התחלתי
function init() {

    // בסיס (רדיו) – מאזינים
    const baseNodes = document.getElementsByName("base");
    for (let i = 0; i < baseNodes.length; i++) {
        baseNodes[i].onclick = onBaseChange;
        // טיפ: טוב להוסיף גם onchange לתמיכה מלאה במקלדת
        // baseNodes[i].onchange = onBaseChange;
    }

    // קרמים (צ'קבוקסים) – מאזינים כפולים (onclick+onchange) כדי לתפוס גם label וגם מקלדת
    const creamNodes = document.getElementsByName("cream");
    for (let j = 0; j < creamNodes.length; j++) {
        creamNodes[j].onchange = function () { onCreamChange(this); };
        creamNodes[j].onclick  = function () { onCreamChange(this); };
    }

    // תוספות (צ'קבוקסים) – מאזינים כפולים
    const topNodes = document.getElementsByName("topping");
    for (let k = 0; k < topNodes.length; k++) {
        topNodes[k].onchange = function () { onToppingChange(this); };
        topNodes[k].onclick  = function () { onToppingChange(this); };
    }

    // קצפת – צ'קבוקס
    const w = document.getElementById("whipped");
    if (w) { w.onclick = onWhipChange; }

    // כפתור בניית המתכון – בונה ולא משגר טופס
    const btn = document.getElementById("buildBtn");
    if (btn) {
        btn.onclick = function () {
            buildRecipe();
            return false; // לא לשגר טופס
        };
    }

    // ולידציה ואיפוסי פריוויו התחלתיים
    validateForm();
    

    setMultiPreview("creamPreview", []);   // איפוס פריוויו קרמים
    setMultiPreview("toppingPreview", []); // איפוס פריוויו תוספות

    // הסתרת כל תמונות הבסיס באזור הבחירה בתחילת הדרך
    const baseImgs = document.querySelectorAll('.base-controls .fillingInput img');
    for (let i = 0; i < baseImgs.length; i++) {
        baseImgs[i].style.display = 'none';
    }

    // קרמים – מצב התחלתי: 0.5 שקיפות
    const creamImgs = document.querySelectorAll('.sectionRow .controls .fillingInput input[name="cream"] ~ img');
    for (let i = 0; i < creamImgs.length; i++) {
        creamImgs[i].style.opacity = '0.5';
    }

    // סנכרון מצב התחלתי לפי בחירות קיימות (אם יש)
    onBaseChange();
    onCreamChange(null);
    onToppingChange(null);
}