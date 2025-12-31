function doGet() {
  return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setTitle('نتائج مدرسة ألف التعليمية')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getStudentResult(studentCode) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getDisplayValues(); 
  var headers = data[0]; 
  
  var result = null;
  
  // البحث عن الطالب في العمود الأول (A)
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim() === String(studentCode).trim()) {
      result = {};
      for (var col = 0; col < headers.length; col++) {
        result[headers[col]] = data[i][col];
      }
      break; 
    }
  }
  
  if (result) {
    return { status: 'success', data: result };
  } else {
    return { status: 'error', message: 'عذراً، الكود غير صحيح أو الطالب غير موجود.' };
  }
}