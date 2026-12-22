// ==UserScript==
// @name         Crack Yearbook 2026 · 주유소
// @namespace    crack-yearbook-local
// @version      1.7.2
// @description  크랙 연말결산 · 내 브라우저에서만 집계
// @match        https://crack.wrtn.ai/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @homepageURL  https://github.com/anjuhan/2026_Re
// @updateURL    https://raw.githubusercontent.com/anjuhan/2026_Re/main/Crack-Yearbook-2026.user.js
// @downloadURL  https://raw.githubusercontent.com/anjuhan/2026_Re/main/Crack-Yearbook-2026.user.js
// @noframes
// ==/UserScript==
(function(){
'use strict';
if(location.origin!=='https://crack.wrtn.ai'||document.getElementById('crack-yearbook-local-host'))return;
const scanState={current:null,emergency:null};
const host=document.createElement('div');host.id='crack-yearbook-local-host';host.style.cssText='position:fixed;inset:0;z-index:2147483647;pointer-events:none';document.documentElement.append(host);
const root=host.attachShadow({mode:'closed'});
const style=document.createElement('style');
style.textContent=":host{--bg:#f8f5ec;--ink:#29243b;--muted:#716b81;--line:#d8d3dc;--purple:#b9a8fb;--purple-dark:#7257db;--pink:#ffb8cf;--mint:#cce8ca;--white:#fffdf8}\n*{box-sizing:border-box}.yb-panel{color:var(--ink);background:var(--bg);font-family:system-ui,-apple-system,\"Malgun Gothic\",sans-serif}.yb-panel{margin:0;line-height:1.5}button,input{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.45}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--purple-dark);outline-offset:4px}a{color:inherit;text-decoration:none}[hidden]{display:none!important}.masthead{max-width:1200px;margin:auto;padding:22px 24px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px}.wordmark{font-size:15px;letter-spacing:.04em;font-weight:950;display:flex;align-items:center;gap:9px}.spark{font-size:30px;color:var(--purple-dark);line-height:1}.edition{background:var(--purple);padding:3px 8px;border-radius:5px;font-size:12px}.quiet,.kicker,.subtle{font-size:10px;letter-spacing:.13em;font-weight:850;color:var(--muted)}main{max-width:1160px;margin:auto;padding:32px 24px 60px}.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center;padding:38px 0 52px;min-height:540px}.kicker{margin:0 0 12px;color:var(--purple-dark)}h1,h2,h3,p{margin:0}h1{font-weight:950;font-size:clamp(50px,7vw,88px);line-height:1.05;letter-spacing:-.085em;word-break:keep-all}h1 em{font-style:normal;color:var(--purple-dark)}.accent{color:var(--purple-dark)}.lead{font-size:16px;color:var(--muted);margin:22px 0;line-height:1.75;word-break:keep-all}.options{max-width:410px;display:grid;gap:10px}.check{display:flex;gap:9px;align-items:center;font-size:14px;font-weight:650;padding:8px 0;flex-wrap:wrap}.check small{font-size:11px;color:var(--muted);font-weight:400}input[type=checkbox]{width:18px;height:18px;accent-color:var(--purple-dark)}.primary,.outline,.textbtn{border:1px solid var(--ink);border-radius:10px;padding:13px 17px;font-size:15px;font-weight:850;background:var(--ink);color:white;display:flex;justify-content:space-between;align-items:center;gap:12px}.primary:hover{background:var(--purple-dark);border-color:var(--purple-dark)}.outline{background:transparent;color:var(--ink);justify-content:center}.outline:hover{background:#e9e3f5}.textbtn{background:transparent;color:var(--ink);border:0;justify-content:center}.small,.footnote{font-size:12px;color:var(--muted);line-height:1.7}.cover{min-height:465px;aspect-ratio:4/5;background:var(--purple);border:2px solid var(--ink);border-radius:26px;position:relative;overflow:hidden;padding:24px;box-shadow:10px 10px 0 var(--ink);max-width:447px;width:100%;justify-self:center;transform:rotate(2deg)}.cover-top,.cover-bottom{display:flex;justify-content:space-between;align-items:center;font-weight:950;letter-spacing:.1em;font-size:13px;line-height:1.25}.cover-top span:last-child{font-size:26px}.cover-bottom{position:absolute;left:24px;right:24px;bottom:24px}.cover-bottom span{font-size:40px;letter-spacing:0}.cover-year{font-weight:1000;font-size:clamp(100px,13vw,176px);line-height:.76;letter-spacing:-.1em;position:absolute;top:16%;left:17%;color:var(--ink);transform:rotate(-7deg)}.cover-year span{color:var(--pink);-webkit-text-stroke:3px var(--ink);font-size:.8em;position:absolute;left:102%;bottom:0}.cover-orbit{width:94%;height:35%;position:absolute;top:34%;left:2%;border:2px solid var(--ink);border-radius:50%;transform:rotate(-27deg);z-index:1}.cover-orbit b{font-size:68px;color:var(--pink);position:absolute;right:-4%;top:16%;line-height:1;-webkit-text-stroke:1.3px var(--ink)}.cover-orbit i{position:absolute;top:50%;width:24px;height:24px;border:2px solid var(--ink);background:var(--mint);border-radius:50%;left:-9px}.cover-orbit i:last-child{top:0;left:30%;width:15px;height:15px}.panel{background:var(--white);border:1px solid var(--line);border-radius:19px;padding:26px;margin:18px 0}.progress{display:flex;justify-content:space-between;align-items:center;gap:18px}.track{height:10px;background:#e4def0;border-radius:20px;margin:18px 0;overflow:hidden}.track i{display:block;height:100%;width:35%;border-radius:20px;background:var(--purple-dark);animation:move 2s infinite alternate ease-in-out}.track.determinate i{animation:none}.problem{border:1px solid #d69595;background:#fff0ee}.problem p{margin:10px 0 16px}@keyframes move{to{transform:translateX(180%)}}.result-head{display:flex;justify-content:space-between;align-items:center;gap:18px;margin:20px 0 24px}h2{font-size:clamp(30px,4.5vw,50px);letter-spacing:-.065em;line-height:1.1;word-break:keep-all}h3{font-size:25px;letter-spacing:-.045em;line-height:1.25}#report-period{margin-top:10px}.warning{background:#fff1db;border:1px solid #d1b48d;color:#684e29;padding:16px;border-radius:10px;font-size:13px;margin:0 0 16px}.warning p + p{margin-top:8px}.metrics{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:12px}.metric{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:22px;min-height:155px;position:relative;overflow:hidden}.metric p{font-size:14px;font-weight:750}.metric strong{display:block;font-size:clamp(30px,4.1vw,49px);letter-spacing:-.075em;line-height:1.2;margin:20px 0 5px;overflow-wrap:anywhere}.metric span{font-size:10px;font-weight:800;letter-spacing:.12em;color:var(--muted)}.primary-metric{background:#d9cdfd;border-color:var(--ink)}.stamp{position:absolute;font-size:98px;opacity:.12;right:-18px;bottom:-37px}.footnote{margin-top:10px}.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px}.legend{display:flex;align-items:center;font-size:11px;gap:4px;color:var(--muted);white-space:nowrap}.legend i,.cell{display:block;width:14px;height:14px;border-radius:3px;background:#eae7ed}.legend i:nth-of-type(2),.level-1{background:#dfd5ff}.legend i:nth-of-type(3),.level-2{background:#bca8fb}.legend i:nth-of-type(4),.level-3{background:#9779ee}.legend i:nth-of-type(5),.level-4{background:#6344c6}.calendar{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px;margin:24px 0}.month-grid{min-width:0}.month-grid b{font-size:11px;display:block;margin-bottom:6px}.cells{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}.cell{border:0;aspect-ratio:1;width:100%;height:auto;min-width:0}.cell.blank{background:transparent}.cell.future{background:transparent;border:1px dashed #d8d3dc}.summary-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);padding-top:16px;gap:16px}.summary-row p{font-size:12px;color:var(--muted)}.summary-row strong{display:block;font-size:29px;letter-spacing:-.055em;margin:4px 0}.summary-row span{font-size:14px;font-weight:750;color:var(--purple-dark)}.twocol{display:grid;grid-template-columns:1fr 1fr;gap:16px}.twocol .panel{margin:0}.bars{display:flex;gap:5px;align-items:end;height:190px;border-bottom:1px solid var(--line);padding-bottom:22px;margin-top:24px}.bar-slot{height:100%;flex:1;min-width:0;display:flex;align-items:end;position:relative}.bar{width:100%;border-radius:5px 5px 0 0;background:var(--purple);min-height:2px;border:0}.bar.best{background:var(--purple-dark)}.bar-slot span{position:absolute;bottom:-21px;width:100%;text-align:center;font-size:10px;color:var(--muted)}.hour-bars{height:108px;gap:3px;margin-top:16px}.time-hero{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin:18px 0 0}.time-hero strong{font-size:38px;letter-spacing:-.06em}.time-hero span{font-size:12px;color:var(--muted)}.ranklist{list-style:none;margin:0;padding:0}.ranklist li{display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)}.ranklist li:last-child{border:0}.ranklist .num{display:grid;place-items:center;width:32px;height:32px;background:#f0ebf6;border-radius:50%;font-weight:900;color:var(--purple-dark)}.ranklist li:first-child .num{background:var(--purple-dark);color:white}.ranklist strong{font-size:15px;overflow-wrap:anywhere}.ranklist .rank-count{font-size:15px;font-weight:850;white-space:nowrap}.ranklist small{display:block;color:var(--muted);font-size:11px}.work-title{margin-top:26px;font-size:21px}.cash{display:flex;justify-content:space-between;align-items:center;gap:14px;background:#e1f0dd}.cash strong{font-size:36px;letter-spacing:-.055em;overflow-wrap:anywhere}.share{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center}.share .primary,.share .outline{width:100%;margin-top:12px}.share .small{margin-top:12px}.share-preview{max-width:385px;width:100%;margin:auto;box-shadow:6px 6px 0 var(--ink);border:1px solid var(--ink);overflow:hidden;border-radius:12px}.share-preview canvas{display:block;width:100%;height:auto}.end{max-width:1160px;margin:auto;padding:20px 24px 28px;border-top:1px solid var(--line);display:flex;justify-content:space-between;font-size:11px;color:var(--muted);gap:20px}.end span:first-child{font-weight:900;color:var(--ink)}\n@media(max-width:850px){.calendar{grid-template-columns:repeat(6,1fr)}.hero{gap:28px}.cover{min-height:350px}.metrics{grid-template-columns:repeat(2,1fr)}.cover-year{font-size:125px}.quiet{display:none}}\n@media(max-width:580px){main{padding:20px 15px 36px}.masthead{padding:15px}.hero{grid-template-columns:1fr;gap:25px;padding:12px 0 26px}.cover{width:80%;min-height:0;max-width:320px;aspect-ratio:4/5}.cover-year{font-size:114px}.metrics,.twocol,.share{gap:10px}.metric{padding:15px;min-height:125px}.metric strong{margin-top:12px}.twocol,.share{grid-template-columns:1fr}.panel{padding:18px}.calendar{grid-template-columns:repeat(3,1fr);gap:14px}.summary-row{grid-template-columns:1fr 1fr}.summary-row strong{font-size:22px}.legend{font-size:10px}.legend i{width:10px;height:10px}.section-head{align-items:start}.result-head{align-items:start}.result-head .outline{font-size:12px;white-space:nowrap}.cash strong{font-size:25px}.share-preview{max-width:300px}.progress{align-items:start;flex-direction:column}.end{padding:16px;flex-direction:column}.ranklist li{grid-template-columns:32px minmax(0,1fr) auto;gap:8px}}\n@media(prefers-reduced-motion:reduce){.track i{animation:none}}\n/* Yearbook 1.1: compact story archive instead of repeated ranking charts */\n.metrics{grid-template-columns:1.45fr 1fr 1fr}.peak-panel{display:flex;justify-content:space-between;align-items:center;gap:20px;background:#f7d4e2;border:1px solid #b78a9f;padding:24px 28px}.peak-panel h3{font-size:40px;color:#64334d}.peak-count{font-size:16px;color:#64334d;margin-top:8px;font-weight:750}.peak-stamp{transform:rotate(-9deg);padding:9px 16px;border:2px dashed #964f73;border-radius:12px;font-weight:900;font-size:22px;color:#964f73;text-align:center;line-height:1.25}.stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px 15px;margin:22px 0}.stat-grid div{border-bottom:1px solid var(--line);padding-bottom:10px}.stat-grid p{font-size:12px;color:var(--muted);font-weight:650}.stat-grid strong{display:block;font-size:25px;letter-spacing:-.05em;margin-top:5px}.distribution{display:grid;gap:13px;margin:18px 0 14px}.dist-row{display:grid;grid-template-columns:65px 1fr 52px;gap:8px;align-items:center;font-size:12px;font-weight:700}.dist-track{height:14px;border-radius:4px;background:#ebe7ef;overflow:hidden}.dist-fill{height:100%;border-radius:4px;background:var(--purple-dark)}.dist-row:nth-child(2) .dist-fill{background:#b69af2}.dist-row:nth-child(3) .dist-fill{background:#ef9fc0}.night-note{background:#e9e0fa;border-radius:10px;padding:12px;display:flex;align-items:center;gap:12px;margin-top:17px}.night-note strong{font-size:25px;color:#5e46b1}.night-note div{font-size:12px;font-weight:700}.story-counts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:16px 0}.story-counts strong{font-size:33px;letter-spacing:-.06em}.story-counts p{font-size:12px;color:var(--muted)}.stacked{height:16px;border-radius:6px;display:flex;overflow:hidden;background:#ebe7ef;margin-bottom:12px}.stacked i:nth-child(1){background:#8d75e4}.stacked i:nth-child(2){background:#f0a6be}.stacked i:nth-child(3){background:#cac5cf}.persona{background:#f4edf9;border:1px solid #c9b5dd}.persona p{font-size:14px;line-height:1.65;color:var(--muted);margin:8px 0 15px}.persona .outline{font-size:13px}.theme-label{font-size:13px;font-weight:800;margin-bottom:10px;display:block}.themes{display:grid;gap:8px;margin:0 0 13px}.theme-choice{display:flex;align-items:center;gap:10px;text-align:left;background:transparent;border:1px solid var(--line);color:var(--ink);border-radius:9px;padding:10px 13px;font-size:13px;font-weight:750}.theme-choice[aria-pressed=true]{border-color:var(--purple-dark);background:#f0ebff;box-shadow:inset 0 0 0 1px var(--purple-dark)}.swatch{width:24px;height:24px;display:inline-block;border-radius:5px;flex:none;border:1px solid #7f6d8b}.swatch.juhan-blue{background:linear-gradient(135deg,#a7cef2 50%,#f5dfb5 50%)}.swatch.juyuso-pink{background:linear-gradient(135deg,#f6b6d0 50%,#c7def9 50%)}.swatch.yuri-black{background:linear-gradient(135deg,#10141e 50%,#a0c9f8 50%)}.diagnostic-actions{display:flex;gap:12px;margin-top:18px;flex-wrap:wrap}\n@media(max-width:580px){.metrics{grid-template-columns:1fr 1fr}.primary-metric{grid-column:span 2}.peak-panel{padding:20px}.story-counts{gap:12px}.story-counts strong{font-size:26px}.story-counts p{font-size:11px}.stat-grid strong{font-size:22px}}\n\n.character-panel{border-color:#bfb1db;background:#fffdf8}.character-coverage{background:#e9e0fa;color:#514363;border-radius:10px;margin:12px 0;padding:12px 14px;font-size:13px;font-weight:700}.merge-tools{background:#f7f3fb;padding:14px;border-radius:12px;display:grid;gap:10px;margin:12px 0 18px;grid-template-columns:1fr 1fr}.merge-label{font-size:12px;font-weight:750;display:grid;gap:5px;color:var(--ink)}.merge-label input{min-width:0;width:100%;border:1px solid var(--line);background:var(--white);border-radius:8px;padding:10px 12px;color:var(--ink)}.merge-actions{display:flex;flex-wrap:wrap;gap:8px;grid-column:1/-1}.merge-actions button{font-size:12px;padding:10px 12px}.merge-tools #merge-status{grid-column:1/-1}.character-list{max-height:520px;overflow-y:auto;overscroll-behavior:contain;padding-right:8px}.ranklist.character-list li{grid-template-columns:24px 35px minmax(0,1fr) minmax(70px,auto)}.ranklist.character-list li input{margin:0}.ranklist.character-list .rank-count{text-align:right}.char-track{background:#ebe7ef;height:6px;border-radius:4px;overflow:hidden;margin:7px 0 3px;max-width:250px}.char-track i{display:block;height:100%;background:#9077db;border-radius:4px}.ranklist.character-list li .name{display:block}.character-list li.empty{display:block;color:var(--muted);font-size:13px}.merge-label input:focus{outline:2px solid var(--purple-dark)}\n@media(max-width:580px){.merge-tools{grid-template-columns:1fr}.ranklist.character-list li{grid-template-columns:20px 32px minmax(0,1fr) minmax(60px,auto);gap:6px}.ranklist.character-list .rank-count{font-size:12px}}\n\n.creator-panel{border-color:#c8b8d7;background:#fbf8ff}.creator-details{margin-top:20px;border-top:1px solid var(--line);padding-top:14px}.creator-details summary{cursor:pointer;font-size:14px;font-weight:800;color:var(--ink);margin-bottom:12px}.merge-label select{min-width:0;width:100%;border:1px solid var(--line);background:var(--white);border-radius:8px;padding:10px 12px;color:var(--ink);font:inherit}.creator-panel .merge-tools #creator-status{grid-column:1/-1}.creator-panel #creator-list li .rank-count{text-align:right}.creator-panel #creator-list li.empty{display:block;color:var(--muted);font-size:13px}\n\n:host{font-family:system-ui,sans-serif}.yb-launch,.yb-close{pointer-events:auto;position:fixed;right:20px;bottom:20px;border:1px solid #7257db;border-radius:24px;padding:12px 18px;background:#29243b;color:white;font-weight:bold;cursor:pointer}.yb-close{top:12px;bottom:auto;z-index:5}.yb-panel{pointer-events:auto;position:fixed;inset:0;overflow:auto;padding-top:42px;overscroll-behavior:contain}.yb-panel[hidden]{display:none!important}";

style.textContent+=' .persona summary{cursor:pointer;font-weight:bold;margin:16px 0}.p-tools,#p-rows label{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:9px 0}.persona input:not([type=checkbox]){padding:9px;border:1px solid var(--line);border-radius:9px;background:white;color:#29243b;width:155px;max-width:100%}#p-rows{max-height:330px;overflow:auto}#p-rows label{border-bottom:1px solid var(--line);font-size:14px}#p-rows span{flex:1;min-width:140px;overflow-wrap:anywhere}#persona-list{max-height:400px;overflow:auto}#persona-list strong{overflow-wrap:anywhere}';
style.textContent+='.yb-backup{padding:16px;border:1px dashed var(--line);border-radius:16px;background:var(--white)}.yb-backup .merge-actions,.problem .outline{margin-top:10px}.problem .outline{margin-right:8px}#save-state{color:#4e4199;font-weight:700}';
root.append(style);const panel=document.createElement('div');panel.className='yb-panel';panel.hidden=true;root.append(panel);
const launch=document.createElement('button');launch.className='yb-launch';launch.textContent='2026 YEARBOOK';root.append(launch);
const close=document.createElement('button');close.className='yb-close';close.textContent='닫기 ×';panel.innerHTML="<header class=\"masthead\"><a class=\"wordmark\" href=\"#\"><span class=\"spark\">✳</span> CRACK YEARBOOK <span class=\"edition\">2026</span></a><span class=\"quiet\">v1.7.2 · 내 기기에서만 집계</span></header>\n<main>\n<section id=\"intro\" class=\"hero\">\n  <div><p class=\"kicker\">MY STORY ARCHIVE</p><h1>2026,<br><em>나의 이야기</em><br>보관소<span class=\"accent\">.</span></h1><p class=\"lead\">새로운 세계에 들어가고, 밤이 깊도록 이야기를 이어 갔던 나의 크랙 기록.</p>\n    <div id=\"scan-options\" class=\"options\">\n      <label class=\"check\"><input id=\"creators\" type=\"checkbox\"> 제작자 정보 추가 조회 <small>선택 · 작품별 상세 API 확인</small></label>\n      <label class=\"check\"><input id=\"crackers\" type=\"checkbox\"> 크래커 사용량도 집계하기 <small>선택 · 더 오래 걸려요</small></label>\n      <label class=\"check\"><input id=\"p-extra\" type=\"checkbox\" checked> 방 프로필로 페소 추정 <small>전체 집계용 · 방당 최대 1회, 처음 3개에서 정보가 없으면 종료</small></label>\n<label class=\"small\" for=\"call-names\">AI 답변 속 이름 빈도 · 선택 사항</label>\n<textarea id=\"call-names\" autocomplete=\"off\" maxlength=\"500\" rows=\"3\" placeholder=\"한유리, 유리, 율&#10;유나\" style=\"display:block;width:100%;padding:12px;border:1px solid var(--line);border-radius:12px;background:white;color:#29243b;font:inherit;resize:vertical\"></textarea>\n<p class=\"small\">페소 순위만 보려면 비워 두세요. AI가 쓴 이름도 세려면 한 줄에 한 사람씩, 대표 이름과 별명을 쉼표로 나눠 입력해 주세요. 회색 예시는 집계되지 않아요. 이름 빈도는 공유 카드와 익명 통계에서 제외돼요.</p>\n<p class=\"small\" role=\"alert\" id=\"call-error\"></p>\n<p class=\"small\">첫 방 완료 후, 이후 10개 방마다 자동 저장합니다. 일시정지와 오류 때도 완료한 방까지 저장해요. 한 탭에서만 실행해 주세요.</p>\n<button class=\"primary\" id=\"resume\">이어하기 · 변경된 방 갱신</button><button class=\"outline\" id=\"resume-skip\">크래커 없이 이어하기</button>\n<button class=\"outline\" id=\"scan\">처음부터 새로 집계 <span>↗</span></button>\n      <div class=\"yb-backup\"><p role=\"status\" id=\"resume-notice\"></p>\n<strong>내 진행 기록</strong>\n<p class=\"small\">이어하기는 저장된 검색 이름과 옵션을 사용해요. 크래커 없이 이어하기는 이번에만 사용량 조회를 건너뛰어요. 새로 시작하면 이 계정의 저장본을 교체합니다. 이어하기 JSON에는 방 제목, ID, 시각, 페소 및 검색 이름, 선택 시 크래커 합계와 거래 구분용 해시가 담겨요. 개인 보관용이며 공유하지 마세요.</p>\n<div class=\"merge-actions\"><button class=\"outline\" id=\"partial\">저장분 결산 보기</button><button class=\"outline\" id=\"backup\">이어하기 JSON 저장</button><button class=\"outline\" id=\"restore\">이어하기 JSON 불러오기</button><button class=\"textbtn\" id=\"forget\">저장본 삭제</button></div>\n<input type=\"file\" accept=\".json,application/json\" id=\"resume-file\" hidden></div>\n<button class=\"outline\" id=\"import-replay\">기존 리캡 JSON 불러오기</button><input type=\"file\" accept=\".json,application/json\" id=\"import-file\" hidden>\n      <button class=\"outline\" id=\"sample\">샘플 미리보기</button>\n      <button class=\"textbtn\" id=\"diagnose\">페르소나 상세 진단 · v1.7.2</button>\n      <p id=\"source-status\" class=\"small\"></p>\n    </div>\n  </div>\n  <div class=\"cover\" aria-hidden=\"true\"><div class=\"cover-top\"><span>STORY ARCHIVE</span><span>✳</span></div><div class=\"cover-orbit\"><i></i><b>✳</b><i></i></div><div class=\"cover-year\">20<br>26<span>!</span></div><div class=\"cover-bottom\">MY YEAR<br>IN STORIES <span>↗</span></div></div>\n</section>\n<section id=\"progress\" class=\"panel progress\" hidden><div><p class=\"kicker\">READING YOUR YEAR</p><h2 id=\"progress-text\">준비 중…</h2><p id=\"progress-detail\" class=\"small\" role=\"status\"></p><p id=\"save-state\" role=\"status\" class=\"small\"></p><div id=\"progress-track\" class=\"track\"><i></i></div><p class=\"small\">집계 중 크랙 탭을 닫거나 새로고침하지 마세요. 원본 메시지는 저장하거나 제3자 서버에 보내지 않습니다.</p></div><button id=\"cancel\" class=\"outline\">저장하고 일시정지</button></section>\n<section id=\"problem\" class=\"panel problem\" hidden><h2>집계 안내</h2><p id=\"error-text\" role=\"alert\"></p><button id=\"retry\" class=\"outline\">처음으로</button><button class=\"outline\" id=\"quick-resume\">이어하기</button><button class=\"outline\" id=\"quick-resume-skip\">크래커 없이 이어하기</button><button class=\"outline\" id=\"quick-partial\">저장분 보기</button><button class=\"outline\" id=\"quick-save\">이어하기 JSON 저장</button></section>\n<section id=\"diagnostic\" class=\"panel\" hidden><p class=\"kicker\">PERSONA · FIELD CHECK</p><h2>페르소나 상세 진단 · v1.7.2</h2><p class=\"lead\" id=\"diagnostic-result\"></p><p id=\"preview-private\" class=\"small\"></p><p class=\"small\">진단은 체크 여부와 관계없이 최근 최대 3개 방의 상세 정보를 조회해요. 이 파일은 방과 사용자 메시지 응답의 필드명과 자료형만 포함해요. 계정 ID, 토큰, 대화 내용, 이름, URL 등의 값은 포함하지 않아요. 보내기 전 파일을 직접 열어 확인해도 돼요.</p><div class=\"diagnostic-actions\"><button id=\"save-diagnostic\" class=\"primary\">구조 진단 JSON 저장</button><button id=\"diagnostic-home\" class=\"outline\">처음으로</button></div></section>\n<div id=\"results\" hidden>\n  <div class=\"result-head\"><div><p class=\"kicker\">STORY ARCHIVE / 2026</p><h2>나의 이야기 기록<span class=\"accent\">.</span></h2><p id=\"report-period\" class=\"small\"></p></div><button id=\"reset\" class=\"outline\">처음으로</button></div>\n  <div id=\"warnings\" class=\"warning\" hidden></div>\n  <div class=\"metrics\">\n    <article class=\"metric primary-metric\"><p>내가 보낸 메시지</p><strong id=\"total\">—</strong><span>TURN(S)</span><div class=\"stamp\">✳</div></article>\n    <article class=\"metric\"><p>대화한 날</p><strong id=\"active\">—</strong><span>DAY(S)</span></article>\n    <article class=\"metric\"><p>대화한 캐릭터 그룹</p><strong id=\"character-count\">—</strong><span id=\"character-unit\">GROUP(S)</span></article>\n  </div>\n  <section class=\"panel peak-panel\"><div><p class=\"kicker\">가장 뜨거웠던 하루</p><h3 id=\"peak-day\">—</h3><p id=\"peak-day-count\" class=\"peak-count\"></p></div><div class=\"peak-stamp\">2026<br>♥</div></section>\n  <div class=\"twocol\" id=\"session-section\">\n    <section class=\"panel\"><div class=\"section-head\"><div><p class=\"kicker\">몰입 기록</p><h3>한 번 시작하면?</h3></div><span class=\"subtle\">SESSION</span></div>\n      <div class=\"stat-grid\"><div><p>한 세션당 중앙값</p><strong id=\"median-turns\">—</strong></div><div><p>1시간 내 최다</p><strong id=\"max-window\">—</strong></div><div><p>가장 길게 이어진 세션</p><strong id=\"longest\">—</strong></div><div><p>자정을 건넌 세션</p><strong id=\"midnight\">—</strong></div></div>\n      <p class=\"small\">메시지 사이 간격이 30분 이상이면 새 세션으로 구분해요. 세션 길이는 첫 메시지와 마지막 메시지의 시간 차이이며 실제 사용 시간은 아니에요.</p>\n    </section>\n    <section class=\"panel\"><div class=\"section-head\"><div><p class=\"kicker\">대화의 온도</p><h3>짧게, 또는 길게.</h3></div><span class=\"subtle\">TURN / SESSION</span></div><div id=\"session-bars\" class=\"distribution\"></div><p class=\"small\">1~5턴, 6~20턴, 21턴 이상 세션의 분포예요.</p><div class=\"night-note\"><strong id=\"night-percentage\">—</strong><div>자정~새벽 6시 이전에 보낸 메시지 비율</div></div></section>\n  </div>\n  <section class=\"panel story-panel\" id=\"origin-section\"><div class=\"section-head\"><div><p class=\"kicker\">이야기의 시작과 이어쓰기</p><h3>새 세계, 오래된 세계.</h3></div><span class=\"subtle\">ROOMS</span></div>\n    <div class=\"story-counts\"><div><strong id=\"new-rooms\">—</strong><p>2026년에 만들어진 방</p></div><div><strong id=\"old-rooms\">—</strong><p>2026년 전에 만들어진 방</p></div><div><strong id=\"unknown-rooms\">—</strong><p>방 생성일 미확인</p></div></div><div class=\"stacked\" id=\"story-stack\"></div><p class=\"small\">올해 메시지를 보낸 방을 방 생성일 기준으로 나눠요. 분기 방도 별도 방입니다.</p>\n  </section>\n  <section class=\"panel character-panel\"><div class=\"section-head\"><div><p class=\"kicker\">나의 최애 기록</p><h3>올해의 캐릭터</h3></div><span class=\"subtle\">TURN / CHARACTER</span></div>\n    <p class=\"small\" id=\"character-note\"></p>\n    <div id=\"character-coverage\" class=\"character-coverage\"></div>\n    <div class=\"merge-tools\">\n      <label class=\"merge-label\">이름 검색<input type=\"search\" id=\"character-search\" placeholder=\"캐릭터 / 작품 이름\"></label>\n      <label class=\"merge-label\">통합 또는 변경할 이름<input type=\"text\" id=\"merge-name\" maxlength=\"90\" placeholder=\"예: 안주한\"></label>\n      <div class=\"merge-actions\"><button class=\"primary\" id=\"merge-selected\" disabled>선택한 그룹 이름 변경/합치기</button><button class=\"outline\" id=\"reset-groups\">원래 그룹으로 초기화</button></div>\n      <p id=\"merge-status\" class=\"small\" role=\"status\"></p>\n    </div>\n    <ol id=\"character-list\" class=\"ranklist character-list\"></ol><p class=\"small\">여러 작품에서 동일 캐릭터를 만났다면 체크 후 이름을 입력해 합쳐 주세요. 선택한 그룹의 턴 수가 합산됩니다.</p>\n  </section>\n  <section class=\"panel creator-panel\"><div class=\"section-head\"><div><p class=\"kicker\">작품 너머의 취향</p><h3>올해의 제작자</h3></div><span class=\"subtle\">TURN / CREATOR</span></div>\n    <p id=\"creator-note\" class=\"small\"></p><div id=\"creator-coverage\" class=\"character-coverage\"></div>\n    <ol id=\"creator-list\" class=\"ranklist\"></ol>\n    <details class=\"creator-details\"><summary>제작자 직접 지정하기</summary><p class=\"small\">작품별로 제작자를 지정해 합산할 수 있어요. 캐릭터 통합과는 별도로 원래 작품 단위로 계산합니다.</p>\n      <div class=\"merge-tools\"><label class=\"merge-label\">작품 이름 검색<input type=\"search\" id=\"creator-search\" placeholder=\"대표 방 / 작품 이름\"></label>\n        <label class=\"merge-label\">기존 제작자 선택<select id=\"creator-target\"><option value=\"\">새 제작자 이름 입력</option></select></label>\n        <label class=\"merge-label\">새 제작자 이름<input id=\"creator-name\" maxlength=\"90\" placeholder=\"예: 329님\"></label>\n        <div class=\"merge-actions\"><button id=\"creator-assign\" class=\"primary\" disabled>선택 작품에 제작자 지정</button><button id=\"creator-clear\" class=\"outline\" disabled>선택 작품의 제작자 해제</button><button id=\"creator-reset\" class=\"outline\">제작자 지정 초기화</button></div>\n        <p id=\"creator-status\" class=\"small\" role=\"status\"></p>\n      </div>\n      <ol id=\"creator-work-list\" class=\"ranklist character-list\"></ol>\n    </details>\n  </section>\n  <section class=\"panel\" id=\"mentions\" hidden><p class=\"kicker\">이름을 불러 줘</p><h3>AI 답변에 등장한 이름</h3><p class=\"small\" id=\"call-summary\"></p><ol id=\"call-list\" class=\"ranklist\"></ol><p class=\"small\">모든 방의 대사와 서술을 함께 세요. 한 답변에 같은 사람의 이름이 여러 번 나와도 답변 수는 한 번만 올라가요. 겹치는 이름은 같은 위치에서 긴 이름을 우선해요. ‘유리창’처럼 다른 단어에 포함된 경우도 세며, {user}로 남은 표시는 이름에 더하지 않아요.</p></section>\n<section class=\"panel persona\"><div class=\"section-head\"><div><p class=\"kicker\">나의 또 다른 이름</p><h3>올해의 페르소나</h3></div><span id=\"persona-badge\" class=\"subtle\">구조 확인 필요</span></div>\n    <p id=\"p-summary\" class=\"small\"></p>\n<p class=\"small\">내가 보낸 1턴을 1회로 세고 같은 이름은 합쳐요. 방 설정은 현재 채팅 프로필 이름으로 과거 사용량을 추정해요. 직접 입력한 항목은 입력값을 우선해요. 중간에 페소를 바꾼 경우 실제와 다를 수 있어요.</p>\n<details id=\"p-edit\"><summary>방별 페소 확인 · 직접 묶기</summary>\n<p class=\"small\">검색 결과에 보이는 항목에만 적용돼요. 비워서 적용하면 분류를 해제해요. 새로고침하면 사라집니다.</p>\n<div class=\"p-tools\"><input id=\"p-filter\" placeholder=\"작품 또는 방 제목 검색\"><label><input type=\"checkbox\" id=\"p-missing\" checked> 미분류만</label><input id=\"p-name\" maxlength=\"60\" placeholder=\"페소 이름\" list=\"p-names\"><datalist id=\"p-names\"></datalist><button class=\"outline\" id=\"p-apply\">검색 결과에 적용</button><button class=\"outline\" id=\"p-undo\" disabled>되돌리기</button></div>\n<div id=\"p-rows\"></div></details>\n<button class=\"textbtn\" id=\"persona-diagnose\">페르소나 상세 진단 · v1.7.2</button>\n<ol id=\"persona-list\" class=\"ranklist\" hidden></ol>\n  </section>\n  <section id=\"cash-section\" class=\"panel cash\" hidden><div><p class=\"kicker\">CRACKERS</p><h3>올해 사용한 크래커</h3><p class=\"small\">조회된 차감 내역을 합산한 추정치 · 결제 금액이 아니에요.</p></div><strong id=\"cash\">—</strong></section>\n  <section class=\"panel share\"><div><p class=\"kicker\">MY YEARBOOK CARD</p><h3>올해를 한 장에.</h3><p class=\"lead\">내 마음에 드는 색으로 이야기 보관증을 꾸며 보세요. 4:5 비율 PNG로 저장할 수 있어요.</p>\n    <label class=\"theme-label\">카드 테마</label>\n    <div class=\"themes\" role=\"group\" aria-label=\"카드 테마\">\n      <button class=\"theme-choice\" data-theme=\"juhan-blue\" aria-pressed=\"true\"><i class=\"swatch juhan-blue\"></i>주한블루</button>\n      <button class=\"theme-choice\" data-theme=\"juyuso-pink\" aria-pressed=\"false\"><i class=\"swatch juyuso-pink\"></i>주유소핑크</button>\n      <button class=\"theme-choice\" data-theme=\"yuri-black\" aria-pressed=\"false\"><i class=\"swatch yuri-black\"></i>유리블랙</button>\n    </div>\n    <label class=\"check\" id=\"share-character-label\" hidden><input type=\"checkbox\" id=\"share-character\"> 최애 캐릭터 이름 표시</label>\n    <label class=\"check\" id=\"share-creator-label\" hidden><input type=\"checkbox\" id=\"share-creator\"> 최애 제작자 이름 표시</label>\n    <label class=\"check\" id=\"share-persona-label\" hidden><input type=\"checkbox\" id=\"share-persona\"> 페르소나 이름 표시</label>\n    <label class=\"check\" id=\"share-cash-label\" hidden><input type=\"checkbox\" id=\"share-cash\"> 크래커 사용량 표시</label>\n    <button id=\"save-png\" class=\"primary\">PNG 저장 <span>↓</span></button><button id=\"result-backup\" class=\"outline\">개인용 이어하기 JSON</button><button id=\"save-json\" class=\"outline\">익명 통계 JSON 저장</button><p class=\"small\">샘플 또는 부분 집계는 이미지에도 표시돼요. 공유 전에 내용을 확인해 주세요.</p></div>\n    <div class=\"share-preview\"><canvas id=\"card\" width=\"1080\" height=\"1350\" aria-label=\"공유용 리캡 이미지 미리보기\"></canvas></div></section>\n</div>\n</main><footer class=\"end\"><span>✳ CRACK YEARBOOK · 2026</span><span>개인 제작 비공식 팬 도구<br>크랙 및 뤼튼과 무관 · 데이터는 내 브라우저에서 처리</span></footer>\n";panel.prepend(close);
launch.onclick=()=>{panel.hidden=false;launch.hidden=true;};close.onclick=()=>{if(running&&!confirm('완료한 방까지 저장하고 닫을까요?'))return;if(running)stop();panel.hidden=true;launch.hidden=false;};
panel.querySelector('.wordmark').addEventListener('click',e=>{e.preventDefault();if(!running)home();});
'use strict';
// Tampermonkey storage holds private checkpoint metadata, never the API response bodies.
// It returns aggregate data only. No request/response bodies are persisted or logged.
const collectYearbook = async function(runId, includeCrackers, mode="report", includeCreators=false, extraPersona=false, names=[],preview=null,imported=null){
  const SITE='https://crack.wrtn.ai', API='https://crack-api.wrtn.ai';
  if(location.origin!==SITE) throw new Error('크랙 탭에서만 실행됩니다.');
  if(scanState.current) throw new Error('이미 이 탭에서 집계 중이에요.');
  const controller=new AbortController(), signal=controller.signal;
  scanState.current={id:runId,controller};
  const year=2026, offset=9*3600000, start=Date.UTC(year,0,1)-offset, end=Date.UTC(year+1,0,1)-offset;
  const cutoff=Math.min(Date.now(),end), days=(end-start)/86400000;
  const daily=Array(days).fill(0), hourly=Array(24).fill(0), issues=[];
  const emptyCounts={missingDates:0,estimatedDates:0,branchExcluded:0,duplicate:0,unknownRole:0};
  const quality={...emptyCounts,failedRooms:0,roomsFound:0,roomsScanned:0};
  const unique=new Set(), times=[];
  let activeRooms=0,roomDateEstimated=0,unknownWorkRooms=0,unknownWorkTurns=0;
  const workStats=new Map();
  const shortLabel=x=>typeof x==="string"&&x.trim()?x.trim().slice(0,120):"";
  const roomOrigins={new:0,continued:0,unknown:0};
  let requests=0, progressText='로그인 확인 중', crackerTotal=null, accountToken;
  const abortCheck=()=>{if(signal.aborted)throw new Error('집계를 중단했어요.')};
  const fail=(message,fatal=false)=>Object.assign(new Error(message),{fatal});
  function currentToken(){
    const part=document.cookie.split(';').map(p=>p.trim()).find(p=>p.startsWith('access_token='));
    if(!part)return '';
    try{return decodeURIComponent(part.slice('access_token='.length));}catch{return '';}
  }
  // Read the site's own session cookie only in memory. Never pass it outside this function,
  // and never use it with a non-Crack API URL.
  accountToken=currentToken();
  let accountId='',checkpoint=null,storeKey='',dirty=false,lastSaved=0,unsaved=0;
  const partial=mode==='partial';
  function flush(){
    if(!dirty||!checkpoint)return;
    checkpoint.savedAt=Date.now();
    const value=JSON.stringify({...checkpoint,entries:[...checkpoint.entries]});
    try{GM_setValue(storeKey,value)}
    catch{throw fail('기기 저장 실패 · 저장 공간과 템퍼몽키 권한을 확인해 주세요.',true)}
    lastSaved=checkpoint.entries.size;unsaved=0;dirty=false;
    progressUpdate({runId,saved:lastSaved,cashSaved:checkpoint.cash?.page});
  }
  function changed(force=false){
    dirty=true;
    if(force||++unsaved>=10||!lastSaved)flush();
  }
  async function verifySession(){
    if(currentToken()===accountToken)return;
    if(!accountId)throw fail('로그인 확인 중 세션이 바뀌었어요. 다시 시도해 주세요.',true);
    accountToken=currentToken();
    try{
      const profile=await read('crack-api/profiles',{},true);
      if(profile?._id!==accountId)throw fail('계정이 변경되어 중단했어요. 원래 계정으로 로그인한 뒤 이어가세요.',true);
    }catch(e){abortCheck();throw Object.assign(fail(e.message||'계정을 재확인하지 못했어요.',true),{session:true,httpStatus:e.httpStatus})}
  }
  let listing=false, listPages=0,roomPages=0,rawRooms=0;
  async function heartbeat(){
    abortCheck();
    try {
      const ack=progressUpdate({runId,text:progressText,requests,listing,listPages,roomPages,...quality});
      if(!ack?.ok)throw 0;
    } catch {controller.abort();abortCheck();}
  }
  function pause(ms){
    return new Promise((resolve,reject)=>{
      if(signal.aborted)return reject(fail('집계를 중단했어요.',true));
      const timer=setTimeout(()=>{signal.removeEventListener('abort',cancel);resolve()},ms);
      function cancel(){clearTimeout(timer);reject(fail('집계를 중단했어요.',true))}
      signal.addEventListener('abort',cancel,{once:true});
    });
  }
  const allowed=/^(crack-api\/profiles|crack-api\/stories\/[A-Za-z0-9_-]{1,180}|crack-gen\/v3\/chats(?:\/[^/]+\/messages|\/[A-Za-z0-9_-]{1,180})?|crack-gen\/chat-folders|crack-cash\/crackers\/history)$/;
  async function read(path, params={},checking=false){
    if(!allowed.test(path))throw fail('허용되지 않은 API 경로',true);
    if(++requests>16000)throw fail('요청 상한에 도달했어요. 불완전한 집계를 표시하지 않고 중단합니다.',true);
    await heartbeat();await pause(300);
    if(checking&&currentToken()!==accountToken)throw fail('세션이 다시 바뀌어 확인을 중단했어요.',true);
    if(!checking)await verifySession();
    const url=new URL('/'+path,API);url.search=new URLSearchParams(params).toString();
    const headers={Accept:'application/json',platform:'web','wrtn-locale':'ko-KR'};
    if(accountToken)headers.Authorization='Bearer '+accountToken;
    const timeout=new AbortController(),forward=()=>timeout.abort();
    const timer=setTimeout(()=>timeout.abort(),25000);signal.addEventListener('abort',forward,{once:true});
    try{
      abortCheck();
      const res=await fetch(url.href,{method:'GET',headers,credentials:'include',cache:'no-store',redirect:'error',signal:timeout.signal});
      if(res.status===401||res.status===403)throw Object.assign(fail('인증 또는 접근 권한 오류 (HTTP '+res.status+') · '+progressText+' · API: '+path.replace(/\/chats\/[^/]+(?=\/messages$|$)/, '/chats/[ID]').replace(/\/stories\/[^/]+$/, '/stories/[ID]')+' · 인증 쿠키: '+(accountToken?'있음':'없음'),true),{httpStatus:res.status});
      if(res.status===429)throw Object.assign(fail('크랙에서 요청을 제한했어요 (HTTP 429). 잠시 쉬고 나중에 다시 실행해 주세요.',true),{httpStatus:429});
      if(!res.ok)throw Object.assign(fail('기록 조회 실패 (HTTP '+res.status+').'),{httpStatus:res.status});
      const json=await res.json();abortCheck();
      if(currentToken()!==accountToken){
        if(checking)throw fail('계정 재확인 중 세션이 바뀌었어요.',true);
        await verifySession();
      }
      return json?.data??json;
    }catch(e){abortCheck();if(e.fatal!==undefined)throw e;if(timeout.signal.aborted)throw fail('응답 대기 25초를 넘겼어요.');throw fail('서버 응답을 읽을 수 없어요. 네트워크 또는 API 변경 가능성이 있어요.')}
    finally{clearTimeout(timer);signal.removeEventListener('abort',forward)}
  }
  function timestamp(record){
    for(const raw of [record?.createdAt,record?.created_at,record?.date]){
      if(typeof raw==='number'&&Number.isFinite(raw)){let t=raw<1e11?raw*1000:raw;if(t>=Date.UTC(2000,0,1)&&t<=Date.UTC(2100,0,1))return {t,exact:true};}
      if(typeof raw==='string'&&raw.trim()){
        // Date-times with no offset are ambiguous; do not assume the browser's timezone.
        if(!/(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw))continue;
        const t=Date.parse(raw);if(Number.isFinite(t))return {t,exact:true};
      }
    }
    for(const id of [record?._id,record?.id,record?.turnId]){
      if(typeof id!=='string')continue;
      if(/^[0-9a-f]{24}$/i.test(id))return {t:parseInt(id.slice(0,8),16)*1000,exact:false};
      if(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-/i.test(id))return {t:parseInt(id.slice(0,13).replace('-',''),16),exact:false};
    }
    return {t:NaN,exact:false}
  }
  const truthy=v=>v===true||v==='true'||v===1;
  const idOf=x=>typeof x==='string'&&x.length>0&&x.length<=180?x:null;
  const personaRows=[], pKeys=new Map(), pNames=new Map();
  let detailCount=0,detailStopped=false;
  function personaOf(obj){
    for(const x of [obj,obj?.metadata,obj?.settings,obj?.chatSettings,obj?.config]){
      if(!x)continue;
      for(const k of ['persona','userPersona','selectedPersona','activePersona','chatProfile']){
        const p=x[k], id=idOf(x[k+'Id']||p?._id||p?.id);
        const name=shortLabel(x[k+'Name']||p?.name||p?.nickname||p?.displayName).slice(0,60);
        if(id||name){
          if(id&&!pKeys.has(id))pKeys.set(id,pKeys.size+1);
          if(id&&name)pNames.set(id,name);
          return {id,name};
        }
      }
    }
    return null;
  }
  // Only explicit creator/author fields attached to a story are candidates.
  // Do not treat a chat user, persona, character name or story title as its creator.
  function creatorOf(story){
    if(!story||typeof story!=='object')return null;
    const candidates=[];
    for(const kind of ['creator','author']){
      const obj=story[kind], nested=obj&&typeof obj==='object'?obj:null;
      const ids=[idOf(story[kind+'Id']),idOf(nested?._id||nested?.id||nested?.userId)].filter(Boolean);
      if(new Set(ids).size>1)return null;
      const name=shortLabel(nested?.nickname||nested?.displayName||nested?.name||story[kind+'Nickname']||story[kind+'Name']);
      if(ids.length||name)candidates.push({id:ids[0]||null,name});
    }
    const ids=[...new Set(candidates.map(c=>c.id).filter(Boolean))];if(ids.length>1)return null;
    const id=ids[0]||null,match=candidates.find(c=>c.id===id&&c.name)||candidates.find(c=>!c.id&&c.name);
    return candidates.length?{id,name:match?.name||''}:null;
  }
  function combineCreator(a,b){
    if(a?.conflict||b?.conflict||a?.id&&b?.id&&a.id!==b.id)return {conflict:true};
    const id=a?.id||b?.id||null,name=(b?.id===id&&b?.name)||(a?.id===id&&a?.name)||(!id&&(b?.name||a?.name))||'';
    return id||name?{id,name}:null;
  }
  async function enumerate(path,key,base,consume){
    const stage=progressText;let cursor;const seen=new Set();
    for(let i=0;i<3000;i++){
      if(listing)progressText=stage+' · '+(i+1)+'쪽 요청 중';
      if(key==='messages')progressText=stage+' · '+(i+1)+'쪽';
      const data=await read(path,cursor?{...base,cursor}:base);
      if(!Array.isArray(data?.[key]))throw fail('크랙 목록 형식이 변경됐어요: '+key);
      await consume(data[key]);
      if(listing){
        listPages++;
        if(key==='chats'){roomPages++;rawRooms+=data[key].length}
        progressText=stage+' · '+(i+1)+'쪽 확인';
        await heartbeat();
      }
      if(data.hasNext===false||(!data.nextCursor&&!data.hasNext))return;
      const next=data.nextCursor;
      if(typeof next!=='string'||!next||seen.has(next))throw fail('페이지를 끝까지 확인할 수 없어요.');
      seen.add(next);cursor=next;
    }
    throw fail('페이지 조회 상한에 도달했어요.');
  }
  function note(text){if(!issues.includes(text))issues.push(text)}
  try{
    const me=await read('crack-api/profiles');
    if(!idOf(me?._id))throw fail('로그인된 계정을 확인하지 못했어요.',true);
    accountId=me._id;
    if(mode==='diagnose'){
      // Shape-only report: no response values, URLs containing IDs, raw bodies,
      // credentials, account identifiers or persona names are copied to the result.
      const result={format:'crack-yearbook/persona-schema-1',version:'1.7.2',samples:[]};
      function schema(rows){
        const types=new Map(), candidate=/persona|profile|speaker|sender|author|participant|player|userCharacter|userAvatar|userProfile|roleplay|character|identity|setting|metadata|config/i;
        const blocked=/token|secret|password|cookie|authorization|email|phone|address|content|prompt|description|biography|body|messageText|dialogue|text/i;
        const basic=/^(?:_?id|name|title|type|role|createdAt|updatedAt|isDefault|nickname|displayName|personaId|personaName|profileId|profileName)$/i;
        const safeKey=k=>/^[_a-zA-Z][_a-zA-Z0-9]{0,44}$/.test(k)&&!blocked.test(k)&&!/[0-9a-f]{16,}/i.test(k);
        function walk(value,path='',depth=0,inCandidate=false){
          if(depth>3||!value||typeof value!=='object')return;
          if(Array.isArray(value)){for(const el of value.slice(0,2))walk(el,path+'[]',depth+1,inCandidate);return}
          for(const [k,v] of Object.entries(value)){
            if(!safeKey(k)||path&&!(candidate.test(k)||basic.test(k)||inCandidate&&basic.test(k)))continue;
            const key=path?path+'.'+k:k, kind=v===null?'null':Array.isArray(v)?'array':typeof v;
            if(!types.has(key))types.set(key,new Set());types.get(key).add(kind);
            if(candidate.test(k)&&['object','array'].includes(kind))walk(v,key,depth+1,true);
          }
        }
        for(const row of rows.slice(0,12))walk(row);
        return [...types].sort(([a],[b])=>a.localeCompare(b)).slice(0,250).map(([field,kinds])=>({field,types:[...kinds].sort()}));
      }
      progressText='페르소나 필드 구조 확인 중';
      const list=await read('crack-gen/v3/chats',{limit:12});
      if(!Array.isArray(list?.chats))throw fail('채팅방 목록 구조를 확인하지 못했어요.');
      result.samples.push({source:'채팅방 목록',records:Math.min(list.chats.length,12),fields:schema(list.chats)});
      const check=result.detail={attempted:0,matched:0,skipped:0,mismatch:0,found:0,http:0,failed:false};
      let count=0,errors=0;
      result.listFound=list.chats.slice(0,12).filter(c=>personaOf(c)).length;
      result.messageFound=0;
      for(const c of list.chats.slice(0,3)){
        const id=idOf(c?._id);if(!id)continue;
        try{
          const data=await read('crack-gen/v3/chats/'+encodeURIComponent(id)+'/messages',{limit:12});
          if(!Array.isArray(data?.messages)){errors++;continue}
          const rows=data.messages.filter(m=>String(m?.role||'').toLowerCase()==='user');
          result.messageFound+=rows.filter(m=>personaOf(m)).length;
          result.samples.push({source:'최근 채팅방 '+(++count)+'의 사용자 메시지',records:Math.min(rows.length,12),fields:schema(rows)});
        }catch(e){if(e.fatal)throw e;abortCheck();errors++}
      }
      for(const c of list.chats.slice(0,3)){
        const id=idOf(c?._id);
        if(!id||!/^[A-Za-z0-9_-]{1,180}$/.test(id)){check.skipped++;continue}
        progressText='방 상세 진단 · '+(++check.attempted)+'번째 방';
        try{
          const data=await read('crack-gen/v3/chats/'+id);
          const chat=data?.chat??data;
          result.samples.push({source:'방 상세 '+check.attempted,records:1,fields:schema([chat])});
          if(data?.chat)result.samples.push({source:'방 상세 상위 구조 '+check.attempted,records:1,fields:schema([data])});
          if((chat?._id||chat?.id)!==id){check.mismatch++;continue}
          check.matched++;
          const profile=personaOf(chat)||personaOf(data);
          if(profile){
            check.found++;
            if(preview)preview.push(profile.name||'이름 없이 ID만 확인');
          }
        }catch(e){
          abortCheck();if(e.fatal&&!e.httpStatus)throw e;
          check.failed=true;check.http=e.httpStatus||0;errors++;break;
        }
      }
      if(check.http===429){
        if(currentToken()!==accountToken)throw fail('계정 변경으로 중단했어요.',true);
        result.readFailures=errors;return result;
      }
      result.readFailures=errors;
      if((await read('crack-api/profiles'))?._id!==me._id)throw fail('계정이 변경되어 중단했어요.',true);
      return result;
    }
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('yearbook-2026:'+accountId));
    const ownerTag=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
    storeKey='yearbook-v1:'+ownerTag;
    const raw=GM_getValue(storeKey,'');
    if(mode==='forget'){
      if(raw&&confirm('현재 계정의 이어하기 저장본을 삭제할까요?'))GM_deleteValue(storeKey);
      return {notice:GM_getValue(storeKey,'')?'삭제를 취소했어요.':'기기 저장본이 없어요.'};
    }
    if(mode==='restore'){
      const restored=unpack(imported,ownerTag);
      if(raw&&!confirm('현재 계정의 기기 저장본을 불러온 파일로 교체할까요?'))return {notice:'불러오기를 취소했어요.'};
      GM_setValue(storeKey,JSON.stringify(imported));
      return {notice:restored.entries.size+'개 방을 불러왔어요. 이어하기 또는 저장분 결산 보기를 선택하세요.'};
    }
    if(mode==='report'){
      if(raw&&!confirm('기존 저장본을 교체하고 새로 시작할까요? 진행 기록을 유지하려면 취소 후 이어하기를 누르세요.'))return {notice:'기존 저장본을 유지했어요.'};
      checkpoint={format:'crack-yearbook/resume-1',year,ownerTag,names,includeCrackers,includeCreators,extraPersona,entries:new Map(),found:0,through:cutoff};
    }else{
      if(!raw)throw fail('이 계정의 저장본이 없어요. 처음부터 새로 집계하거나 이어하기 JSON을 불러오세요.',true);
      checkpoint=unpack(JSON.parse(raw),ownerTag);
      if(mode==='backup')return {backup:raw};
      ({names,includeCrackers,includeCreators,extraPersona}=checkpoint);
      if(mode==='skipCash')includeCrackers=false;
      lastSaved=checkpoint.entries.size;
      if(partial){includeCrackers=false;includeCreators=false;note('저장된 방만 표시해요. 추가 조회와 편집은 일부 반영되지 않을 수 있어요.')}
    }
    scanState.current.flush=flush;
    const rooms=new Map(), folders=new Set();
    const recordRooms=rows=>{
      for(const c of rows){
        const id=idOf(c?._id);if(!id){note('ID 없는 채팅방 제외');continue;}
        const old=rooms.get(id);
        rooms.set(id,{stamp:JSON.stringify([c.messagedAt||null,c.updatedAt||null]),persona:personaOf(c)||old?.persona,branch:truthy(c.isCreatedFromBranch)||old?.branch,born:c.createdAt||old?.born,workId:idOf(c.story?._id||c.storyId)||old?.workId,workName:shortLabel(c.story?.name||c.story?.title)||old?.workName,creator:combineCreator(old?.creator,creatorOf(c.story)),roomTitle:shortLabel(c.title)||old?.roomTitle});
      }
      quality.roomsFound=rooms.size;
    };
    if(partial){
      for(const [id,v] of checkpoint.entries)rooms.set(id,v.room);
    }else{
    listing=true;progressText='채팅방 목록';
    // List all accessible rooms; don't assume latest-message ordering or skip early pages.
    await enumerate('crack-gen/v3/chats','chats',{limit:40},recordRooms);
    try{
      progressText='보관함 확인 중';
      await enumerate('crack-gen/chat-folders','folders',{limit:40},rows=>{for(const f of rows){const id=idOf(f?._id);if(id)folders.add(id);else note('ID 없는 보관함 제외')}});
    }catch(e){if(e.fatal)throw e;abortCheck();note('보관함 목록이 일부 누락됐을 수 있어요.')}
    let folderNum=0;
    for(const folderId of folders){
      progressText='보관함 '+(++folderNum)+' / '+folders.size;
      try{await enumerate('crack-gen/v3/chats','chats',{limit:40,folderId},recordRooms)}
      catch(e){if(e.fatal)throw e;abortCheck();note('일부 보관함을 읽지 못했어요.')}
    }
    if(!rooms.size){
      const why=rawRooms?'응답 '+rawRooms+'건에서 방 ID를 확인하지 못했어요.':issues.length?'일부 보관함을 읽지 못했고 확인된 방이 없어요.':'일반 목록과 보관함에 조회된 방이 없어요. 크랙에서 채팅 기록이 보이는 계정인지 확인해 주세요.';
      throw fail(why+' 기존 저장본은 그대로 두었어요.',true);
    }
    listing=false;
    checkpoint.found=rooms.size;checkpoint.through=cutoff;
    if(!issues.length)for(const id of checkpoint.entries.keys())if(!rooms.has(id))checkpoint.entries.delete(id);
    }
    quality.roomsFound=partial?checkpoint.found:rooms.size;
    quality.reused=0;
    progressText=partial?'저장분 계산 중':'채팅방 목록 확인 완료';
    await heartbeat();
    const owners=new Map(),groupsByName=[];
    for(const entry of names){
      const aliases=Array.isArray(entry)?entry:[entry];
      const group={name:aliases[0],hits:0,replies:0,aliases};
      groupsByName.push(group);
      for(const alias of aliases)owners.set(alias,group);
    }
    const terms=[...owners.keys()].sort((a,b)=>b.length-a.length);
    const counts=new Map(terms.map(name=>[name,{name,hits:0,replies:0}]));
    const matcher=terms.length?new RegExp(terms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu'):null;
    const mentions=matcher?{rows:[...counts.values()],groups:groupsByName,checked:0,unread:0,placeholders:0}:null;
    const replySeen=new Set();
    function replyText(m){
      for(const v of [m.content,m.text,m.message,m.body,m.contents,m.answer]){
        if(typeof v==='string'&&v.trim())return v;
        if(typeof v?.text==='string'&&v.text.trim())return v.text;
        if(Array.isArray(v)){
          const t=v.map(x=>typeof x==='string'?x:typeof x?.text==='string'?x.text:typeof x?.content==='string'?x.content:'').join('\n');
          if(t.trim())return t;
        }
      }
      return '';
    }
    let roomIndex=0;
    for(const [roomId,room] of rooms){
      progressText='채팅방 '+(++roomIndex)+' / '+rooms.size+' · 올해의 메시지 집계';
      const bornDate=timestamp({_id:roomId,createdAt:room.born}),born=bornDate.t;
      let replies=[],pending=[];const roomSeen=new Set();
      const old=checkpoint.entries.get(roomId);
      const reuse=old&&(partial||room.stamp!=='[null,null]'&&room.stamp===old.room.stamp&&old.room.born===room.born&&!!old.room.branch===!!room.branch);
      const before={...quality};
      let branch=room.branch, roomIncomplete=false;
      if(reuse){
        pending=old.pending;replies=old.replies;branch=old.branch;
        for(const k of ['unknownRole','duplicate','missingDates'])quality[k]+=old.delta[k];
        quality.reused++;
        if(roomIndex%20===0){await heartbeat();await pause(1)}
      }else try{
        await enumerate('crack-gen/v3/chats/'+encodeURIComponent(roomId)+'/messages','messages',{limit:100},rows=>{
          for(const msg of rows){
            const owner=idOf(msg?.chatId);
            if(owner&&owner!==roomId)branch=true;
            const role=String(msg?.role||'').toLowerCase();
            if(matcher&&['assistant','ai','bot','character','model'].includes(role)&&!truthy(msg.isPrologue)){
              const {t}=timestamp(msg);
              if(t>=start&&t<cutoff&&(!owner||owner===roomId)){
                const text=replyText(msg).normalize('NFC'), hits=new Map();
                let placeholders=0;
                const cleaned=text.replace(/\{\{?\s*user\s*\}\}?/gi,()=>{placeholders++;return '\n'});
                for(const [name] of cleaned.matchAll(matcher))hits.set(name,(hits.get(name)||0)+1);
                replies.push({t,owner,key:idOf(msg._id||msg.id||msg.turnId),hits,placeholders,read:!!text});
              }
            }
            if(role!=='user'){
              if(!msg?.role)quality.unknownRole++;
              continue;
            }
            if(truthy(msg.isPrologue))continue;
            const key=idOf(msg.turnId||msg._id||msg.id);
            if(key&&roomSeen.has(key)){quality.duplicate++;continue}
            if(key)roomSeen.add(key);
            const date=timestamp(msg);
            if(!Number.isFinite(date.t)){quality.missingDates++;continue}
            if(date.t<start||date.t>=cutoff)continue;
            // Keep only metadata while observing all pages (a branch may be detected later).
            pending.push({persona:personaOf(msg),key,owner,t:date.t,exact:date.exact});
          }
        });
      }catch(e){if(e.fatal)throw e;abortCheck();roomIncomplete=true;quality.failedRooms++}
      if(!roomIncomplete)quality.roomsScanned++;
      else {
        if(quality.failedRooms>=5)throw fail('방 5개를 읽지 못해 멈췄어요. 잠시 후 이어가세요.',true);
        continue;
      }
      if(!reuse){
        const delta={};for(const k of ['unknownRole','duplicate','missingDates'])delta[k]=quality[k]-before[k];
        checkpoint.entries.set(roomId,{room,branch:!!branch,delta,pending,replies:replies.map(x=>({...x,hits:[...x.hits]}))});
        changed();
      }
      for(const x of replies){
        if(branch&&(x.owner!==roomId||Number.isFinite(born)&&x.t<born))continue;
        if(x.key&&replySeen.has(x.key))continue;
        if(x.key)replySeen.add(x.key);
        if(!x.read){mentions.unread++;continue}
        mentions.checked++;mentions.placeholders+=x.placeholders;
        const touched=new Set();
        for(const [name,n] of x.hits){
          const row=counts.get(name);row.hits+=n;row.replies++;
          const group=owners.get(name);group.hits+=n;touched.add(group);
        }
        for(const group of touched)group.replies++;
      }
      const parts=new Map();let total=0;
      for(const item of pending){
        if(item.owner&&item.owner!==roomId){quality.branchExcluded++;continue}
        if(branch){
          if(Number.isFinite(born)&&item.t<born){quality.branchExcluded++;continue}
          // When ownership is missing, branch copies cannot safely be distinguished.
          if(item.owner!==roomId){quality.branchExcluded++;continue}
        }
        // Missing IDs are not merged; repeated stable turn IDs across rooms are counted once.
        if(item.key&&unique.has(item.key)){quality.duplicate++;continue}
        if(item.key)unique.add(item.key);
        if(!item.exact)quality.estimatedDates++;
        const d=Math.floor((item.t-start)/86400000),h=Math.floor((item.t-start)/3600000)%24;
        const p=item.persona, pk=JSON.stringify([p?.id,p?.name]);
        if(!parts.has(pk))parts.set(pk,{p,count:0});
        parts.get(pk).count++;
        daily[d]++;hourly[h]++;total++;times.push(item.t);
      }
      if(total){
        if(!Number.isFinite(born))roomOrigins.unknown++;else if(born>=start&&born<cutoff)roomOrigins.new++;else if(born<start)roomOrigins.continued++;else roomOrigins.unknown++;
        for(const {p,count} of parts.values())personaRows.push({room:activeRooms+1,title:[room.workName,room.roomTitle].filter(Boolean).join(' · '),count,ref:p||room.persona,source:p?'메시지':room.persona?'방 설정':'미확인',roomId});
        activeRooms++;if(Number.isFinite(born)&&!bornDate.exact)roomDateEstimated++;
        if(room.workId){
          const w=workStats.get(room.workId)||{name:'',source:'room',best:0,turns:0,rooms:0};
          if(room.workName){w.name=room.workName;w.source='story'}
          if(w.source!=='story'&&room.roomTitle&&total>w.best){w.name=room.roomTitle;w.source='room';w.best=total}
          w.creator=combineCreator(w.creator,room.creator);w.turns+=total;w.rooms++;workStats.set(room.workId,w);
        }else{unknownWorkRooms++;unknownWorkTurns+=total}
      }
  
    }
    if(!partial)flush();
    if(roomDateEstimated)note('일부 채팅방 생성일은 방 ID의 생성 시간으로 추정했어요.');
    if(quality.failedRooms)note(quality.failedRooms+'개 채팅방 조회 실패: 해당 방의 전체 기록을 제외했어요.');
    if(quality.missingDates)note('날짜를 확인할 수 없는 메시지는 제외했어요.');
    if(quality.estimatedDates)note('일부 날짜는 메시지 ID에서 추정했어요.');
    if(quality.branchExcluded)note('분기 복사본 또는 소유권 불명 메시지를 보수적으로 제외했어요.');
    if(quality.unknownRole)note('메시지 역할이 불명확한 항목을 제외했어요.');
    progressText='계정과 집계 결과 확인 중';
    if(!partial&&(await read('crack-api/profiles'))?._id!==me._id)throw fail('계정이 변경되어 집계를 중단했어요.',true);
    const creatorLookup={requested:!!includeCreators,queries:0,failed:0,stopped:false};
    if(includeCreators){
      const missing=[...workStats.entries()].filter(([id,w])=>!w.creator?.id||!w.creator?.name);
      // Only fetch metadata for stories actually represented in this year's chat.
      // No comments, account directories, or unrelated works are fetched.
      let consecutiveErrors=0;
      for(const [id,w] of missing){
        if(creatorLookup.queries>=300){creatorLookup.stopped=true;break}
        if(!/^[A-Za-z0-9_-]{1,180}$/.test(id)){creatorLookup.failed++;continue}
        progressText='제작자 정보 확인 · '+(creatorLookup.queries+1)+' / '+Math.min(missing.length,300)+'작품';
        creatorLookup.queries++;
        try{
          const response=await read('crack-api/stories/'+id);
          const story=response?.story??response;
          if(!story||idOf(story._id||story.id)!==id){creatorLookup.failed++;consecutiveErrors++;if(consecutiveErrors>=5){creatorLookup.stopped=true;break}continue}
          w.creator=combineCreator(w.creator,creatorOf(story));
          const workName=shortLabel(story.name||story.title);if(workName){w.name=workName;w.source='story'}
          consecutiveErrors=0;
        }catch(e){
          abortCheck();creatorLookup.failed++;
          // Core totals were already verified. Stop extra requests rather than
          // retrying a denied or rate-limited creator endpoint.
          if(e.session||currentToken()!==accountToken)throw e;
          if(e.httpStatus===401||e.httpStatus===403||e.httpStatus===429){creatorLookup.denied=true;creatorLookup.stopped=true;break}
          if(e.fatal)throw e;
          if(++consecutiveErrors>=5){creatorLookup.stopped=true;break}
        }
      }
    }
    await verifySession();
    let hits=0,detailDenied=false;
    for(const row of personaRows){
      const record=checkpoint.entries.get(row.roomId);
      if(!row.ref&&record?.profile&&extraPersona){row.ref=record.profile;row.source='방 설정';hits++}
      if(!partial&&!row.ref&&extraPersona&&!detailStopped&&!creatorLookup.denied&&/^[A-Za-z0-9_-]{1,180}$/.test(row.roomId)){
        progressText='페르소나 방 설정 확인 · '+(++detailCount)+'번째 방';
        try{
          const data=await read('crack-gen/v3/chats/'+row.roomId);
          const chat=data?.chat??data;
          if((chat?._id||chat?.id)===row.roomId){
            row.ref=personaOf(chat)||personaOf(data);
            if(row.ref){hits++;row.source='방 설정';record.profile=row.ref;changed()}
          }
          if(!hits&&detailCount>=3)detailStopped=true;
        }catch(e){
          abortCheck();if(e.session||currentToken()!==accountToken||e.fatal&&!e.httpStatus)throw e;
          detailDenied=[401,403,429].includes(e.httpStatus);detailStopped=true;
        }
      }
      delete row.roomId;
    }
    for(const row of personaRows){
      const p=row.ref;
      if(p?.id&&!pKeys.has(p.id))pKeys.set(p.id,pKeys.size+1);
      row.name=p?.name||pNames.get(p?.id)||(p?.id?'이름 미확인 페소 #'+pKeys.get(p.id):'');
      delete row.ref;
    }
    await verifySession();
    // Finish and save room metadata before the optional, potentially long history scan.
    if(!partial)flush();
    if(includeCrackers&&(creatorLookup.denied||detailDenied)){
      note('추가 조회가 중단되어 크래커 사용량은 건너뛰었어요.');
    }else if(includeCrackers){
      const hash=async value=>{
        const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ownerTag+JSON.stringify(value)));
        return Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,'0')).join('');
      };
      async function history(page,checking=false){
        progressText=(checking?'크래커 저장 위치 확인 ':'크래커 사용 내역 ')+page+'쪽';
        const data=await read('crack-cash/crackers/history',{limit:20,type:'all',page});
        const rows=Array.isArray(data)?data:data?.items??data?.histories;
        if(!Array.isArray(rows))throw fail('크래커 목록 형식이 달라졌어요.');
        const keys=await Promise.all(rows.map(r=>{
          const id=r._id||r.id||r.historyId||r.transactionId;
          return id?hash(id):null;
        }));
        const end=data.hasNext===false||rows.length<20;
        const signature=await hash([end,keys,rows.map(r=>[timestamp(r).t,r.isConsumed,r.product,r.balance?.total,r.crackerQuantity,r.quantity,r.amount,r.type,r.consumedType,r.transactionType,r.title])]);
        return {rows,keys,signature,end};
      }
      try{
        let state=checkpoint.cash;
        const first=await history(1,!!state);
        if(state){
          const last=state.first===first.signature?(state.page===1?first:await history(state.page,true)):null;
          if(!last||last.signature!==state.last){
            state=null;delete checkpoint.cash;dirty=true;
            progressUpdate({runId,saved:lastSaved});
          }
        }
        if(!state)state={page:0,first:first.signature,last:'',seen:[],marks:[],total:0,missing:0,done:false};
        const seen=new Set(state.seen),marks=new Set(state.marks);
        for(let page=state.page+1;!state.done&&page<=10000;page++){
          const {rows,keys:pageKeys,signature,end}=page===1?first:await history(page);
          const mark=await hash(pageKeys);
          if(rows.length&&pageKeys.every(Boolean)&&marks.has(mark))throw fail('크래커 페이지 중복');
          let total=state.total,missing=state.missing;
          const added=[];
          for(let i=0;i<rows.length;i++){
            const r=rows[i],k=pageKeys[i];
            if(k&&seen.has(k))continue;if(k){seen.add(k);added.push(k)}
            const {t}=timestamp(r);
            if(!Number.isFinite(t)){missing++;continue}
            if(t<start||t>=cutoff||r.isConsumed===false||r.isConsumed==='false')continue;
            if(r.product&&!/cracker/i.test(String(r.product)))continue;
            const amount=r.balance?.total??r.crackerQuantity??r.quantity??r.amount;
            const value=amount==null?NaN:Number(String(amount).replaceAll(',',''));
            const consumed=truthy(r.isConsumed)||value<0||/consum|usage|used|차감|사용|소모/i.test([r.consumedType,r.type,r.transactionType,r.title].join(' '));
            if(!consumed)continue;
            if(!Number.isFinite(value)){missing++;continue}
            total+=Math.abs(value);
          }

          state.seen.push(...added);
          if(rows.length&&pageKeys.every(Boolean)){marks.add(mark);state.marks.push(mark)}
          Object.assign(state,{page,last:signature,total,missing,done:end});
          checkpoint.cash=state;dirty=true;
          if(page===1||page%50===0||end)flush();
        }
        if(!state.done||state.missing)note('크래커 내역 일부를 확인할 수 없어 사용량을 표시하지 않아요.');
        else crackerTotal=state.total;
      }catch(e){
        abortCheck();
        if(e.fatal)throw e;
        note('크래커 내역 조회 실패 · 저장한 쪽까지 보존하고 사용량은 제외했어요.');
      }
    }
    // Session = consecutive eligible user messages with gaps strictly below 30 minutes.
    // Compute after all rooms so switching rooms does not artificially create extra sessions.
    times.sort((a,b)=>a-b);const lengths=[],spans=[];
    let crossedMidnight=0,maxWindow=0,front=0,blockStart=0;
    function finish(last){
      if(last<blockStart)return;
      lengths.push(last-blockStart+1);spans.push(Math.round((times[last]-times[blockStart])/60000));
      if(Math.floor((times[last]+offset)/86400000)>Math.floor((times[blockStart]+offset)/86400000))crossedMidnight++;
    }
    for(let i=0;i<times.length;i++){
      while(times[i]-times[front]>=3600000)front++;
      maxWindow=Math.max(maxWindow,i-front+1);
      if(i&&times[i]-times[i-1]>=30*60000){finish(i-1);blockStart=i}
    }
    if(times.length)finish(times.length-1);
    const median=a=>{if(!a.length)return 0;const sorted=[...a].sort((x,y)=>x-y),mid=Math.floor(sorted.length/2);return Math.round((sorted[mid]+sorted[(sorted.length-1)>>1])/2*10)/10};
    const rhythm={sessions:lengths.length,medianTurns:median(lengths),longestMinutes:spans.reduce((a,b)=>Math.max(a,b),0),maxWindow,crossedMidnight,distribution:[lengths.filter(n=>n<=5).length,lengths.filter(n=>n>=6&&n<=20).length,lengths.filter(n=>n>20).length],nightTurns:hourly.slice(0,6).reduce((a,b)=>a+b,0)};
    // No per-message timestamps are included in the result.
    times.length=0;
    const creatorIDs=new Map(),creatorNames=new Map();
    for(const w of workStats.values())if(w.creator?.id&&!w.creator.conflict){
      const id=w.creator.id;if(!creatorIDs.has(id))creatorIDs.set(id,creatorIDs.size+1);
      if(w.creator.name&&!creatorNames.has(id))creatorNames.set(id,w.creator.name);
    }
    const characters={groups:[...workStats.values()].map((w,i)=>{
      const id=w.creator?.id,k=creatorIDs.get(id);
      return {key:i+1,name:w.name||'이름 미확인 작품 '+(i+1),source:w.source,turns:w.turns,rooms:w.rooms,...(k?{creator:{key:k,name:creatorNames.get(id)||'이름 미확인 제작자 '+k}}:w.creator?.name&&!w.creator.conflict?{creatorHint:w.creator.name}:{})}
    }),unknownRooms:unknownWorkRooms,unknownTurns:unknownWorkTurns};
    if(!partial){checkpoint.finished=!quality.failedRooms;changed(true)}
    return {format:'crack-yearbook/3',year,generatedAt:new Date().toISOString(),through:new Date(checkpoint.through).toISOString(),daily,hourly,roomCount:activeRooms,crackerTotal,quality,issues,rhythm,roomOrigins,characters,creatorLookup,mentions,personaRows,detailCount,detailStopped};
  }catch(e){
    let reason=signal.aborted?'일시정지했어요.':e?.message||'집계에 실패했어요.';
    try{flush()}catch{reason+=' 최근 저장에 실패했어요.'}
    if(checkpoint?.entries.size&&!reason.includes('계정이 변경')&&!reason.includes('계정 변경')&&mode!=='partial'){
      scanState.emergency=()=>JSON.stringify({...checkpoint,entries:[...checkpoint.entries]});
    }
    if(listing)reason+=' · '+progressText+' · 발견 '+quality.roomsFound+'개 · 요청 '+requests+'회';
    if(e.httpStatus===401)reason+=' · 크랙에서 원래 계정의 로그인을 확인한 후 이어가세요.';
    if(checkpoint&&progressText.startsWith('크래커')){
      reason+=' · 크래커 '+(checkpoint.cash?.page||0)+'쪽까지 처리했어요. 사용량이 필요 없으면 크래커 없이 이어하기를 누르세요.';
    }
    if(checkpoint&&!listing)reason+=' · 기기에 저장된 방 '+lastSaved+'개. 완료하지 못한 방은 이어할 때 다시 읽어요.';
    throw new Error(reason);
  }
  finally{accountToken='';delete scanState.current;}
};

