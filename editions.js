function configureEdition(stories,asset,icon){
  const get=selector=>document.querySelector(selector)
  const edition=document.documentElement.dataset.edition
  const cover=get('.cover .page'),header=get('header'),bio=get('.summary p'),title=get('h1')
  const work=get('#projects'),gallery=get('.gallery'),lab=get('#lab'),heading=get('.heading')
  const hero=get('.hero'),gliderTools=get('.glider-tools')
  const cards=[...gallery.querySelectorAll('.feature')].map(element=>{
    const link=element.querySelector('.project'),key=link.hash.slice(1)
    return {element,link,key,story:stories[key],image:link.querySelector('img'),summary:link.querySelector('p').textContent}
  })
  function element(tag,style,html){
    const node=document.createElement(tag)
    node.className=style
    node.innerHTML=html
    return node
  }
  function moveGlider(){
    const tray=element('div','study','<h2>Glider study</h2>')
    tray.append(hero,gliderTools)
    lab.querySelector('.page').prepend(tray)
    lab.classList.add('pair')
  }
  if(edition==='hangar'){
    moveGlider()
    const desk=element('div','desk',''),index=element('div','index',''),stage=element('div','spotlight','')
    const items=element('div','choices','')
    items.setAttribute('aria-label','Preview a project')
    index.append(title,bio,items)
    const buttons=cards.map(({story},position)=>{
      const label=element('button','choice',`<span>${String(position+1).padStart(2,'0')}</span>${story.title}${icon('arrow')}`)
      label.onclick=()=>choose(position)
      items.append(label)
      return label
    })
    const subject=element('button','subject','<img alt="">')
    const caption=element('div','caption',`<p aria-live="polite"></p><div><a class="project" href="#">Read case ${icon('arrow')}</a><button class="inspect">${icon('cube')} Inspect in 3D</button></div>`)
    stage.append(subject,caption)
    function choose(position){
      const {story,image,key,summary}=cards[position]
      buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===position)))
      const photo=subject.querySelector('img')
      photo.src=image.src
      photo.alt=image.alt
      if(story.model)subject.dataset.view=story.model
      else delete subject.dataset.view
      subject.onclick=story.model?null:()=>caption.querySelector('a').click()
      subject.setAttribute('aria-label',story.model?`Explore ${story.title} in 3D`:`Read ${story.title}`)
      caption.querySelector('p').textContent=summary
      caption.querySelector('a').href='#'+key
      const inspect=caption.querySelector('button')
      inspect.hidden=!story.model
      if(story.model)inspect.dataset.view=story.model
      else delete inspect.dataset.view
    }
    desk.append(index,stage)
    desk.id='projects'
    work.removeAttribute('id')
    cover.replaceChildren(header,desk)
    const extra=element('div','desk-foot','')
    extra.append(get('#work .note'),get('.portfolio-pdf'))
    cover.append(extra)
    work.remove()
    choose(Math.max(0,cards.findIndex(card=>card.key==='kestrel')))
  }
  if(edition==='folio'){
    const plate=element('div','plan-sheet',`<button data-view="sailplane" aria-label="Inspect glider illustration in 3D"><img class="plan" alt="Plan view of a glider with one wing uncovered"><img class="elevation" alt="Front elevation"></button><span>Concept glider<br>Plan and front elevation</span>`)
    plate.querySelector('.plan').src=asset('assets/plan.webp')
    plate.querySelector('.elevation').src=asset('assets/front.webp')
    const key=element('div','folio-key',`<button class="change-plate" aria-pressed="false">Show render</button><button class="inspect" data-view="sailplane">${icon('cube')} Inspect in 3D</button>`)
    key.querySelector('button').onclick=event=>{
      const render=cover.classList.toggle('rendered')
      event.currentTarget.setAttribute('aria-pressed',String(render))
      event.currentTarget.textContent=render?'Show drawings':'Show render'
    }
    const spread=element('div','folio-intro','')
    spread.append(plate,hero,bio,key)
    cover.replaceChildren(header,title,spread)
    hero.querySelector('img').src=asset('assets/sailplaneopen.webp')
    cards.forEach(({link,element:card,image,story},index)=>{
      const art=link.querySelector('.art')
      if(story.model){
        const drawing=element('img','etch','')
        drawing.alt=''
        drawing.loading='lazy'
        drawing.onerror=()=>{drawing.remove();image.style.opacity=1}
        drawing.src=asset(`assets/plate-${story.model}.webp`)
        art.append(drawing)
      }else image.style.opacity=1
      const heading=link.querySelector('h3')
      const copy=element('div','abstract',`<em>Fig. ${index+1}</em>`)
      copy.append(heading,link.querySelector('p'))
      link.append(copy)
      if(story.model)card.querySelector('.inspect').innerHTML=`${icon('cube')} Inspect in 3D`
    })
  }
  if(edition==='atlas'){
    moveGlider()
    const rail=element('div','rail','')
    rail.append(get('.brand'),title,bio)
    const links=get('nav')
    links.append(get('.portfolio-pdf'))
    rail.append(links)
    cover.replaceChildren(rail)
    const catalog=element('div','catalog','')
    get('main').prepend(catalog)
    catalog.append(get('.cover'),get('#work'))
    heading.classList.add('visually-hidden')
    cards.forEach(({element:card,link,story},index)=>{
      const label=link.querySelector('h3')
      const caption=element('div','poster-copy',`<span>${String(index+1).padStart(2,'0')}</span>`)
      caption.append(label)
      link.prepend(caption)
      if(story.model)card.querySelector('.inspect').innerHTML=`${icon('cube')} View in 3D`
      link.querySelector('p').insertAdjacentHTML('beforeend',` <strong>Read case ${icon('arrow')}</strong>`)
    })
  }
}
