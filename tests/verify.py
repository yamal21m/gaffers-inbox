#!/usr/bin/env python3
"""《감독실 인박스》 Playwright 실플레이 검증 (데스크톱 1280×720 · 모바일 390×844).

- 로컬 HTTP 서버로 gaffers-inbox 정적 사이트를 띄우고
- 랜딩 → 새 회차 → 인트로 → 인박스 → 문서 열기 → 확인 필요(모순) → 대화(선택지·자유 입력·교차 대질)
  → 안건 결재 → 저녁 리포트 → 다음 날 … → 엔딩 → 새 회차 까지 실제로 클릭해 진행
- 콘솔 오류 / pageerror / 실패한 네트워크 요청을 수집해 0건인지 확인
- 대표 스크린샷을 shots/ 에 저장
"""
import json, os, sys, threading, time, functools, pathlib
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = pathlib.Path(os.environ.get("SHOTS_DIR", "/workspace/work/comon-gaffers-inbox/shots"))
SHOTS.mkdir(parents=True, exist_ok=True)
PORT = int(os.environ.get("PORT", "8977"))
CHROME = str(pathlib.Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

def serve():
    handler = functools.partial(Handler, directory=str(ROOT))
    httpd = ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

def run():
    from playwright.sync_api import sync_playwright
    httpd = serve()
    errors, pageerrors, failed = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"], executable_path=CHROME)

        def new_page(w, h, mobile=False):
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if not mobile else 2, is_mobile=mobile, has_touch=mobile, locale="ko-KR")
            page = ctx.new_page()
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: pageerrors.append(str(e)))
            page.on("requestfailed", lambda r: failed.append(r.url + " :: " + (r.failure or "")))
            return ctx, page

        # ─────────────── 데스크톱 1280×720 풀 플레이 ───────────────
        ctx, page = new_page(1280, 720)
        page.goto(f"http://127.0.0.1:{PORT}/", wait_until="load")
        page.wait_for_timeout(400)
        page.screenshot(path=str(SHOTS / "01-landing-desktop.png"))

        page.click('#scenario-opts [data-pick="A"]')
        page.click("#btn-start-full")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / "02-intro-desktop.png"))
        page.click("#btn-intro-go")
        page.wait_for_timeout(400)
        page.screenshot(path=str(SHOTS / "03-inbox-desktop.png"))

        # 문서 열기 + 확인 필요(모순)
        page.click('.inbox-card[data-doc="A-1-1"]')
        page.wait_for_timeout(250)
        page.click("#btn-flag")
        page.wait_for_timeout(200)
        page.click('.inbox-card[data-doc="A-1-2"]')
        page.wait_for_timeout(250)
        page.click("#btn-flag")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / "04-doc-contradiction.png"))
        # 스카우트/에이전트 문서도 읽어 단서 확보
        for did in ["A-1-3", "A-1-4", "A-1-5", "A-1-6"]:
            page.click(f'.inbox-card[data-doc="{did}"]')
            page.wait_for_timeout(120)

        # 대화: 단장 소환 → 자유 입력 → 교차 대질 → 문책 → 회유
        page.click('.inbox-card[data-doc="A-1-1"]')
        page.wait_for_timeout(120)
        page.click("#btn-talk")
        page.wait_for_timeout(350)
        page.fill("#chat-input", "재무 이사는 예산이 아직 동결이라고 했습니다. 결의서는 접수됐습니까?")
        page.click("#chat-send")
        page.wait_for_timeout(700)
        page.screenshot(path=str(SHOTS / "05-dialogue-free.png"))
        # 교차 대질
        page.click("#chat-cross")
        page.wait_for_timeout(200)
        clue_btns = page.query_selector_all("#cross-panel [data-clue]")
        if clue_btns:
            clue_btns[0].click()
            page.wait_for_timeout(750)
        page.click('[data-choice="interrogate"]')
        page.wait_for_timeout(750)
        page.click('[data-choice="blame"]')
        page.wait_for_timeout(750)
        page.click('[data-choice="appease"]')
        page.wait_for_timeout(800)
        page.screenshot(path=str(SHOTS / "06-dialogue-cross.png"))
        page.click("#chat-close")
        page.wait_for_timeout(250)

        # 인물 탭
        page.click("#tab-people")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / "07-people.png"))

        # 안건 → 재조사 → 확정 → 저녁 리포트 → 다음 날
        page.click("#tab-agenda")
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / "08-agenda.png"))
        page.click('.opt-card[data-opt="reinvestigate"]')
        page.wait_for_timeout(250)
        page.screenshot(path=str(SHOTS / "09-confirm.png"))
        page.click("#cf-ok")
        page.wait_for_timeout(400)
        page.screenshot(path=str(SHOTS / "10-evening.png"))
        page.click("#ev-go")
        page.wait_for_timeout(500)

        # D-6: 문서 확인 → 대화(에이전트 crack 시도: 추궁 + 자유입력) → 결재
        page.click('.inbox-card[data-doc="A-2-3"]')
        page.wait_for_timeout(200)
        page.click("#tab-people")
        page.wait_for_timeout(200)
        page.click('[data-summon="agent"]')
        page.wait_for_timeout(300)
        page.fill("#chat-input", "메디컬 발목 이력이 원문에는 있는데 왜 카드에는 없습니까?")
        page.click("#chat-send")
        page.wait_for_timeout(700)
        page.click('[data-choice="interrogate"]')
        page.wait_for_timeout(700)
        page.click('[data-choice="interrogate"]')
        page.wait_for_timeout(700)
        page.click('[data-choice="interrogate"]')
        page.wait_for_timeout(700)
        page.click('[data-choice="interrogate"]')
        page.wait_for_timeout(800)
        page.screenshot(path=str(SHOTS / "11-dialogue-crack.png"))
        page.click("#chat-close")
        page.wait_for_timeout(200)

        # 나머지 날 진행: 매일 안건 → 결재 → 저녁 → 다음 날
        picks = ["reinvestigate", "blame", "public", "reinvestigate", "public", "reinvestigate"]
        day = 2
        while day <= 7:
            page.click("#tab-agenda")
            page.wait_for_timeout(250)
            opt = picks[day - 2]
            if not page.query_selector(f'.opt-card[data-opt="{opt}"]'):
                opt = page.eval_on_selector('.opt-card', 'e => e.dataset.opt')
            page.click(f'.opt-card[data-opt="{opt}"]')
            page.wait_for_timeout(200)
            page.click("#cf-ok")
            page.wait_for_timeout(400)
            page.click("#ev-go")
            page.wait_for_timeout(400)
            day += 1

        # 엔딩 화면
        page.wait_for_selector("#ending-screen", timeout=5000)
        page.wait_for_timeout(400)
        page.screenshot(path=str(SHOTS / "12-ending.png"))
        ending_title = page.inner_text("#ending-screen .ending-title")

        ctx.close()

        # ─────────────── 모바일 390×844 ───────────────
        mctx, mpage = new_page(390, 844, mobile=True)
        mpage.goto(f"http://127.0.0.1:{PORT}/", wait_until="load")
        mpage.wait_for_timeout(400)
        mpage.screenshot(path=str(SHOTS / "13-mobile-landing.png"))
        mpage.click('#scenario-opts [data-pick="B"]')
        mpage.click("#btn-start-trial")
        mpage.wait_for_timeout(300)
        mpage.click("#btn-intro-go")
        mpage.wait_for_timeout(400)
        mpage.screenshot(path=str(SHOTS / "14-mobile-inbox.png"))
        mpage.click('.inbox-card[data-doc="B-1-1"]')
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=str(SHOTS / "15-mobile-doc.png"))
        mpage.click("#doc-back")
        mpage.wait_for_timeout(200)
        mpage.click("#tab-agenda")
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=str(SHOTS / "16-mobile-agenda.png"))
        mpage.click('.opt-card[data-opt="reinvestigate"]')
        mpage.wait_for_timeout(200)
        mpage.click("#cf-ok")
        mpage.wait_for_timeout(400)
        mpage.click("#ev-go")
        mpage.wait_for_timeout(400)
        mpage.click("#tab-people")
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=str(SHOTS / "17-mobile-people.png"))
        mpage.click('[data-summon="director"]')
        mpage.wait_for_timeout(300)
        mpage.fill("#chat-input", "무릎 이력이 있다던데 사실입니까?")
        mpage.click("#chat-send")
        mpage.wait_for_timeout(700)
        mpage.screenshot(path=str(SHOTS / "18-mobile-dialogue.png"))
        mpage.click("#chat-close")
        # 체험 모드 3일차까지 진행
        for i in range(3):
            if mpage.query_selector("#ending-screen"): break
            mpage.click("#tab-agenda")
            mpage.wait_for_timeout(200)
            if mpage.query_selector('.opt-card'):
                mpage.click('.opt-card:last-child')
                mpage.wait_for_timeout(200)
                mpage.click("#cf-ok")
                mpage.wait_for_timeout(400)
                mpage.click("#ev-go")
                mpage.wait_for_timeout(400)
        mpage.wait_for_selector("#ending-screen", timeout=5000)
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=str(SHOTS / "19-mobile-ending.png"))
        mending = mpage.inner_text("#ending-screen .ending-title")
        mctx.close()
        browser.close()
    httpd.shutdown()

    report = {
        "desktop_ending": ending_title, "mobile_ending": mending,
        "console_errors": errors, "pageerrors": pageerrors, "failed_requests": failed,
        "ok": len(errors) == 0 and len(pageerrors) == 0 and len(failed) == 0,
    }
    print(json.dumps(report, ensure_ascii=False, indent=1))
    return 0 if report["ok"] else 1

if __name__ == "__main__":
    sys.exit(run())