'use strict';
// Decode the uploaded, aggregate-only Replay export locally. Image URLs, nickname,
// tags, persona values and all other fields are ignored. No network requests.
const parseReplay=function(r){
  if(r?.format!=='crack-replay/1'||r.year!==2026||!Array.isArray(r.rooms)||r.rooms.length>100000)throw Error('2026년 리캡 JSON (crack-replay/1)만 불러올 수 있어요.');
  const year=2026,daily=Array(365).fill(0),hourly=Array(24).fill(0),groups=new Map(),personaRows=[];
  let maxSlot=-1,activeRooms=0,unknownRooms=0,unknownTurns=0,total=0;
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  for(const room of r.rooms){
    if(!room||!Array.isArray(room.slots)||room.slots.length>8760)throw Error('채팅방 시간대 통계가 올바르지 않아요.');
    const seen=new Set();let turns=0;
    for(const pair of room.slots){
      if(!Array.isArray(pair)||pair.length!==2||!count(pair[0])||pair[0]>=8760||!count(pair[1])||seen.has(pair[0]))throw Error('시간대 집계 형식이 올바르지 않아요.');
      const [slot,n]=pair;seen.add(slot);if(!n)continue;turns+=n;total+=n;
      if(!Number.isSafeInteger(total))throw Error('집계 수치가 너무 커요.');
      daily[Math.floor(slot/24)]+=n;hourly[slot%24]+=n;maxSlot=Math.max(slot,maxSlot);
    }
    if(!turns)continue;activeRooms++;
    personaRows.push({room:activeRooms,title:typeof room.title==='string'?room.title.slice(0,120):'',count:turns,source:'미확인',name:''});
    const work=room.work,valid=(Number.isSafeInteger(work)&&work>=0)||(typeof work==='string'&&work.length>0&&work.length<=120);
    if(!valid){unknownRooms++;unknownTurns+=turns;continue}
    const key=typeof work+':'+String(work),g=groups.get(key)||{name:'',best:-1,turns:0,rooms:0,source:'room'};
    if(typeof room.title==='string'&&room.title.trim()&&turns>g.best){g.name=room.title.trim().slice(0,120);g.best=turns}
    g.turns+=turns;g.rooms++;groups.set(key,g);
  }
  const last=Date.UTC(2026,0,1)-9*3600000+Math.max(0,maxSlot)*3600000;
  return {
    format:'crack-yearbook/3',year,personaRows,imported:true,through:new Date(last).toISOString(),daily,hourly,roomCount:activeRooms,
    rhythm:null,roomOrigins:null,
    characters:{groups:[...groups.values()].map((g,i)=>({key:i+1,name:g.name||'이름 미확인 작품 '+(i+1),source:'room',turns:g.turns,rooms:g.rooms})),unknownRooms,unknownTurns},
    crackerTotal:count(r.total)?r.total:null,issues:[],
    originalNoticeCount:Array.isArray(r.issues)?r.issues.length:0,
    sourceNoExactTimestamps:true
  };
};

