/**
 * [고등학교 인공지능 기초] 53쪽 단원 정리 퀴즈 자동 채점 결과 저장용 Google Apps Script
 * 배포 방법:
 * 1. https://script.google.com 에서 새 프로젝트 생성 후 이 코드를 붙여넣기
 * 2. [배포] > [새 배포] > 유형: [웹 앱]
 *    - 실행 주체: 나(본인 계정)
 *    - 액세스 권한이 있는 사용자: 모든 사용자
 * 3. 생성된 웹 앱 URL(.../exec)을 복사하여 quiz53.js 상단의 APPS_SCRIPT_URL에 입력
 */

const ANTIGRAVITY_FOLDER_ID = "15UG_qMGn9uyFc85LxVBwdg9N5Ocy9NLX";

function doGet() {
  return jsonResponse({
    ok: true,
    message: "단원 정리 퀴즈 Apps Script 웹 앱이 정상 동작 중입니다."
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "전달된 데이터가 없습니다." });
    }

    const data = JSON.parse(e.postData.contents);
    const studentId = String(data.studentId || "").trim();
    const studentName = String(data.studentName || "").trim();

    if (!studentId || !studentName) {
      return jsonResponse({ ok: false, error: "학번과 이름을 모두 입력해야 합니다." });
    }

    const folder = DriveApp.getFolderById(ANTIGRAVITY_FOLDER_ID);
    const timestamp = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");
    const fileName = `${studentId}_${studentName}_인공지능의이해_단원정리`;

    // 새 구글 스프레드시트 생성 후 Antigravity 폴더로 이동
    const ss = SpreadsheetApp.create(fileName);
    const file = DriveApp.getFileById(ss.getId());
    file.moveTo(folder);

    const sheet = ss.getActiveSheet();
    sheet.setName("채점결과");

    // 요약 정보 작성
    const summaryRows = [
      ["항목", "내용"],
      ["학번", studentId],
      ["이름", studentName],
      ["제출 시각", timestamp],
      ["점수", `${data.score}점 (${data.correctCount} / ${data.totalCount} 정답)`],
      ["역량 Check!", (data.competencies || []).join(", ") || "선택 없음"],
      ["", ""],
      ["문항", "문제 내용", "학생 답안", "정답", "채점 결과"]
    ];

    sheet.getRange(1, 1, summaryRows.length, 2).setValues(
      summaryRows.map((row) => [row[0], row[1]])
    );
    // 8행 헤더(5열) 별도 기록
    sheet.getRange(8, 1, 1, 5).setValues([summaryRows[7]]);
    sheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#e0f2fe");
    sheet.getRange(8, 1, 1, 5).setFontWeight("bold").setBackground("#0284c7").setFontColor("#ffffff");

    // 문항별 채점 내역 작성
    const details = Array.isArray(data.details) ? data.details : [];
    if (details.length > 0) {
      const detailRows = details.map((d) => [
        d.number,
        d.prompt,
        d.userAnswer || "(미입력)",
        d.correctAnswer,
        d.isCorrect ? "O" : "X"
      ]);
      sheet.getRange(9, 1, detailRows.length, 5).setValues(detailRows);
    }

    sheet.autoResizeColumns(1, 5);

    return jsonResponse({
      ok: true,
      fileName: fileName,
      sheetId: ss.getId(),
      sheetUrl: ss.getUrl()
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
