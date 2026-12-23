// Lab 9. JavaScript basics. Variant 3.
// Arrays are not used in the calculation of the series.

var studentData = {
    fio: "",
    sex: "",
    birthText: "",
    group: ""
};

var lastX = null;
var lastM = null;

function getAgeWord(number) {
    var lastTwo = number % 100;
    var last = number % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return "\u043b\u0435\u0442";
    if (last === 1) return "\u0433\u043e\u0434";
    if (last >= 2 && last <= 4) return "\u0433\u043e\u0434\u0430";
    return "\u043b\u0435\u0442";
}

function getHourWord(number) {
    var lastTwo = number % 100;
    var last = number % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return "\u0447\u0430\u0441\u043e\u0432";
    if (last === 1) return "\u0447\u0430\u0441";
    if (last >= 2 && last <= 4) return "\u0447\u0430\u0441\u0430";
    return "\u0447\u0430\u0441\u043e\u0432";
}

function parseBirthDate(text) {
    if (text === null || text === undefined) return null;
    var match = text.trim().match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!match) return null;

    var day = Number(match[1]);
    var month = Number(match[2]);
    var year = Number(match[3]);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var date = new Date(today);
    date.setFullYear(year, month - 1, day);

    if (date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day ||
        date > today) {
        return null;
    }
    return date;
}

function getShortName(fio) {
    var firstSpace = fio.indexOf(" ");
    var secondSpace = fio.indexOf(" ", firstSpace + 1);
    var surname = fio.substring(0, firstSpace);
    var firstName = fio.substring(firstSpace + 1, secondSpace);
    var patronymic = fio.substring(secondSpace + 1);
    return surname + " " + firstName.substring(0, 1).toUpperCase() + ". " +
        patronymic.substring(0, 1).toUpperCase() + ".";
}

function updateStudentDisplay(data) {
    var birthDate = parseBirthDate(data.birthText);
    var now = new Date();
    var nextYear = now.getFullYear() + 1;
    var ageNextYear = nextYear - birthDate.getFullYear();

    // If September 1 of the current year is still in the future, use last year's September 1.
    var septemberFirst = new Date(now.getFullYear(), 8, 1, 0, 0, 0, 0);
    if (now.getTime() < septemberFirst.getTime()) {
        septemberFirst = new Date(now.getFullYear() - 1, 8, 1, 0, 0, 0, 0);
    }
    var hoursSinceSeptember = Math.floor((now.getTime() - septemberFirst.getTime()) / 3600000);

    var isFemale = data.sex === "\u0436\u0435\u043d\u0441\u043a\u0438\u0439";
    var studentWord = isFemale ? "\u0441\u0442\u0443\u0434\u0435\u043d\u0442\u043a\u0430" : "\u0441\u0442\u0443\u0434\u0435\u043d\u0442";
    var birthWord = isFemale ? "\u0440\u043e\u0434\u0438\u043b\u0430\u0441\u044c" : "\u0440\u043e\u0434\u0438\u043b\u0441\u044f";
    var shortName = getShortName(data.fio);

    var firstPart = "\u042f, " + studentWord + " \u0433\u0440\u0443\u043f\u043f\u044b " + data.group + " " + shortName +
        ", " + birthWord + " " + data.birthText + ".";
    var secondPart = "В следующем " + nextYear +
        " \u0433\u043e\u0434\u0443 \u043c\u043d\u0435 \u0438\u0441\u043f\u043e\u043b\u043d\u0438\u0442\u0441\u044f " +
        ageNextYear + " " + getAgeWord(ageNextYear) +
        "; \u0441 1 \u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f \u043f\u0440\u043e\u0448\u043b\u043e " +
        hoursSinceSeptember + " " + getHourWord(hoursSinceSeptember) + ".";
    var fullPhrase = firstPart + " " + secondPart;

    document.getElementById("studentPhrase").textContent = fullPhrase;
}

