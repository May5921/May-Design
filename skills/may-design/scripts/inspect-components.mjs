// Serializable browser function, shared by the audit and offline fixture tests.
export function inspectComponents(tags) {
  const visible = el => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    if (typeof el.checkVisibility === 'function') {
      return el.checkVisibility({opacityProperty:true,visibilityProperty:true,contentVisibilityAuto:true});
    }
    if (['hidden','collapse'].includes(getComputedStyle(el).visibility)) return false;
    for (let node=el;node;node=node.parentElement) {
      const css=getComputedStyle(node);
      if (Number(css.opacity)===0 || css.contentVisibility==='hidden') return false;
    }
    return true;
  };
  return {components:tags.map(tag=>{
    const ctor=customElements.get(tag), elements=[...document.querySelectorAll(tag)];
    return {tag,registered:!!ctor,instances:elements.length,
      upgraded:!!ctor&&elements.length>0&&elements.every(el=>el instanceof ctor),
      rendered:elements.filter(visible).length};
  }),horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1};
}
