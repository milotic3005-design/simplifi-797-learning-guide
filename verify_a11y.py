from playwright.sync_api import sync_playwright

def run_cuj(page):
    page.goto("http://localhost:5173")
    page.wait_for_timeout(2000) # give dev server time to load

    # Click the "Sign in" button in the header that opens AuthModal
    page.get_by_role("banner").get_by_role("button", name="Sign in").click()
    page.wait_for_timeout(1000)

    # Click the "Email" label to verify it focuses the input
    page.get_by_text("Email", exact=True).click()
    page.wait_for_timeout(500)

    # Fill invalid email and trigger error
    page.get_by_label("Email").fill("invalid@email")
    page.get_by_label("Password").fill("123")
    page.get_by_role("button", name="Sign in →").click()
    page.wait_for_timeout(500)

    page.screenshot(path="/home/jules/verification/screenshots/verification.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    import os
    os.makedirs("/home/jules/verification/screenshots", exist_ok=True)
    os.makedirs("/home/jules/verification/videos", exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
