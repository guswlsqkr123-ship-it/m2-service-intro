/* [퍼블·개발] 행사 현장 사진 목록(window.M2_PHOTOS): 사진을 추가하려면 img/에 올리고 해당 목록에 한 줄 추가 — 연동: 같은 형식 {src,alt,en} 배열을 서버에서 출력 */
/* 행사 현장 사진 목록
   사진을 추가하려면: ① img/ 폴더에 사진 파일을 올리고 ② 아래 해당 서비스 목록에 한 줄을 추가하세요.
   키는 각 탭 상세의 data-photos 값과 같습니다. 목록이 비어 있으면 "현장 사진" 칸은 자동으로 숨겨집니다.
   alt = 사진 설명(국문), en = 영문 설명. 사진 속 얼굴은 모자이크, 이름·소속은 가운데 글자를 *로 가려 주세요. */
window.M2_PHOTOS = {
  eposter: [
    { src: "img/eposter14.jpg", alt: "호텔 로비 창가에 세운 E-POSTER DID 3대, 분야별 카테고리와 포스터 목록 화면", en: "Three E-POSTER DIDs by a hotel lobby window, showing categories and the poster list" },
    { src: "img/eposter13.jpg", alt: "학술대회 등록확인처 옆에 나란히 세운 세로형 E-POSTER DID 4대", en: "Four vertical E-POSTER DIDs lined up beside a conference registration desk" },
    { src: "img/eposter12.jpg", alt: "창가를 따라 줄지어 설치한 E-Poster 스탠드와 우수포스터 안내판", en: "E-poster stands lined up along the windows with Best Poster signs" },
    { src: "img/eposter11.jpg", alt: "컨벤션 로비에 E-Poster 등록 확인처와 세로형 E-Poster 여러 대를 배치한 모습", en: "Convention lobby with an E-poster registration desk and several portrait E-poster stands" },
    { src: "img/eposter10.jpg", alt: "분야별 안내판을 단 E-Poster 스탠드에서 포스터를 함께 보는 참가자들", en: "Attendees viewing posters together at E-poster stands with topic signs" },
    { src: "img/eposter9.jpg", alt: "호텔 연회장 세로형 E-Poster 앞에 참가자들이 모여 발표를 듣는 모습", en: "Attendees gathered at a portrait E-poster in a hotel ballroom listening to a presentation" },
    { src: "img/eposter8.jpg", alt: "호텔 로비에 세운 E-POSTER 스탠드형 DID, 분야별 카테고리 선택 화면", en: "Standing E-POSTER DID in a hotel lobby showing the category selection screen" },
    { src: "img/eposter4.jpg", alt: "호텔 로비에 설치된 세로형 E-Poster DID를 참가자가 보는 모습", en: "Participants viewing vertical E-poster DIDs in a hotel lobby" },
    { src: "img/eposter3.jpg", alt: "창가에 세로형 E-Poster DID 여러 대를 배치한 전시 공간", en: "Exhibition space with several vertical E-poster DIDs by the windows" },
    { src: "img/eposter.jpg", alt: "우수포스터 E-Poster 스탠드, 화면에 포스터 목록과 검색창", en: "Best-poster E-poster stand with a poster list and search box on screen" }
  ],
  "regist": [
  ],
  "regist-onsite": [
    { src: "img/onsite2.jpg", alt: "단체등록·현장등록·사전등록 창구를 나눠 운영한 학술대회 등록데스크, 양옆에 프로그램북 다운로드와 경품추첨 안내 배너", en: "Congress registration desk split into group, on-site and pre-registration counters, with program book download and prize draw banners on both sides" },
    { src: "img/regist1.jpg", alt: "사무국·사전등록(국내·해외)·현장등록 창구를 나눠 운영한 국제학술대회 등록데스크", en: "International congress registration desk split into Secretariat, Pre-Registration (international/domestic) and On-Site Registration counters" },
    { src: "img/onsite1.jpg", alt: "당일등록 데스크와 좌장·연자·임원 명찰 셀프출력 창구, 옆 배너의 QR로 휴대폰 당일등록을 안내한 모습", en: "On-site registration desk with a badge self-print counter for chairs, speakers and board members, and a banner guiding mobile registration by QR" }
  ],
  "selfprint": [
    { src: "img/sp-desk6.jpg", alt: "노트북·QR 리더기·프린터를 한 세트로 둔 셀프출력 데스크, 프로그램·영수증·식권까지 한 장에 출력한 명찰 내지", en: "Self-print set of laptop, QR reader and printer, with a badge insert that prints the program, receipt and lunch voucher on one sheet" },
    { src: "img/sp-desk5.jpg", alt: "셀프출력데스크 3칸에 노트북·QR 리더기·명찰 프린터를 한 세트씩 설치한 춘계학술대회 현장", en: "Spring congress self-print desk with a laptop, QR reader and badge printer set at each of three counters" },
    { src: "img/sp-desk1.jpg", alt: "SELF 등록 부스에 노트북·QR 리더기·명찰 프린터를 3세트로 설치한 셀프출력 데스크", en: "Self-print booth with three sets of laptop, QR reader and badge printer" },
    { src: "img/sp-desk2.jpg", alt: "노트북과 QR 리더기, 셀프출력 안내 박스를 나란히 둔 셀프출력 테이블", en: "Self-print table with a laptop, QR reader and guide box side by side" },
    { src: "img/sp-desk3.jpg", alt: "SELF 등록 배너 아래 셀프출력 키오스크 6대를 줄지어 설치한 모습", en: "Six self-print kiosks lined up under a SELF registration banner" },
    { src: "img/sp-desk4.jpg", alt: "사전등록 부스 5칸에 노트북·QR 리더기·프린터를 하나씩 둔 셀프출력 데스크", en: "Five pre-registration booths, each with a laptop, QR reader and printer" }
  ],
  "attend-ipad": [
    { src: "img/att-ipad5.jpg", alt: "강의장 입구 테이블에 둔 출결용 아이패드 두 대와 평점 안내·1일 2회 QR 인식 안내판, 옆에 명찰 반납함", en: "Two attendance iPads on a lecture hall entrance table with credit and twice-a-day QR scan signs, beside a badge return box" },
    { src: "img/att-ipad1.jpg", alt: "원형 테이블 위 출결체크 안내판과 출결용 아이패드", en: "Attendance iPad and check-in sign on a round table" },
    { src: "img/att-ipad2.jpg", alt: "명찰수령처 안내판 옆 출결체크 안내판과 QR 인식 중인 아이패드", en: "Check-in sign beside the badge pickup sign, with an iPad reading a QR code" },
    { src: "img/att-ipad3.jpg", alt: "연수 평점 안내 배너 옆 스탠드에 설치한 출결용 아이패드", en: "Attendance iPad on a stand next to a CME credit banner" },
    { src: "img/att-ipad4.jpg", alt: "강의장 입구 카운터에 출결용 태블릿 두 대와 출결 안내판을 둔 모습", en: "Two attendance tablets and a sign on the counter at a lecture hall entrance" }
  ],
  "attend-pc": [
    { src: "img/att-pc1.jpg", alt: "Room 2 입구의 출결확인 PC와 QR 리더기, 옆에 의협 연수평점 인정 기준 배너와 룸별 출결체크 안내판", en: "Attendance PC and QR reader at the Room 2 entrance, beside a CME credit criteria banner and a room attendance guide" },
    { src: "img/att-pc2.jpg", alt: "Room 1 입구의 출결확인 PC, 세션마다 입실·퇴실 2회 태그를 안내하는 출결체크 안내판", en: "Attendance PC at the Room 1 entrance, with a sign explaining check-in and check-out scans at every session" },
    { src: "img/att-pc3.jpg", alt: "행사장 로비 원형 테이블에 둔 출결확인 PC와 QR 리더기, 최초 입장·최종 퇴장 태그 안내판", en: "Attendance PC and QR reader on a round lobby table, with a sign for first-entry and final-exit scans" },
    { src: "img/att-pc4.jpg", alt: "강의장 입구 받침대 위에 둔 출결 PC와 QR 리더기", en: "Attendance PC and barcode reader on a stand at a lecture hall entrance" }
  ],
  "qa": [
    { src: "img/qa-ipad.jpg", alt: "좌장용 아이패드 QUESTION 화면, 연자별 질문 목록과 질문선택 버튼", en: "Chair's iPad QUESTION screen with questions by speaker and a select button" },
    { src: "img/qa-stage.jpg", alt: "강의장 단상의 좌장 아이패드와 선택한 질문을 크게 띄운 모니터", en: "Chair's iPad on the podium and a monitor showing the selected question" },
    { src: "img/qa-hall.jpg", alt: "행사장 대형 스크린에 Q&A 화면과 보팅 카운트다운 화면을 나란히 띄운 모습", en: "Large venue screens showing the Q&A screen and a voting countdown side by side" },
    { src: "img/qa-seminar.jpg?v=2", alt: "연수강좌 강의장 대형 스크린에 청중 질문을 크게 띄우고 좌장석에서 답변하는 모습", en: "Audience question on the big screen at a seminar, answered from the chair’s seat" }
  ],
  "voting": [
    { src: "img/voting6.jpg", alt: "강의장 화면에 Q&A 화면과 보팅 카운트다운(3)이 함께 송출되는 모습", en: "The hall screens showing Q&A beside a voting countdown (3)" },
    { src: "img/voting7.jpg", alt: "강의 중 Voting·질의응답 참여 방법을 안내하는 화면(QR 스캔 후 휴대폰으로 참여)", en: "Screen slide explaining how to join voting and live Q&A by scanning the QR" }
  ],
  "survey": [],
  "event-booth": [],
  "event-draw": [],
  "did": [
    { src: "img/did-stand.jpg", alt: "강의장 앞 스탠드형 DID에 세션 정보가 표시된 모습", en: "Standing DID in front of a lecture hall showing session information" },
    { src: "img/did-mobile.jpg", alt: "휴대폰 화면에서 DID와 같은 세션 안내를 확인하는 모습", en: "Checking the same session guide as the DID on a phone" },
    { src: "img/did-console.jpg", alt: "M2DID 관리자 페이지의 CONSOLE과 DID 메뉴 화면", en: "M2DID admin page with the CONSOLE and DID menus" }
  ],
  "app": [],
  "webinar-studio": [
    { src: "img/studio-web1.jpg", alt: "스튜디오 백월 앞에서 좌장 두 분과 사회자가 진행한 학회 웨비나", en: "A society webinar run by two chairs and a host in front of the studio backdrop" },
    { src: "img/studio-web2.jpg", alt: "포디움의 연자와 데스크의 좌장, 앞쪽의 중계 카메라와 조명", en: "Speaker at the podium and chairs at the desk, with broadcast cameras and lights in front" },
    { src: "img/studio-web3.jpg", alt: "중계 카메라와 송출 장비, 운영 인력이 함께한 스튜디오 웨비나 현장", en: "Studio webinar with broadcast cameras, streaming gear and crew" },
    { src: "img/studio-web4.jpg", alt: "송출 화면을 확인하며 웨비나를 운영하는 엠투 운영 인력", en: "M2 crew running the webinar while checking the stream" },
    { src: "img/studio-door.jpg", alt: "스튜디오 입구에 세운 생방송 안내 배너와 촬영 안내 배너", en: "On-air and filming banners at the studio entrance" },
    { src: "img/studio-room.jpg", alt: "스크린과 발표자 테이블, 입구의 ON AIR 표시를 갖춘 스튜디오 내부", en: "Inside the studio: screen, presenter tables and the on-air sign by the door" },
    { src: "img/studio-lounge.jpg", alt: "스크린과 테이블을 갖춘 스튜디오 옆 개방형 라운지", en: "Open lounge beside the studio with a screen and tables" },
    { src: "img/studio-preview.jpg", alt: "연자가 발표 자료를 확인하는 프리뷰룸으로 쓰는 미팅룸", en: "Meeting room used as a preview room for speakers to check their slides" },
    { src: "img/studio-preview-door.jpg", alt: "연자가 대기하며 발표 자료를 확인하는 프리뷰룸 출입문", en: "Entrance to the preview room where speakers wait and check their slides" }
  ],
  "webinar-rec": [
    { src: "img/studio-rec.jpg", alt: "스튜디오의 촬영 카메라와 조명, 발표 화면 모니터와 타이머", en: "Studio camera, lights, presentation monitor and timer" },
    { src: "img/studio-crew.jpg", alt: "연자 강의를 촬영하며 송출 장비와 발표 화면을 조작하는 운영 인력", en: "Crew operating streaming gear and slides while filming a lecture" },
    { src: "img/webinar-cast1.jpg", alt: "가상 스튜디오 세트에서 송출한 온라인 심포지엄 개회사 화면", en: "Opening remarks streamed from a virtual studio set" },
    { src: "img/webinar-cast2.jpg", alt: "좌장 두 분이 진행하는 가상 스튜디오 송출 화면, 왼쪽 모니터에 참가자 질문 표시", en: "Virtual studio stream with two chairs; a participant question shows on the left monitor" },
    { src: "img/webinar-cast3.jpg", alt: "스튜디오 백월 앞 포디움에서 발표하는 연자의 송출 화면", en: "Stream of a speaker presenting at the podium in front of the studio backdrop" },
    { src: "img/webinar-cast4.jpg", alt: "패널 토론 중 화면 아래에 띄운 실시간 Q&A 질문", en: "Live Q&A question shown on screen during a panel discussion" },
    { src: "img/webinar-cast5.jpg", alt: "좌장 데스크 앞 자막 띠에 참가자 질문을 띄운 송출 화면", en: "Stream showing a participant question on the caption bar in front of the chairs' desk" }
  ],
  "event-online": [],
  "overview-pre": [],
  "overview-onsite": [],
  "overview-post": []
};
