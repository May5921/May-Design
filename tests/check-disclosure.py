"""Run with Python Playwright and Chromium. No network or production writes.
Optional positional argument: current May prototype HTML (tests its legacy toggle).
"""
import argparse
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

FIXTURE = '''<!doctype html><html lang="zh-CN"><meta name="viewport" content="width=device-width, initial-scale=1"><style>
body{font:16px system-ui;margin:16px} .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px} button{font:inherit;min-height:44px} #extras[hidden]{display:none} #toggle{margin:12px 0} section{margin-top:16px}
</style><main><h1>生活</h1><div class="grid" id="base">''' + ''.join(f'<button>{x}</button>' for x in ['扫一扫','收付款','出行','卡包','外卖','购物','骑行','日程']) + '''</div><button id="toggle" aria-expanded="false" aria-controls="extras">全部服务</button><div id="extras" class="grid" hidden>''' + ''.join(f'<button>{x}</button>' for x in ['火车票','旅行','文件','短视频','设置']) + '''</div><section id="orders"><h2>进行中的订单</h2><button>午餐外卖</button></section><section><h2>今天的日程</h2></section></main><script>
const t=document.querySelector('#toggle'),e=document.querySelector('#extras');
function setExpanded(next){if(!next&&e.contains(document.activeElement))t.focus();e.hidden=!next;t.setAttribute('aria-expanded',String(next));t.textContent=next?'收起服务':'全部服务'}
t.addEventListener('click',()=>setExpanded(e.hidden));
</script></html>'''

def run(page, width, source):
    page.set_content(source or FIXTURE)
    if source:
        page.locator('[data-a="nav:life"]').click()
        t=page.locator('[data-a="toggleServices"]'); base=page.locator('#life-services [data-a]'); orders=page.get_by_role('heading',name='进行中的订单')
        names=lambda: base.all_text_contents()
        extra=lambda: base.count()
    else:
        t=page.locator('#toggle'); base=page.locator('#base button'); orders=page.locator('#orders h2')
        names=lambda: base.all_text_contents()
        extra=lambda: base.count()+page.locator('#extras button:visible').count()
    first=names()[:8]; y=orders.bounding_box()['y']; checks={'initial':extra()==8 and t.get_attribute('aria-expanded')=='false'}
    t.focus();page.keyboard.press('Enter')
    checks.update(expands=extra()==13 and t.get_attribute('aria-expanded')=='true',same_first_eight=names()[:8]==first,orders_move_down=orders.bounding_box()['y']>y,no_overlay=page.locator('.shade,[aria-modal="true"]').count()==0,focus_retained=t.evaluate('(el)=>el===document.activeElement'))
    if not source:
        page.keyboard.press('Tab');checks['next_focus_reaches_extra']=page.locator('#extras button').first.evaluate('(el)=>el===document.activeElement')
    t.focus();page.keyboard.press('Space')
    checks.update(collapses=extra()==8 and t.get_attribute('aria-expanded')=='false',orders_restore=abs(orders.bounding_box()['y']-y)<1,collapse_focus=t.evaluate('(el)=>el===document.activeElement'))
    return {'width':width,'checks':checks}

def main():
    p=argparse.ArgumentParser();p.add_argument('prototype',nargs='?');args=p.parse_args();source=Path(args.prototype).read_text() if args.prototype else None
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox']);results=[]
        for width in (360,390,430):
            page=browser.new_page(viewport={'width':width,'height':844},has_touch=True,is_mobile=True);page.route('**/*',lambda r:r.abort());results.append(run(page,width,source));page.close()
        version=browser.version;browser.close()
    print(json.dumps({'target':'prototype offline fallback' if source else 'native HTML reference fixture','chromium':version,'results':results},ensure_ascii=False,indent=2));return 0 if all(all(r['checks'].values()) for r in results) else 1

if __name__=='__main__':raise SystemExit(main())
