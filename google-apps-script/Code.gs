// Tempelkan kode ini di https://script.google.com (Akun Google Anda)
// Lalu klik Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
// Salin URL Web App (/exec) ke GitHub Repository Settings -> Secrets -> Actions -> GDRIVE_WEBHOOK_URL

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);

    if (payload.secret !== 'RAHASIA_SUPPORT_SYSTEM_2026') {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Unauthorized' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var folderName = 'Render Remotion';
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    var decodedBytes = Utilities.base64Decode(payload.fileBase64);
    var blob = Utilities.newBlob(decodedBytes, 'video/mp4', payload.fileName || 'support-system-9x16.mp4');
    var file = folder.createFile(blob);

    return ContentService.createTextOutput(JSON.stringify({
      ok: true,
      fileId: file.getId(),
      url: file.getUrl()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