function FormText() {
    var fioPattern = /^[\u0410-\u042f\u0401\u0430-\u044f\u0451A-Za-z-]+(?:\s+[\u0410-\u042f\u0401\u0430-\u044f\u0451A-Za-z-]+){2}$/;
    var fioDefault = studentData.fio ? "  " + studentData.fio + "  " : "";
    var fio = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0444\u0430\u043c\u0438\u043b\u0438\u044e, \u0438\u043c\u044f \u0438 \u043e\u0442\u0447\u0435\u0441\u0442\u0432\u043e (\u043d\u0430\u0447\u0430\u043b\u044c\u043d\u044b\u0435 \u0438 \u043a\u043e\u043d\u0435\u0447\u043d\u044b\u0435 \u043f\u0440\u043e\u0431\u0435\u043b\u044b \u0434\u043e\u043f\u0443\u0441\u043a\u0430\u044e\u0442\u0441\u044f):", fioDefault);
    while (true) {
        if (fio === null) return false;
        fio = fio.trim().replace(/\s+/g, " ");
        if (fioPattern.test(fio)) break;
        alert("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0424\u0418\u041e \u0438\u0437 \u0442\u0440\u0451\u0445 \u0441\u043b\u043e\u0432.");
        fio = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0444\u0430\u043c\u0438\u043b\u0438\u044e, \u0438\u043c\u044f \u0438 \u043e\u0442\u0447\u0435\u0441\u0442\u0432\u043e:", studentData.fio);
    }

    var sexDefault = studentData.sex === "\u043c\u0443\u0436\u0441\u043a\u043e\u0439" ? "\u041c" :
        (studentData.sex === "\u0436\u0435\u043d\u0441\u043a\u0438\u0439" ? "\u0416" : "");
    var sex = prompt("\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043f\u043e\u043b: \u041c \u0438\u043b\u0438 \u0416:", sexDefault);
    while (true) {
        if (sex === null) return false;
        sex = sex.trim().toLowerCase();
        if (sex === "\u043c" || sex === "\u043c\u0443\u0436\u0441\u043a\u043e\u0439" || sex === "\u043c\u0443\u0436\u0447\u0438\u043d\u0430") {
            sex = "\u043c\u0443\u0436\u0441\u043a\u043e\u0439";
            break;
        }
        if (sex === "\u0436" || sex === "\u0436\u0435\u043d\u0441\u043a\u0438\u0439" || sex === "\u0436\u0435\u043d\u0449\u0438\u043d\u0430") {
            sex = "\u0436\u0435\u043d\u0441\u043a\u0438\u0439";
            break;
        }
        alert("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u041c \u0434\u043b\u044f \u043c\u0443\u0436\u0441\u043a\u043e\u0433\u043e \u043f\u043e\u043b\u0430 \u0438\u043b\u0438 \u0416 \u0434\u043b\u044f \u0436\u0435\u043d\u0441\u043a\u043e\u0433\u043e.");
        sex = prompt("\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043f\u043e\u043b: \u041c \u0438\u043b\u0438 \u0416:", "");
    }

    var birthText = studentData.birthText;
    while (true) {
        var todayText = new Date().toLocaleDateString("ru-RU");
        birthText = prompt("Введите дату рождения в формате ДД.ММ.ГГГГ.\n" +
            "Дата должна быть не позднее " + todayText + ".", birthText);
        if (birthText === null) return false;
        birthText = birthText.trim();
        if (parseBirthDate(birthText) !== null) break;
        alert("Укажите существующую дату в формате ДД.ММ.ГГГГ не позднее " + todayText + ".");
    }

    var group = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0443\u0447\u0435\u0431\u043d\u0443\u044e \u0433\u0440\u0443\u043f\u043f\u0443:", studentData.group || "");
    while (group === null || group.trim() === "") {
        if (group === null) return false;
        alert("\u041f\u043e\u043b\u0435 \u0433\u0440\u0443\u043f\u043f\u044b \u043d\u0435 \u0434\u043e\u043b\u0436\u043d\u043e \u0431\u044b\u0442\u044c \u043f\u0443\u0441\u0442\u044b\u043c.");
        group = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0443\u0447\u0435\u0431\u043d\u0443\u044e \u0433\u0440\u0443\u043f\u043f\u0443:", "");
    }

    studentData = { fio: fio, sex: sex, birthText: birthText, group: group.trim() };
    updateStudentDisplay(studentData);
    return true;
}

function calculateSeries(x, m) {
    var sum = 0;
    var sign = 1;
    var power = x;
    var term;
    var tableRows = "";

    // Sum from k = 0 to k = m. Only scalar variables are used, not arrays.
    for (var k = 0; k <= m; k++) {
        term = sign * power / (2 * k + 1);
        sum = sum + term;
        tableRows = tableRows +
            "<tr><td>" + k + "</td><td>" + term.toFixed(12) +
            "</td><td>" + sum.toFixed(12) + "</td></tr>";
        sign = -sign;
        power = power * x * x;
    }

    var exactValue = Math.atan(x);
    var absoluteError = Math.abs(exactValue - sum);

    document.getElementById("seriesX").textContent = x;
    document.getElementById("seriesExact").textContent = exactValue.toFixed(12);
    document.getElementById("seriesApprox").textContent = sum.toFixed(12);
    document.getElementById("seriesError").textContent = absoluteError.toFixed(12);
    document.getElementById("seriesRows").innerHTML = tableRows;
}

function Formula() {
    var xDefault = lastX === null ? "" : String(lastX);
    var xText = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 x \u0438\u0437 \u0434\u0438\u0430\u043f\u0430\u0437\u043e\u043d\u0430 [-1; 1] (\u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440, 0.5):", xDefault);
    var x;
    while (true) {
        if (xText === null) return false;
        xText = xText.trim().replace(",", ".");
        if (xText !== "" && isFinite(Number(xText))) {
            x = Number(xText);
            if (x >= -1 && x <= 1) break;
        }
        alert("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0447\u0438\u0441\u043b\u043e x \u0438\u0437 \u0434\u0438\u0430\u043f\u0430\u0437\u043e\u043d\u0430 [-1; 1].");
        xText = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 x:", xDefault);
    }

    var mDefault = lastM === null ? "" : String(lastM);
    var mText = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043b\u043e\u0435 \u0447\u0438\u0441\u043b\u043e m \u043e\u0442 0 \u0434\u043e 1000:", mDefault);
    var m;
    while (true) {
        if (mText === null) return false;
        mText = mText.trim();
        if (/^\d+$/.test(mText)) {
            m = Number(mText);
            if (m >= 0 && m <= 1000) break;
        }
        alert("m \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u0446\u0435\u043b\u044b\u043c \u0447\u0438\u0441\u043b\u043e\u043c \u043e\u0442 0 \u0434\u043e 1000.");
        mText = prompt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 m:", mDefault);
    }

    lastX = x;
    lastM = m;
    calculateSeries(x, m);
    return true;
}

FormText();
Formula();
