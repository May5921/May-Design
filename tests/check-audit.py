"""Offline Chromium fixture tests of the visibility predicate, not Material provenance."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

NEW = (Path(__file__).resolve().parent.parent / 'skills/may-design/scripts/inspect-components.mjs').read_text().replace('export function inspectComponents','function inspectComponents',1)
OLD = '''(tags)=>({components:tags.map(tag=>{const ctor=customElements.get(tag),elements=[...document.querySelectorAll(tag)];const rendered=elements.filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'});return {tag,registered:!!ctor,instances:elements.length,upgraded:!!ctor&&elements.length>0&&elements.every(el=>el instanceof ctor),rendered:rendered.length}}),horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1})'''
TAG = 'md-filled-button'
BUTTON = f'<{TAG}>Save</{TAG}>'
CASES = [
    ('visible', BUTTON, True, True),
    ('unregistered', BUTTON, False, False),
    ('absent', '', True, False),
    ('display-none', f'<div style="display:none">{BUTTON}</div>', True, False),
    ('visibility-hidden', f'<div style="visibility:hidden">{BUTTON}</div>', True, False),
    ('opacity-zero', f'<div style="opacity:0">{BUTTON}</div>', True, False),
    ('content-visibility-hidden', f'<div style="content-visibility:hidden">{BUTTON}</div>', True, False),
    ('intentional-hidden-plus-visible', f'<div hidden>{BUTTON}</div>{BUTTON}', True, True),
    ('horizontal-overflow', f'<div style="width:900px">{BUTTON}</div>', True, False),
]
def passes(report):
    return not report['horizontalOverflow'] and all(x['registered'] and x['upgraded'] and x['rendered'] for x in report['components'])

def main():
    results=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox'])
        version=browser.version
        for width in (360,390,430):
            page=browser.new_page(viewport={'width':width,'height':844})
            page.route('**/*',lambda route:route.abort())
            for name,html,registered,expected in CASES:
                page.goto('about:blank')
                page.set_content(f'<style>body{{margin:0}}{TAG}{{display:inline-block;width:100px;height:40px}}</style>'+html)
                if registered:page.evaluate(f"customElements.define('{TAG}',class extends HTMLElement{{}})")
                a=bool(passes(page.evaluate(OLD,[TAG])))
                b=bool(passes(page.evaluate('('+NEW+')',[TAG])))
                results.append(dict(width=width,case=name,expected=expected,before=a,after=b))
            page.close()
        browser.close()
    print(json.dumps({'browser':version,'before_correct':sum(r['before']==r['expected'] for r in results),'after_correct':sum(r['after']==r['expected'] for r in results),'total':len(results),'rows':results},indent=2))
    return int(not all(r['after']==r['expected'] for r in results))
if __name__=='__main__':raise SystemExit(main())
