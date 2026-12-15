"""Offline interaction smoke test: pip install playwright; set CHROMIUM_PATH if needed."""
from pathlib import Path
import os
import base64
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None, args=['--no-sandbox'])
    checks = 0
    for width in (360, 390, 430, 1280):
        page = browser.new_page(viewport={'width':width,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        # Offline browser policy may block file:// and localhost navigation.
        # Inline only the logo URL; leave all behavior and styling unchanged.
        html = Path(__file__).with_name('index.html').read_text(encoding='utf-8')
        logo = Path(__file__).resolve().parent.parent / 'assets' / 'may-mark.svg'
        data_url = 'data:image/svg+xml;base64,' + base64.b64encode(logo.read_bytes()).decode()
        page.set_content(html.replace('../assets/may-mark.svg', data_url))
        for key, label, expected in [('sessions','Running',1),('files','Document',2),('reading','Unread',2)]:
            page.locator('#tab-'+key).click()
            section = page.locator('#study-'+key)
            expect(section).to_be_visible()
            for variant in ('before','after'):
                panel=section.locator('.'+variant)
                panel.get_by_role('button',name='All',exact=True).click()
                expect(panel.locator('.item')).to_have_count(3)
                panel.get_by_role('button',name=label,exact=True).click()
                expect(panel.locator('.item')).to_have_count(expected)
                first=panel.locator('.item').first
                trigger=first.get_by_role('button')
                trigger.click()
                expect(first.locator('.detail')).to_be_visible()
                expect(trigger).to_have_attribute('aria-expanded','true')
                expect(trigger).to_be_focused()
                trigger.press('Enter')
                expect(first.locator('.detail')).to_be_hidden()
                expect(trigger).to_have_attribute('aria-expanded','false')
                expect(trigger).to_be_focused()
                panel.get_by_role('button',name='All',exact=True).click()
                expect(panel.locator('.item')).to_have_count(3)
                checks += 1
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width,key,'overflow')
        assert not errors, errors
        if os.getenv('CAPTURE_DIR'):
            page.locator('#tab-sessions').click()
            page.screenshot(path=str(Path(os.environ['CAPTURE_DIR']) / f'may-showcase-{width}.png'),full_page=True)
        print(f'{width}px: 6 panel flows passed, no horizontal overflow or page error')
        page.close()
    print(f'{checks}/24 panel flows passed')
    browser.close()
