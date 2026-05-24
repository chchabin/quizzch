// ============================================================
// QuizzCh — Google Apps Script
// Réception silencieuse des résultats de quiz dans Google Sheets
//
// Installation :
// 1. Ouvrez un Google Sheet
// 2. Extensions → Apps Script
// 3. Collez ce code, enregistrez
// 4. Déployer → Nouvelle application web
//    - Exécuter en tant que : Moi
//    - Accès : Tout le monde
// 5. Copiez l'URL et collez-la dans QuizzCh → Paramètres → URL Google Apps Script
// ============================================================

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Créer l'entête si la feuille est vide
    if (sheet.getLastRow() === 0) {
      var header = sheet.getRange(1, 1, 1, 9);
      header.setValues([[
        "Date", "Heure", "Participant", "Quiz",
        "Score", "Total", "Pourcentage", "Temps (s)",
        "Détail des réponses"
      ]]);
      header.setFontWeight("bold");
      header.setBackground("#2A5FBF");
      header.setFontColor("#ffffff");
    }

    var data = JSON.parse(e.postData.contents);
    var now = new Date();

    sheet.appendRow([
      Utilities.formatDate(now, Session.getScriptTimeZone(), "dd/MM/yyyy"),
      Utilities.formatDate(now, Session.getScriptTimeZone(), "HH:mm:ss"),
      data.userName || "Anonyme",
      data.quizTitle || "Quiz",
      data.score || 0,
      data.total || 0,
      (data.pct || 0) + "%",
      data.elapsed || 0,
      data.detail || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("QuizzCh Apps Script actif.")
    .setMimeType(ContentService.MimeType.TEXT);
}