'use strict';
const $=id=>root.getElementById(id), nf=new Intl.NumberFormat('ko-KR'), fmt=n=>nf.format(n);
const year=2026;
let report=null,demo=false,running=false,runId=null,diagnostic=null,theme='juhan-blue',characterGroups=[],selectedGroups=new Set(),nextGroupKey=1,creatorAssignments=new Map(),creatorSelected=new Set();
const show=(id,yes=true)=>{$(id).hidden=!yes};
const set=(id,value)=>{$(id).textContent=value};
const dateAt=i=>new Date(Date.UTC(year,0,i+1));
const dateLabel=i=>i<0?'—':(dateAt(i).getUTCMonth()+1)+'월 '+dateAt(i).getUTCDate()+'일';
const sum=a=>a.reduce((a,b)=>a+b,0);
const best=a=>a.some(x=>x>0)?a.indexOf(Math.max(...a)):-1;
const cleanNumber=x=>Number.isSafeInteger(x)&&x>=0;
const palette={
  'juhan-blue':{name:'JUHAN BLUE',bg:'#e6eff9',paper:'#fffaf0',ink:'#213d60',accent:'#2d6ca8',head:'#a7cef2',soft:'#dcecf9',second:'#f5dfb5',line:'#b5cde4',stripe:'#5c98d4',paw:'#2d6ca8',spark:'#d19e54'},
  'juyuso-pink':{name:'JUYUSO PINK',bg:'#f9e6ed',paper:'#fff8f6',ink:'#5b304b',accent:'#ad497b',head:'#f6b6d0',soft:'#fbe0eb',second:'#c7def9',line:'#ddabc2',stripe:'#d46a9b',paw:'#ad497b',spark:'#3977b7'},
  'yuri-black':{name:'YURI BLACK',bg:'#10141e',paper:'#202735',ink:'#f1f5ff',accent:'#a0c9f8',head:'#2b354a',soft:'#303d52',second:'#264c77',line:'#57667b',stripe:'#83b2e7',paw:'#a0c9f8',spark:'#d8e5fa'}
};
function sampleReport(){
  let state=2026;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const daily=Array.from({length:365},(_,i)=>i>352||rand()<.34?0:Math.floor(rand()*120*(i>170?1.45:.65))+1);
  daily[279]=318;const total=sum(daily);
  const weights=Array.from({length:24},(_,i)=>i<3?7:i<8?1:i<14?4:i<19?6:i<22?12:18);
  const hourly=weights.map(w=>Math.floor(total*w/sum(weights)));hourly[23]+=total-sum(hourly);
  return {format:'crack-yearbook/3',year,generatedAt:'2026-12-19T12:00:00Z',through:'2026-12-19T12:00:00Z',daily,hourly,roomCount:21,workCount:16,
    rhythm:{sessions:542,medianTurns:14,longestMinutes:381,maxWindow:138,crossedMidnight:29,distribution:[174,211,157],nightTurns:sum(hourly.slice(0,6))},
    roomOrigins:{new:13,continued:7,unknown:1},
    characters:{groups:[{key:1,name:'겨울의 동거인',turns:5000,rooms:8,source:'story',creator:{key:1,name:'별자리 공방 (샘플)'}},{key:2,name:'겨울의 동거인 – 다른 세계',turns:2300,rooms:4,source:'story',creator:{key:1,name:'별자리 공방 (샘플)'}},{key:3,name:'별빛 아래 약속',turns:3400,rooms:3,source:'story',creator:{key:2,name:'푸른 편지 (샘플)'}},{key:4,name:'낯선 도시의 편지',turns:total-10700,rooms:6,source:'story'}],unknownRooms:0,unknownTurns:0},personaSample:[{name:'꿈꾸는 여행자',count:7800},{name:'겨울의 기록자',count:4400},{name:'낯선 손님',count:total-12200}],crackerTotal:57640,quality:{roomsScanned:21,roomsFound:21},issues:[],sample:true};
}
function validReport(r){
  const z=r?.rhythm,o=r?.roomOrigins,c=r?.characters;
  if(!(r?.format==='crack-yearbook/3'&&r.year===year&&r.daily?.length===365&&r.hourly?.length===24&&r.daily.every(cleanNumber)&&r.hourly.every(cleanNumber)&&sum(r.daily)===sum(r.hourly)&&cleanNumber(r.roomCount)&&Array.isArray(r.issues)&&Number.isFinite(Date.parse(r.through))))return false;
  if(!(c&&Array.isArray(c.groups)&&cleanNumber(c.unknownRooms)&&cleanNumber(c.unknownTurns)&&c.groups.every(g=>cleanNumber(g.key)&&typeof g.name==='string'&&cleanNumber(g.turns)&&cleanNumber(g.rooms))&&new Set(c.groups.map(g=>g.key)).size===c.groups.length&&sum(c.groups.map(g=>g.turns))+c.unknownTurns===sum(r.daily)&&sum(c.groups.map(g=>g.rooms))+c.unknownRooms===r.roomCount))return false;
  if(r.imported)return z===null&&o===null;
  return !!(z&&[z.sessions,z.longestMinutes,z.maxWindow,z.crossedMidnight,z.nightTurns].every(cleanNumber)&&typeof z.medianTurns==='number'&&z.medianTurns>=0&&z.distribution?.length===3&&z.distribution.every(cleanNumber)&&sum(z.distribution)===z.sessions&&o&&[o.new,o.continued,o.unknown].every(cleanNumber)&&o.new+o.continued+o.unknown===r.roomCount);
}
function metrics(r){
  const total=sum(r.daily),active=r.daily.filter(x=>x>0).length,peakDay=best(r.daily);
  return {total,active,peakDay,nightPercent:total?Math.round(sum(r.hourly.slice(0,6))/total*100):0};
}
function node(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function duration(n){return n>=60?Math.floor(n/60)+'시간 '+(n%60?n%60+'분':''):fmt(n)+'분'}
function renderDistribution(r){
  const root=$('session-bars');root.replaceChildren();const total=r.rhythm.sessions;
  r.rhythm.distribution.forEach((n,i)=>{
    const row=node('div','dist-row'),track=node('div','dist-track'),fill=node('div','dist-fill');
    fill.style.width=(total?n/total*100:0)+'%';fill.title=fmt(n)+'회';
    track.append(fill);row.append(node('span','',['1~5턴','6~20턴','21턴+'][i]),track,node('span','',fmt(n)+'회'));root.append(row);
  });
  const stack=$('story-stack');stack.replaceChildren();
  for(const n of [r.roomOrigins.new,r.roomOrigins.continued,r.roomOrigins.unknown]){const segment=node('i');segment.style.width=(r.roomCount?n/r.roomCount*100:0)+'%';stack.append(segment)}
}
function ranked(){return [...characterGroups].sort((a,b)=>b.turns-a.turns||a.name.localeCompare(b.name,'ko'))}
function initializeGroups(r){
  characterGroups=r.characters.groups.map(g=>({...g,members:1}));selectedGroups=new Set();
  nextGroupKey=characterGroups.reduce((n,g)=>Math.max(n,g.key+1),1);
  $('character-search').value='';$('merge-name').value='';set('merge-status','');
}
function updateMergeButton(){ $('merge-selected').disabled=!selectedGroups.size||!$('merge-name').value.trim();set('merge-selected',selectedGroups.size?selectedGroups.size+'개 그룹 이름 변경/합치기':'선택한 그룹 이름 변경/합치기'); }
function renderCharacters(){
  if(!report)return;
  const results=ranked(),total=sum(report.daily),unknown=report.characters.unknownTurns;
  set('character-count',fmt(results.length));set('character-unit','확인·통합된 그룹');
  set('character-note',report.imported?'원본의 작품 그룹으로 채팅방을 합산했어요. 읽을 수 있는 작품명이 없어 가장 턴 수가 많은 방 제목으로 대신 표시합니다. 실제 캐릭터 이름으로 바꿔 주세요.':'같은 작품 ID의 채팅방을 합산했어요. 작품명이 확인되지 않으면 대표 방 제목을 표시합니다. 별도 작품으로 등록된 동일 캐릭터는 직접 통합해 주세요.');
  set('character-coverage',fmt(report.roomCount-report.characters.unknownRooms)+' / '+fmt(report.roomCount)+'개 방 연결 · '+fmt(total-unknown)+' / '+fmt(total)+'턴 캐릭터 그룹에 포함'+(unknown?' · 미분류 '+fmt(unknown)+'턴':''));
  const root=$('character-list');root.replaceChildren();
  const q=String($('character-search').value||'').trim().toLowerCase();
  results.forEach((g,i)=>{
    if(q&&!g.name.toLowerCase().includes(q))return;
    const li=node('li'),check=node('input');check.type='checkbox';check.checked=selectedGroups.has(g.key);check.setAttribute('aria-label',g.name+' 선택');
    check.addEventListener('change',()=>{check.checked?selectedGroups.add(g.key):selectedGroups.delete(g.key);updateMergeButton()});
    const detail=node('div'),track=node('div','char-track'),fill=node('i');fill.style.width=(total?g.turns/total*100:0)+'%';track.append(fill);
    detail.append(node('strong','name',g.name),node('small','',fmt(g.rooms)+'개 방 · '+(g.source==='room'?'대표 방 제목':g.source==='manual'?'직접 지정한 이름':'작품명')+(g.members>1?' · '+g.members+'개 작품 통합':'')),track);
    const score=node('span','rank-count',fmt(g.turns)+'턴');score.append(node('small','',total?(g.turns/total*100).toFixed(1)+'%':'0%'));
    li.append(check,node('span','num',String(i+1).padStart(2,'0')),detail,score);root.append(li);
  });
  if(!root.children.length)root.append(node('li','empty','일치하는 그룹이 없어요.'));
  show('share-character-label',results.length>0);updateMergeButton();
}
$('character-search').addEventListener('input',renderCharacters);$('merge-name').addEventListener('input',updateMergeButton);
$('merge-selected').addEventListener('click',()=>{
  if(!report)return;
  const name=$('merge-name').value.trim().slice(0,90),groups=characterGroups.filter(g=>selectedGroups.has(g.key));if(!name||!groups.length)return;
  characterGroups=characterGroups.filter(g=>!selectedGroups.has(g.key));
  characterGroups.push({key:nextGroupKey++,name,turns:sum(groups.map(g=>g.turns)),rooms:sum(groups.map(g=>g.rooms)),members:sum(groups.map(g=>g.members)),source:'manual'});
  selectedGroups.clear();$('merge-name').value='';$('character-search').value='';set('merge-status',groups.length+'개 그룹을 '+name+'(으)로 저장했어요. 통합 결과는 이 탭에만 저장돼요.');
  renderCharacters();drawCard();
});
$('reset-groups').addEventListener('click',()=>{if(!report)return;initializeGroups(report);set('merge-status','원래 작품 그룹으로 되돌렸어요.');renderCharacters();drawCard()});
function initializeCreators(r){
  creatorAssignments=new Map();creatorSelected=new Set();
  for(const g of r.characters.groups){
    if(g.creator&&cleanNumber(g.creator.key)&&typeof g.creator.name==='string')creatorAssignments.set(g.key,{key:'auto:'+g.creator.key,name:g.creator.name,source:'auto'});
  }
  $('creator-search').value='';$('creator-name').value='';$('creator-target').value='';set('creator-status','');
}
function creatorRanks(){
  if(!report)return [];
  const rank=new Map();
  for(const g of report.characters.groups){
    const a=creatorAssignments.get(g.key);if(!a)continue;
    const x=rank.get(a.key)||{key:a.key,name:a.name,turns:0,rooms:0,works:0,manual:0};
    x.turns+=g.turns;x.rooms+=g.rooms;x.works++;if(a.source==='manual')x.manual++;
    rank.set(a.key,x);
  }
  return [...rank.values()].sort((a,b)=>b.turns-a.turns||a.name.localeCompare(b.name,'ko'));
}
function updateCreatorControls(){
  const hasName=!!$('creator-name').value.trim()||!!$('creator-target').value;
  $('creator-assign').disabled=!creatorSelected.size||!hasName;$('creator-clear').disabled=!creatorSelected.size;
  set('creator-assign',creatorSelected.size?creatorSelected.size+'개 작품에 제작자 지정':'선택 작품에 제작자 지정');
}
function renderCreators(){
  if(!report)return;
  const rank=creatorRanks(),total=sum(report.daily),mapped=sum(rank.map(g=>g.turns)),works=sum(rank.map(g=>g.works));
  const autoCount=[...creatorAssignments.values()].filter(a=>a.source==='auto').length,manualCount=creatorAssignments.size-autoCount;
  set('creator-note',report.imported?'기존 리캡에는 제작자 ID가 없어요. 아래에서 원본 작품 그룹에 제작자 이름을 직접 지정하면 즉시 합산합니다.':'명시적인 작품 제작자/작성자 ID를 확인한 작품만 자동으로 묶고, 불명확한 작품은 직접 지정할 수 있어요.'+(report.creatorLookup?.stopped?' (추가 조회가 제한되어 일부 작품은 미확인 상태예요.)':''));
  set('creator-coverage',fmt(works)+' / '+fmt(report.characters.groups.length)+'개 작품 분류 · '+fmt(mapped)+' / '+fmt(total)+'턴 ('+(total?(mapped/total*100).toFixed(1):'0')+'%) · 자동 '+autoCount+'개 / 직접 '+manualCount+'개'+(mapped<total?' · 미분류 '+fmt(total-mapped)+'턴':''));
  const list=$('creator-list');list.replaceChildren();
  rank.slice(0,10).forEach((a,i)=>{
    const li=node('li'),detail=node('div'),bar=node('div','char-track'),fill=node('i');fill.style.width=(total?a.turns/total*100:0)+'%';bar.append(fill);
    detail.append(node('strong','',a.name),node('small','',fmt(a.works)+'작품 · '+fmt(a.rooms)+'개 방'+(a.manual?' · 직접 지정 포함':'')),bar);
    const score=node('span','rank-count',fmt(a.turns)+'턴');score.append(node('small','',total?(a.turns/total*100).toFixed(1)+'%':'0%'));
    li.append(node('span','num',String(i+1).padStart(2,'0')),detail,score);list.append(li);
  });
  if(!rank.length)list.append(node('li','empty','제작자가 확인된 작품이 아직 없어요. 아래에서 작품을 선택하고 제작자를 지정해 보세요.'));
  const select=$('creator-target'),old=select.value;select.replaceChildren();const base=node('option','','새 제작자 이름 입력');base.value='';select.append(base);
  rank.forEach(a=>{const o=node('option','',a.name);o.value=a.key;select.append(o)});select.value=rank.some(a=>a.key===old)?old:'';
  const root=$('creator-work-list');root.replaceChildren();const q=String($('creator-search').value||'').trim().toLowerCase();
  [...report.characters.groups].sort((a,b)=>b.turns-a.turns).forEach((g,i)=>{
    const a=creatorAssignments.get(g.key);
    if(q&&!g.name.toLowerCase().includes(q)&&!(a?.name||g.creatorHint||'').toLowerCase().includes(q))return;
    const li=node('li'),check=node('input');check.type='checkbox';check.checked=creatorSelected.has(g.key);check.setAttribute('aria-label',g.name+'의 제작자 지정');
    check.addEventListener('change',()=>{check.checked?creatorSelected.add(g.key):creatorSelected.delete(g.key);updateCreatorControls()});
    const detail=node('div');detail.append(node('strong','',g.name),node('small','',a?'제작자: '+a.name:g.creatorHint?'이름 후보: '+g.creatorHint+' (ID 미확인)':'제작자 미확인'));
    li.append(check,node('span','num',String(i+1).padStart(2,'0')),detail,node('span','rank-count',fmt(g.turns)+'턴'));root.append(li);
  });
  if(!root.children.length)root.append(node('li','empty','일치하는 작품이 없어요.'));
  show('share-creator-label',rank.length>0);if(!rank.length)$('share-creator').checked=false;updateCreatorControls();
}
$('creator-search').addEventListener('input',renderCreators);
$('creator-name').addEventListener('input',()=>{if($('creator-name').value.trim())$('creator-target').value='';updateCreatorControls()});
$('creator-target').addEventListener('change',()=>{if($('creator-target').value)$('creator-name').value='';updateCreatorControls()});
$('creator-assign').addEventListener('click',()=>{
  if(!report||!creatorSelected.size)return;
  const existing=creatorRanks().find(a=>a.key===$('creator-target').value);
  const name=String($('creator-name').value||'').trim().slice(0,90);
  const key=existing?.key||(name?'manual:'+name.normalize('NFKC').toLowerCase():'');
  if(!key)return;
  const canonical=existing?.name||creatorRanks().find(a=>a.key===key)?.name||name;
  const n=creatorSelected.size;for(const work of creatorSelected)creatorAssignments.set(work,{key,name:canonical,source:'manual'});
  creatorSelected.clear();$('creator-name').value='';$('creator-target').value='';set('creator-status',n+'개 작품의 제작자를 '+canonical+'(으)로 지정했어요.');
  renderCreators();drawCard();
});
$('creator-clear').addEventListener('click',()=>{const n=creatorSelected.size;for(const work of creatorSelected)creatorAssignments.delete(work);creatorSelected.clear();set('creator-status',n+'개 작품의 제작자 지정을 해제했어요.');renderCreators();drawCard()});
$('creator-reset').addEventListener('click',()=>{if(!report)return;initializeCreators(report);set('creator-status','처음 확인한 제작자 정보로 되돌렸어요.');renderCreators();drawCard()});
function incomplete(r){return r.issues.length>0}
let pRanks=[],pCovered=0,pEstimate=false,pUndo=null;
function initPersonas(r){
  pUndo=null;$('p-undo').disabled=true;$('p-filter').value=$('p-name').value='';
  $('p-missing').checked=true;$('p-edit').open=false;$('p-rows').replaceChildren();
  show('p-edit',!demo&&!!r.personaRows?.length);
  refreshP();
}
function refreshP(){
  const groups=new Map(),rows=report.personaRows||[];
  let exact=0,manual=0;
  for(const r of rows){
    if(!r.name)continue;
    if(r.source==='메시지')exact+=r.count;
    if(r.source==='직접 입력')manual+=r.count;
    if(!groups.has(r.name))groups.set(r.name,{name:r.name,count:0,rooms:new Set()});
    const g=groups.get(r.name);g.count+=r.count;g.rooms.add(r.room);
  }
  pRanks=demo?report.personaSample:[...groups.values()].sort((a,b)=>b.count-a.count);
  pCovered=sum(pRanks.map(p=>p.count));pEstimate=!demo&&exact<pCovered;
  const total=sum(report.daily),list=$('persona-list');list.replaceChildren();
  set('persona-badge',demo?'가상 샘플':!pCovered?'미분류':(pCovered<total?'일부 분류 · ':'')+(pEstimate?'방 기준 추정':'메시지 기준'));
  set('p-summary',demo?'예시용 이름이에요.':'분류 '+fmt(pCovered)+' / '+fmt(total)+'턴 · 미분류 '+fmt(total-pCovered)+'턴 ・ 메시지 '+fmt(exact)+' · 방 설정 '+fmt(pCovered-exact-manual)+' · 직접 입력 '+fmt(manual)+(report.detailStopped?' · 방 상세 조회 중단':'')+(!pCovered?'  아래에서 방별로 페소를 지정해 주세요.':''));
  show('persona-list',!!pCovered);show('share-persona-label',!!pCovered);
  $('p-names').replaceChildren();let rank=0;
  pRanks.forEach((p,i)=>{
    if(i===0||p.count!==pRanks[i-1].count)rank=i+1;
    const li=node('li');li.append(node('span','num',String(rank).padStart(2,'0')),node('strong','',p.name),node('span','rank-count',fmt(p.count)+'턴'+(p.rooms?' · '+fmt(p.rooms.size)+'방':'')));list.append(li);
    $('p-names').append(node('option','',p.name));
  });
}
function filteredP(){
  const q=$('p-filter').value.trim().toLowerCase();
  return (report?.personaRows||[]).filter(r=>(!$('p-missing').checked||!r.name)&&r.title.toLowerCase().includes(q)).sort((a,b)=>b.count-a.count);
}
function listP(){
  const box=$('p-rows');box.replaceChildren();
  if(!$('p-edit').open)return;
  const rows=filteredP();$('p-apply').disabled=!rows.length;set('p-apply',fmt(rows.length)+'개에 적용');
  for(const r of rows){
    const line=node('label'),input=node('input');input.value=r.name;input.maxLength=60;input.placeholder='페소 이름';input.setAttribute('list','p-names');
    input.onchange=()=>editP([r],input.value.trim());
    line.append(node('span','','#'+r.room+' '+r.title+' · '+fmt(r.count)+'턴 · '+r.source),input);box.append(line);
  }
  if(!rows.length)box.append(node('p','','해당 항목이 없어요. 전체를 보려면 미분류만 체크를 풀어 주세요.'));
}
function editP(rows,name){
  if(!rows.length)return;
  pUndo=rows.map(r=>[r,r.name,r.source]);$('p-undo').disabled=false;
  for(const r of rows){r.name=name;r.source=name?'직접 입력':'미확인'}
  $('share-persona').checked=false;refreshP();listP();drawCard();
}
$('p-edit').ontoggle=listP;$('p-filter').oninput=listP;$('p-missing').onchange=listP;
$('p-apply').onclick=()=>{
  const rows=filteredP(),name=$('p-name').value.trim();
  if(rows.some(r=>r.name)&&!confirm('기존 분류를 포함해 '+rows.length+'개를 변경할까요?'))return;
  editP(rows,name);
};
$('p-undo').onclick=()=>{
  if(!pUndo)return;
  for(const [r,name,source] of pUndo){r.name=name;r.source=source}
  pUndo=null;$('p-undo').disabled=true;$('share-persona').checked=false;refreshP();listP();drawCard();
};
function render(r,isDemo=false){
  if(!validReport(r))throw Error('집계 결과의 데이터 형식이나 총합이 일치하지 않아요.');
  if(report!==r){initializeGroups(r);initializeCreators(r)}report=r;demo=isDemo||r.sample===true;const m=metrics(r),z=r.rhythm;
  show('intro',false);show('diagnostic',false);show('progress',false);show('problem',false);show('results',true);
  const until=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Seoul'}).format(new Date(Math.min(Date.parse(r.through),Date.UTC(2026,11,31,14,59,59))));
  set('report-period',(demo?'가상 데이터 · 실제 내역 아님 · ':'')+(r.imported?'가져온 원본 리캡 · 마지막 기록일 '+until:'2026. 1. 1. ~ '+until)+' · 한국 시간 기준'+(!demo&&r.quality?' · 채팅방 '+fmt(r.quality.roomsScanned||0)+'/'+fmt(r.quality.roomsFound||0)+'개 조회 완료':''));
  const warning=$('warnings');warning.replaceChildren();show('warnings',demo||incomplete(r)||r.imported);
  if(demo)warning.append(node('p','','샘플 미리보기입니다. 실사용 데이터가 아니에요.'));
  if(r.imported)warning.append(node('p','','원본 리캡의 시간 단위 기록을 가져왔어요. 정확한 세션 및 생성일 통계는 계산할 수 없으므로 숨깁니다. 작품 이름은 대표 채팅방 제목을 이용하며 직접 변경할 수 있어요. 크래커 수치는 원본에서 가져온 참고값이에요.'+(r.originalNoticeCount?' 원본에 별도 안내 '+r.originalNoticeCount+'건이 있었어요.':'')));
  if(incomplete(r)){warning.append(node('p','','일부 기록이 제외되거나 날짜가 추정되었어요. 아래 통계는 조회·확인된 범위의 값입니다.'));for(const issue of r.issues)warning.append(node('p','','• '+String(issue)))}
  set('total',fmt(m.total));set('active',fmt(m.active));
  set('peak-day',dateLabel(m.peakDay));set('peak-day-count',m.peakDay<0?'기록 없음':fmt(r.daily[m.peakDay])+'개의 메시지를 보냈어요.');
  show('session-section',!r.imported);show('origin-section',!r.imported);
  if(!r.imported){
    set('median-turns',fmt(z.medianTurns)+'턴');set('max-window',fmt(z.maxWindow)+'턴');set('longest',duration(z.longestMinutes));set('midnight',fmt(z.crossedMidnight)+'회');
    set('night-percentage',fmt(m.nightPercent)+'%');set('new-rooms',fmt(r.roomOrigins.new));set('old-rooms',fmt(r.roomOrigins.continued));set('unknown-rooms',fmt(r.roomOrigins.unknown));renderDistribution(r);
  }
  $('share-character').checked=false;$('share-creator').checked=false;renderCharacters();renderCreators();
  initPersonas(r);
  show('result-backup',!demo&&!r.imported);
  if(r.quality?.reused)$('report-period').append(' · 저장분 '+fmt(r.quality.reused)+'개 사용');
  show('mentions',!!r.mentions);$('call-list').replaceChildren();
  if(r.mentions){
    const x=r.mentions;
    set('call-summary',x.checked?'읽은 답변 '+fmt(x.checked)+'개 · 본문 미확인 '+fmt(x.unread)+'개 · {user} 표시 '+fmt(x.placeholders)+'회':'읽을 수 있는 AI 답변이 없어 빈도를 계산하지 못했어요.');
    const byName=new Map(x.rows.map(v=>[v.name,v]));
    if(x.checked)for(const item of [...x.groups].sort((a,b)=>b.hits-a.hits)){
      const label=node('strong','',item.name);label.style.overflowWrap='anywhere';
      if(item.aliases.length>1){
        const detail=node('small','small',item.aliases.map(v=>v+' '+fmt(byName.get(v).hits)+'회').join(' · '));
        detail.style.display='block';label.append(detail);
      }
      const li=node('li');li.append(node('span','num','♡'),label,node('span','rank-count',fmt(item.hits)+'회 · 답변 '+fmt(item.replies)+'개'));$('call-list').append(li);
    }
  }
  show('cash-section',Number.isFinite(r.crackerTotal));show('share-cash-label',Number.isFinite(r.crackerTotal));set('cash',Number.isFinite(r.crackerTotal)?fmt(r.crackerTotal):'—');
  $('share-persona').checked=false;$('share-cash').checked=false;drawCard();
  panel.scrollTo({top:0,behavior:'instant'});
}
function drawCard(){
  if(!report)return;
  const m=metrics(report),z=report.rhythm,C=$('card'),ctx=C.getContext('2d'),p=palette[theme],ink=p.ink;
  function rect(x,y,w,h,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
  function text(str,x,y,size=30,color=ink,weight=700,align='left',maxWidth){ctx.font=(weight>=800?'bold':'normal')+' '+size+'px system-ui, "Malgun Gothic", "Noto Sans CJK KR", sans-serif';ctx.textBaseline='top';ctx.textAlign=align;ctx.fillStyle=color;if(maxWidth)ctx.fillText(str,x,y,maxWidth);else ctx.fillText(str,x,y)}
  function line(x1,y1,x2,y2,color=p.line,w=2,dash=[]){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])}
  function star(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,d=i%2===0?r:r*.34;const xx=x+Math.cos(a)*d,yy=y+Math.sin(a)*d;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.closePath();ctx.fill()}
  // The pair's tiny tiger-paw motif is deliberately symbolic and hand-drawn.
  function paw(x,y,scale,angle,color){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.fillStyle=color;
    ctx.beginPath();ctx.moveTo(-30,14);ctx.bezierCurveTo(-34,-1,-18,-13,-10,-18);ctx.bezierCurveTo(0,-26,9,-24,20,-14);ctx.bezierCurveTo(29,-6,36,10,28,21);ctx.bezierCurveTo(22,31,9,24,0,23);ctx.bezierCurveTo(-10,22,-23,32,-29,21);ctx.closePath();ctx.fill();
    for(const [a,b,rx,ry,rot] of [[-37,-20,10,14,-.38],[-15,-34,11,15,-.15],[11,-36,11,15,.13],[34,-24,10,14,.34]]){ctx.beginPath();ctx.ellipse(a,b,rx,ry,rot,0,Math.PI*2);ctx.fill()}
    ctx.restore();
  }
  function cut(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
  function fit(str,x,y,w,size=36,weight=800,color=ink){ctx.font=(weight>=800?'bold':'normal')+' '+size+'px system-ui, "Malgun Gothic", "Noto Sans CJK KR", sans-serif';let s=String(str);while(s.length&&ctx.measureText(s+'…').width>w)s=s.slice(0,-1);text(s===str?str:s+'…',x,y,size,color,weight)}
  rect(0,0,1080,1350,p.bg);
  // Original paper ticket / library archive card illustration.
  for(let y=24;y<1350;y+=48)for(let x=24;x<1080;x+=48){ctx.globalAlpha=.15;cut(x,y,2,p.stripe);ctx.globalAlpha=1}
  rect(66,66,958,1220,p.line,35);rect(53,53,958,1220,p.paper,35);
  rect(53,53,958,245,p.head,35);rect(53,240,958,58,p.head);
  text('CRACK YEARBOOK · '+p.name,91,86,24,ink,900);text('2026',967,82,35,ink,900,'right');
  text('나의 이야기',91,139,67,ink,900);text('보관증',91,222-9,58,ink,900);
  if(theme==='juyuso-pink'){paw(832,204,.94,-.25,p.spark);paw(922,163,.86,.24,p.paw);star(970,241,15,p.ink)}else{paw(876,200,1.36,-.18,p.paw);star(953,238,20,p.spark);star(945,140,13,p.spark)}
  // Primary stat
  text('내가 보낸 메시지',92,334,30,ink,700);text(fmt(m.total),88,375,96,p.accent,900,'left',800);
  text('TURN(S)',965,451,24,ink,800,'right');
  line(89,495,975,495,p.line,3,[10,9]);cut(53,495,14,p.bg);cut(1011,495,14,p.bg);
  const top=ranked()[0],cells=[['대화한 날',fmt(m.active)+'일'],['캐릭터 그룹',fmt(characterGroups.length)+'개'],['최애 메시지',fmt(top?.turns||0)+'턴']];
  for(let i=0;i<cells.length;i++){
    const x=88+i*299;rect(x,526,278,127,i===1?p.second:p.soft,18);
    text(cells[i][0],x+16,543,24,ink,700);text(cells[i][1],x+16,579,45,ink,900,'left',245)
  }
  const py=685;
  rect(88,py,884,142,p.soft,18);text('가장 뜨거웠던 하루',111,py+17,28,ink,700);text(dateLabel(m.peakDay),111,py+60,56,p.accent,900,'left',430);
  text(m.peakDay<0?'—':fmt(report.daily[m.peakDay])+'턴',945,py+59,44,ink,900,'right',370);
  star(914,py+28,12,p.accent);
  text(report.imported?'최다 시간대 누적':'1시간 내 최다 메시지',88,855,24,ink,700);text(fmt(report.imported?Math.max(0,...report.hourly):z.maxWindow)+'턴',88,891,42,ink,900);
  text('심야 채팅 비율',972,855,24,ink,700,'right');text(fmt(m.nightPercent)+'%',972,891,42,ink,900,'right');
  const shareTop=top&&$('share-character').checked,topLabel=shareTop?'최애 · '+top.name:'최애 그룹 비중';
  fit(topLabel,88,963,625,27,800);text(m.total&&top?(top.turns/m.total*100).toFixed(1)+'%':'0%',972,960,33,ink,900,'right');
  rect(88,1008,884,19,p.line,9);if(top&&m.total)rect(88,1008,884*top.turns/m.total,19,p.stripe,9);
  text('같은 작품의 방 합산 · 직접 통합 가능',88,1034,19,ink,700);
  line(88,1064,972,1064,p.line,2,[3,7]);
  let y=1082;const topCreator=creatorRanks()[0];
  if(topCreator&&$('share-creator').checked){
    const known=sum(creatorRanks().map(a=>a.turns)),pct=m.total?Math.round(known/m.total*100):0;
    fit((known===m.total?'최애 제작자':'제작자 1위 · 분류 '+pct+'%')+' · '+topCreator.name,88,y,680,26,800);
    text(fmt(topCreator.turns)+'턴',972,y,26,ink,900,'right',190);y+=35
  }
  else if(top){fit('최애와 나눈 '+fmt(top.turns)+'턴 · '+fmt(top.rooms)+'개 방',88,y,884,30,800);y+=35}
  if($('share-persona').checked&&pRanks.length){
    const top=pRanks[0],ties=pRanks.filter(x=>x.count===top.count).length;
    fit((pCovered<m.total?'분류분 ':'')+(pEstimate?'방 기준 추정 ':'')+'페소 '+(ties>1?'공동 ':'')+'1위 · '+top.name+(ties>1?' 외 '+(ties-1)+'명':'')+' · '+fmt(top.count)+'턴',88,y,884,26,800);y+=35
  }
  if($('share-cash').checked&&Number.isFinite(report.crackerTotal)){fit('크래커 사용량 · '+fmt(report.crackerTotal)+' (참고값)',88,y,884,25,700);y+=32}
  line(88,1191,972,1191,p.line,2);text('FAN-MADE · LOCAL ONLY',88,1212,20,ink,850);
  const endDay=new Intl.DateTimeFormat('ko-KR',{month:'numeric',day:'numeric',timeZone:'Asia/Seoul'}).format(new Date(Math.min(Date.parse(report.through),Date.UTC(2026,11,31,14,59,59))));
  text((demo?'가상 샘플':report.imported?'JSON 가져오기':incomplete(report)?'부분/추정 집계':'조회된 기록 기준')+' · '+endDay+(report.imported?' 기록':'까지'),972,1212,20,ink,700,'right',480);
}
function saveBlob(blob,name){
  const a=node('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
$('share-character').addEventListener('change',drawCard);$('share-creator').addEventListener('change',drawCard);$('share-persona').addEventListener('change',drawCard);$('share-cash').addEventListener('change',drawCard);
for(const b of root.querySelectorAll('.theme-choice'))b.addEventListener('click',()=>{
  if(!palette[b.dataset.theme])return;theme=b.dataset.theme;
  for(const other of root.querySelectorAll('.theme-choice'))other.setAttribute('aria-pressed',String(other===b));drawCard();
});
$('save-png').addEventListener('click',()=>{if(report)$('card').toBlob(b=>{if(b)saveBlob(b,'Crack-Yearbook-2026-'+theme+(demo?'-SAMPLE':'')+'.png')},'image/png')});
$('save-json').addEventListener('click',()=>{
  if(!report)return;const m=metrics(report);
  const safe={personas:{estimated:pEstimate,classified:pCovered,counts:pRanks.map(p=>p.count)},format:'crack-yearbook/anonymous-3',year,through:report.through,sample:demo,incomplete:incomplete(report),daily:report.daily,hourly:report.hourly,roomCount:report.roomCount,total:m.total,activeDays:m.active,rhythm:report.rhythm,roomOrigins:report.roomOrigins,characters:{groups:ranked().map(g=>({turns:g.turns,rooms:g.rooms,members:g.members})),unknownRooms:report.characters.unknownRooms,unknownTurns:report.characters.unknownTurns},imported:!!report.imported,creators:{groups:creatorRanks().map(g=>({turns:g.turns,works:g.works,rooms:g.rooms})),unclassifiedTurns:m.total-sum(creatorRanks().map(g=>g.turns))}};
  saveBlob(new Blob([JSON.stringify(safe,null,2)],{type:'application/json'}),'Crack-Yearbook-2026-anonymous'+(demo?'-SAMPLE':'')+'.json');
});
$('import-replay').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',async()=>{const file=$('import-file').files?.[0];if(!file)return;try{if(file.size>30*1024*1024)throw Error('30MB 이하의 JSON만 불러올 수 있어요.');const parsed=JSON.parse(await file.text());render(parseReplay(parsed));}catch(e){error(e.message||'JSON을 읽을 수 없어요.')}finally{$('import-file').value=''}});
function home(){scanState.emergency=null;report=null;demo=false;diagnostic=null;show('intro');show('diagnostic',false);show('results',false);show('problem',false);show('progress',false);panel.scrollTo(0,0)}
$('reset').addEventListener('click',home);$('retry').addEventListener('click',home);
$('sample').addEventListener('click',()=>render(sampleReport(),true));
function error(message){show('progress',false);show('intro',false);show('diagnostic',false);show('results',false);show('problem');set('error-text',message)}
function displayDiagnostic(result,preview){
  set('preview-private',preview.length?'내 화면에서만 확인 · 최근 방 프로필 순서대로 '+preview.join(' / ')+' — 평소 쓰는 페소 이름과 맞는지 확인해 주세요. 진단 JSON에는 저장되지 않아요.':'');
  if(result?.format!=='crack-yearbook/persona-schema-1'||!Array.isArray(result.samples))throw Error('페르소나 진단 형식이 일치하지 않아요.');
  diagnostic=result;show('progress',false);show('results',false);show('intro',false);show('diagnostic');
  const d=result.detail;
  const lines=['방 상세 조회 '+d.attempted+'회 · 방 확인 '+d.matched+'개 · 페소 확인 '+d.found+'개',
    '페소 정보가 있는 방 목록 항목 '+result.listFound+'개 · 사용자 메시지 '+result.messageFound+'개'];
  if(d.failed)lines.push(d.http?'방 상세 요청 중단 (HTTP '+d.http+') · '+({401:'로그인 인증을 확인할 수 없어요.',403:'상세 조회 권한이 없어요.',404:'해당 방 또는 상세 조회 경로를 찾지 못했어요.',429:'요청 제한으로 멈췄어요. 지금은 재시도하지 마세요.'}[d.http]||'서버 응답 오류예요.'):'방 상세 응답을 읽지 못했어요. 네트워크 또는 응답 형식 문제일 수 있어요.');
  if(d.skipped)lines.push('방 ID 형식을 확인하지 못해 '+d.skipped+'개를 건너뛰었어요.');
  if(d.mismatch)lines.push('응답에서 같은 방인지 확인할 수 없는 '+d.mismatch+'개를 제외했어요.');
  if(!d.attempted&&!d.skipped)lines.push('진단할 채팅방이 없어요.');
  if(result.listFound||result.messageFound||d.found)lines.push('일부 페소 이름 또는 ID를 확인했어요.'+(d.found?' 전체 집계에서 방 프로필로 페소 추정을 켜 두세요.':''));
  else if(d.matched)lines.push('확인한 표본에서 스크립트가 읽을 수 있는 페소 이름이나 ID가 없어요. 방별 직접 지정이 가능해요.');
  else lines.push('방 상세 정보에 페소가 있는지는 아직 알 수 없어요.');
  $('diagnostic-result').style.whiteSpace='pre-line';
  set('diagnostic-result',lines.join('\n'));
}
$('save-diagnostic').addEventListener('click',()=>{if(diagnostic)saveBlob(new Blob([JSON.stringify(diagnostic,null,2)],{type:'application/json'}),'Crack-Yearbook-persona-schema-v1.7.2.json')});
$('diagnostic-home').addEventListener('click',()=>report?render(report,demo):home());
function parseAliases(value){
  const seen=new Set(),groups=[];
  for(const line of value.normalize('NFC').split(/\r?\n/)){
    const aliases=[...new Set(line.split(/[,，]/).map(v=>v.trim()).filter(Boolean))];
    if(!aliases.length)continue;
    for(const name of aliases){
      if(seen.has(name))throw Error('‘'+name+'’이 여러 줄에 있어요. 한 사람에게만 넣어 주세요.');
      seen.add(name);
    }
    groups.push(aliases);
  }
  return groups;
}
function unpack(data,owner){
  const invalid=()=>{throw Error('지원하지 않거나 손상된 이어하기 파일이에요. 개인용 JSON을 선택하세요.')};
  if(data?.format!=='crack-yearbook/resume-1'||data.year!==2026)invalid();
  if(data.ownerTag!==owner)throw Error('저장한 크랙 계정과 현재 계정이 달라요.');
  const integer=n=>Number.isSafeInteger(n)&&n>=0;
  const time=t=>Number.isFinite(t)&&t>=Date.UTC(2025,11,31,15)&&t<Date.UTC(2026,11,31,15);
  const str=x=>typeof x==='string'&&x.length<=500;
  if(!Array.isArray(data.entries)||data.entries.length>100000||!integer(data.found)||!Number.isFinite(data.through)||!Array.isArray(data.names)||!['includeCrackers','includeCreators','extraPersona'].every(k=>typeof data[k]==='boolean'))invalid();
  if(!data.names.every(g=>Array.isArray(g)&&g.length&&g.every(v=>str(v)&&v.trim())))invalid();
  if(data.cash!=null){
    const c=data.cash,digest=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
    if(!integer(c.page)||c.page<1||c.page>10000||!digest(c.first)||!digest(c.last)||typeof c.done!=='boolean'||!Number.isFinite(c.total)||c.total<0||!integer(c.missing)||!Array.isArray(c.seen)||!c.seen.every(digest)||!Array.isArray(c.marks)||!c.marks.every(digest))invalid();
  }
  const aliases=new Set(data.names.flat());
  if(data.names.flat().join(',').length>500)invalid();
  const entries=new Map();
  for(const pair of data.entries){
    if(!Array.isArray(pair)||pair.length!==2)invalid();
    const [id,v]=pair;
    if(!str(id)||!id||entries.has(id)||!v?.room||!str(v.room.stamp)||typeof v.branch!=='boolean'||!Array.isArray(v.pending)||!Array.isArray(v.replies)||!['unknownRole','duplicate','missingDates'].every(k=>integer(v.delta?.[k])))invalid();
    for(const x of [...v.pending,...v.replies]){
      if(!time(x?.t)||x.key!=null&&!str(x.key)||x.owner!=null&&!str(x.owner))invalid();
    }
    for(const x of v.replies)if(!integer(x.placeholders)||!Array.isArray(x.hits)||!x.hits.every(p=>Array.isArray(p)&&aliases.has(p[0])&&integer(p[1])))invalid();
    for(const p of [v.room.persona,v.profile,...v.pending.map(x=>x.persona)])if(p&&(!str(p.name)||p.id!=null&&!str(p.id)))invalid();
    entries.set(id,v);
  }
  return {...data,entries};
}
for(const [id,action] of Object.entries({'resume-skip':'skipCash','quick-resume-skip':'skipCash',resume:'resume','quick-resume':'resume',partial:'partial','quick-partial':'partial',backup:'backup','quick-save':'backup','result-backup':'backup',forget:'forget'})){
  $(id).onclick=()=>{
    if(id==='quick-save'&&scanState.emergency){
      saveBlob(new Blob([scanState.emergency()],{type:'application/json'}),'Crack-Yearbook-2026-PRIVATE-resume.json');
      return;
    }
    scan(action);
  };
}
$('restore').onclick=()=>$('resume-file').click();
$('resume-file').onchange=async()=>{
  const f=$('resume-file').files?.[0];if(!f)return;
  try{
    if(f.size>128*1024*1024)throw Error('128MB 이하 파일을 선택해 주세요.');
    const data=JSON.parse(await f.text());
    await scan('restore',data);
  }catch(e){error(e instanceof SyntaxError?'JSON을 읽을 수 없어요.':e.message)}
  finally{$('resume-file').value=''}
};

async function scan(mode='report',imported=null){
  if(running)return;
  scanState.emergency=null;let names=[];set('call-error','');
  if(mode==='report'){
    try{names=parseAliases($('call-names').value)}
    catch(e){set('call-error',e.message);$('call-names').focus();return}
  }
  if(mode!=='backup'&&mode!=='diagnose')report=null;
  runId=crypto.randomUUID();running=true;show('intro',false);show('problem',false);show('results',false);show('diagnostic',false);show('progress');
  set('save-state','');set('resume-notice','');$('cancel').disabled=false;set('progress-text','크랙 탭 확인 중…');set('progress-detail','');
  try{
    const preview=[];
    const result=await collectYearbook(runId,$('crackers').checked,mode,$('creators').checked,$('p-extra').checked,names,preview,imported);
    if(result.backup||result.notice){
      if(result.backup&&report&&!demo&&!report.imported){
        show('progress',false);show('results');
        saveBlob(new Blob([result.backup],{type:'application/json'}),'Crack-Yearbook-2026-PRIVATE-resume.json');return;
      }
      home();
      if(result.backup)saveBlob(new Blob([result.backup],{type:'application/json'}),'Crack-Yearbook-2026-PRIVATE-resume.json');
      set('resume-notice',result.notice||'개인 보관용 JSON을 저장했어요. 공유하지 마세요.');return;
    }
    if(mode==='diagnose')displayDiagnostic(result,preview);else render(result);
  }catch(e){error(e.message||'집계에 실패했어요.')}
  finally{running=false;runId=null}
}
function progressUpdate(message){
 if(!running||message.runId!==runId)return {ok:false};
 if(message.saved!=null){set('save-state','자동 저장 완료 · '+fmt(message.saved)+'개 방'+(message.cashSaved?' · 크래커 '+fmt(message.cashSaved)+'쪽':''));return {ok:true}}
 set('progress-text',String(message.text));
 const info=['요청 '+fmt(message.requests||0)+'회'];
 if(message.listing){
   info.push('목록 '+fmt(message.listPages)+'쪽 확인','현재까지 발견한 방 '+fmt(message.roomsFound)+'개');
 }else if(message.roomsFound){
   info.push('완료 '+fmt(message.roomsScanned||0)+' / '+fmt(message.roomsFound)+'개 방');
   if(message.reused)info.push('저장분 사용 '+fmt(message.reused)+'개');
 }
 set('progress-detail',info.join(' · '));return {ok:true};
}
function stop(){if(!running)return;$('cancel').disabled=true;set('progress-text','중단하는 중…');scanState.current?.controller.abort();}
$('cancel').addEventListener('click',stop);$('scan').addEventListener('click',()=>scan());$('diagnose').addEventListener('click',()=>scan('diagnose'));$('persona-diagnose').addEventListener('click',()=>scan('diagnose'));
window.addEventListener('pagehide',()=>{if(running){stop();scanState.current?.flush?.()}});
set('source-status','현재 크랙 탭에서 읽기 전용 집계를 시작합니다.');

})();
