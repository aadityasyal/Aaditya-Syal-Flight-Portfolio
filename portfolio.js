const find = selector => document.querySelector(selector)
const asset = path => window.portableAssets?.[path] || path
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const stories = {
  aeromap: {
    still:'assets/joe-flyden-in-air.JPG',alt:'AeroMAP fixed-wing VTOL UAS flying in the air',
    title:'AeroMAP: UAS Development',meta:'Avionics Mission Systems Lead · September 2023 – May 2024',
    caption:'AeroMAP fixed-wing VTOL UAS in flight.',
    intro:'Designed and built a fully autonomous fixed-wing VTOL UAS for aerial photography and search operations, leading avionics integration, mission planning, final assembly and system testing while ensuring timely project delivery within budget.',
    sections:[
      ['Key Responsibilities',[
        'Evaluated and selected avionics components based on aircraft design and mission requirements.',
        'Developed the ground control station configuration and autonomous mission planning strategy.',
        'Configured and calibrated flight control parameters, navigation systems and communication interfaces.',
        'Led avionics integration and final aircraft assembly, ensuring compatibility between mechanical and electronic systems.',
        'Conducted ground and flight testing, identified technical issues and implemented corrective solutions.',
        'Coordinated with multidisciplinary team members to ensure timely project delivery within budget and resource constraints.'
      ]],
      ['Key Achievements',[
        'Successfully designed, built and flew a fixed-wing VTOL UAS.',
        'Successfully integrated avionics, flight control, navigation and mission systems into the aircraft.',
        'Configured autonomous mission planning and optimised flight control parameters.',
        'Resolved technical challenges during system integration, assembly and testing.',
        'Delivered a functional aircraft within the allocated project timeline and budget.'
      ]],
      ['Lessons & Skills Learned',[
        'Avionics & Flight Control: Understanding aircraft electronics, flight controllers, sensors and navigation systems.',
        'Systems Integration: Integrating mechanical, electrical and software subsystems into a functional aircraft.',
        'Autonomous Mission Planning: Configuring flight missions, waypoints and operational parameters.',
        'Testing & Troubleshooting: Identifying system faults and implementing practical engineering solutions.',
        'Engineering Decision-Making: Evaluating design alternatives against performance, cost and operational requirements.',
        'Project Management & Leadership: Managing technical responsibilities, coordinating team activities and delivering against deadlines.',
        'Aircraft Development: Gained hands-on experience across the aircraft development lifecycle, from conceptual design to manufacturing, assembly and flight testing.'
      ]]
    ]
  },
  mav: {
    still:'assets/mav.svg',alt:'Illustrative airfoil profile and flow line diagram, not an original XFoil analysis result',
    title:'MAV wing aerodynamic design',meta:'University of Sheffield · Aerodynamics design project',
    caption:'Educational schematic. Replace with the original XFoil polar plots, selected airfoil and design report when available.',
    intro:'I explored wing-section choices for a micro air vehicle using XFoil, using aerodynamic analysis to understand lift, drag and the compromises behind a practical wing design.',
    sections:[
      ['Design question','Airfoil performance depends on the operating Reynolds number, lift requirement and drag budget. I used XFoil-based comparisons to inform the selection and assessment of the wing section.'],
      ['Engineering evidence to add','The project would benefit from its original lift–drag polar, operating Reynolds number, angle-of-attack range and an explanation of why the final section was chosen. These figures have not been recreated or invented.'],
      ['Skills developed','Airfoil analysis, aerodynamic trade-offs, XFoil, interpreting simulation output and communicating design rationale.']
    ]
  },
  airframe: {
    model:'drone', title:'Medical eVTOL airframe', meta:'Structural Design Engineer, Seveco Global Ltd · 2025 – present (start month to confirm)',
    caption:'Independent illustration, not Seveco geometry. In Parts, isolate a motor and separate its bell from the stator.',
    intro:'I contribute structural design and analysis for a proof-of-concept medical eVTOL aircraft. My work includes the fuselage, motor-arm supports, CAD interfaces, drawings and design iterations for a planned tethered test. The aircraft is not presented as having completed flight testing.',
    sections:[
      ['Why the tether matters','A tether limits how far the aircraft can rise, but it also pulls on the frame. Where that force enters the structure matters as much as its magnitude. I include tether reaction, thrust, ground contact, asymmetric loading and landing in the preliminary load envelope. The tethered hop is a planned test.'],
      ['What changes in CAD','I check stress, deflection and buckling separately. A part can stay below its stress limit but still move too far at an interface. I use these results to inform CAD geometry, interface dimensions and manufacturing decisions.'],
      ['Materials and interfaces','The preliminary configuration uses CFRP structural elements and aluminium connection points. Composite laminate properties, joint bearing loads, manufacturing processes and final validation remain important design checks.'],
      ['Skills developed','SolidWorks assemblies and drawings, structural load cases, preliminary FEA, material trade-offs, GD&T, DFM and multidisciplinary technical reviews.']
    ],
    exercise:'Move a load along a support',
    inputs:[['Force',10,100,50,'N'],['Lever arm',25,300,150,'mm']],
    caveat:'Illustrative static cantilever, not aircraft data. A perpendicular point force produces a root moment M = F × L. Self-weight and dynamic effects are excluded. The sketch is not a deflection plot.',
    draw([force,arm]) {
      const point=40+arm*1.12, top=91-force*.7
      return diagram('A point load on a fixed cantilever',`<path d="M40 50V140 M40 100H376" stroke-width="6"/><path d="M${point} ${top}V95m-8-10 8 10 8-10" stroke="var(--accent)" stroke-width="4"/><path d="M40 133H${point}m0-7v14"/><text x="${(40+point)/2}" y="161">${arm} mm</text>`) + `Root moment: <strong>${(force*arm/1000).toFixed(2)} N·m</strong>`
    }
  },
  kestrel: {
    model:'wing', title:'Project: Kestrel',meta:'Wing Engineer · August 2023 – June 2024',
    caption:'Illustrative cutaway. The rib spacing, shape and materials are conceptual.',
    intro:'I worked as part of a 6-member engineering team to design and optimise the wing structures for a fully autonomous, VTOL-capable UAS for the IMechE UAS Challenge 2024. My role involved creating 3D CAD models for wing ribs and spars, performing structural analysis, and manufacturing prototypes using industry-standard tools and workflows.',
    sections:[
      ['Key Responsibilities',[
        'Designed wing ribs, spars, and modular wing components using Autodesk Fusion 360.',
        'Performed structural & aerodynamical analysis including static stress, buckling, and deflection tests to ensure structural integrity.',
        'Manufactured prototypes by producing laser-cut components and assembling full-scale wing structures for testing and final integration.',
        'Optimised designs for weight, manufacturability, and performance through iterative development and engineering problem-solving.'
      ]],
      ['Achievements',[
        'Successfully delivered a fully functional wing structure under strict time deadlines.',
        'Improved wing manufacturability and reduced structural issues through design optimisation and rapid prototyping.'
      ]],
      ['Lessons & Skills Learned',[
        'Strengthened expertise in CAD design, structural & aerodynamic analysis, and prototype manufacturing.',
        'Enhanced problem-solving, teamwork, and time-management skills in a fast-paced engineering project environment.',
        'Improved understanding of aerodynamic and structural trade-offs in wing design for UAV applications.'
      ]],
      ['Tools Used',[
        'CAD & Design: Autodesk Fusion 360',
        'Structural Analysis: Fusion 360 (FEA)',
        'Aerodynamic Analysis: ANSYS Fluent, OpenVSP (CFD)'
      ]]
    ],
    presentation:{title:'Project Kestrel',asset:'kestrel-presentation',slideCount:9},
    exercise:'Sketch a rib section',
    inputs:[['Chord',160,360,240,'mm'],['Hole diameter',4,10,8,'mm']],
    caveat:'Independent geometry example, not a Kestrel drawing. Symmetric 12% section sampled at 200 points. Net area subtracts three circular cut-outs. No spar slots, tolerances or strength checks. Not for manufacture.',
    draw([chord,diameter]) {
      const {outline,holes,area}=rib(chord,diameter)
      const points=outline.map(point=>point.join(',')).join(' ')
      const circles=holes.map(centre=>`<circle cx="${centre}" r="${diameter/2}" fill="var(--accent)"/>`).join('')
      return diagram('Section with three circular cut-outs',`<g transform="translate(${200-chord/2} 81)"><polygon points="${points}" fill="white"/>${circles}</g><path d="M${200-chord/2} 126h${chord}m0-6v12m-${chord} 0v-12"/><text x="200" y="154">${chord} mm</text>`)+`Net section: <strong>${Math.round(area).toLocaleString('en-GB')} mm²</strong>`
    }
  },
  crane: {
    model:'crane', title:'Lightweight Crane Mechanism',meta:'CAD Engineer · February 2023 – May 2023',
    caption:'Illustrative truss and hoist, not the 51 g specimen. Separate the sides to see how the cross ties and braces connect them.',
    intro:'As part of an Engineering Design Challenge on lightweight crane mechanisms, I designed and manufactured plywood structures capable of lifting an 18 kg load. Using CAD modelling, analytical methods, and Finite Element Analysis (FEA), I optimised structural performance, analysed failure modes, and improved overall weight efficiency.',
    sections:[
      ['Key Responsibilities',[
        'Designed and manufactured a 51 g plywood structure that successfully lifted 18 kg, achieving a top-10 ranking in weight efficiency.',
        'Performed FEA simulations to assess stress, buckling behaviour, and critical failure points, ensuring a high safety factor.',
        'Applied analytical calculations and simulation techniques to identify structural weaknesses and refine design choices.'
      ]],
      ['Achievement',[
        'Successfully built a 51 g structure that lifted 18 kg, achieving a top-10 ranking in the whole cohort for weight efficiency.'
      ]],
      ['Lessons & Skills Learned',[
        'Strengthened understanding of lightweight structural design and failure mechanics, complemented by practical experience applying FEA for design validation and iterative optimisation.',
        'Developed teamwork, communication, leadership, and attention-to-detail skills in a competitive engineering environment.'
      ]],
      ['Tools Used',[
        'CAD: Autodesk Fusion 360',
        'Finite Element Analysis: Fusion 360 Simulation'
      ]]
    ],
    presentation:{title:'Lightweight Crane Mechanism',asset:'crane-presentation',slideCount:9},
    exercise:'What would five extra grams cost?',
    inputs:[['Added mass',0,30,5,'g']],
    caveat:'Arithmetic comparison only. Holding the reference mass at 18 kg does not establish that another structure could carry it.',
    draw([added]) {
      const ratio=18000/(51+added)
      return diagram('Mass ratios for original and hypothetical structures',`<text x="15" y="32" text-anchor="start">51 g · 353:1</text><path d="M15 59H368" stroke-width="13"/><text x="15" y="106" text-anchor="start">${51+added} g · ${Math.round(ratio)}:1</text><path d="M15 133h${ratio}" stroke-width="13" stroke="var(--accent)"/>`)+`Ratio reduction: <strong>${(100*added/(51+added)).toFixed(1)}%</strong>`
    }
  },
  helical: {
    model:'coil',title:'CFD Modelling of Helical Pipes',meta:'Dissertation · September 2024 – May 2025',
    caption:'Copper is a material illustration. The moving marker traces the tube, not a CFD solution.',
    intro:'As part of my dissertation research, I conducted CFD modelling of helical pipes to investigate how geometric parameters (such as coil diameter, pipe diameter, curvature ratio, and coil pitch) affect heat transfer and pressure drop performance.',
    sections:[
      ['Key Responsibilities',[
        'Developed multiple CAD models of helical pipes with varying geometric parameters.',
        'Performed CFD simulations to analyse conjugate heat transfer and pressure drop behaviour across different geometries.',
        'Carried out extensive literature research to understand how helical geometry influences thermal–fluid dynamics in applications such as heat exchangers and steam generators.'
      ]],
      ['Achievements',[
        'Successfully modelled and simulated multiple helical pipe configurations with reliable and consistent results.',
        'Produced a well-structured dissertation demonstrating strong technical understanding and the ability to apply CFD to real engineering problems.',
        'Received an excellent project grade and special recognition from my supervisor for the high quality of analysis and technical depth.'
      ]],
      ['Skills & Lessons Learnt',[
        'Gained a strong understanding of secondary flows, flow visualisation, heat transfer enhancement, and comparisons between helical and straight pipe behaviour.',
        'Developed advanced competency in Computational Fluid Dynamics, including turbulence modelling, meshing strategies, and solver setup and convergence methods.',
        'Enhanced ability to interpret simulation outputs, validate results, and draw meaningful engineering conclusions.',
        'Strengthened organisational, problem-solving, critical-thinking, and project management skills by independently planning and executing the entire project.'
      ]],
      ['Tools Used',[
        'CAD Modelling: Fusion 360',
        'CFD Simulation & Post-Processing: ANSYS Fluent, CFD-Post',
        'Data Analysis: MATLAB, Microsoft Excel',
        'Technical Documentation: Microsoft Word, Microsoft PowerPoint'
      ]]
    ],
    presentation:{title:'Dissertation Presentation',asset:'dissertation-presentation',slideCount:14},
    report:{title:'Dissertation Report',file:'assets/Dissertation - Report.pdf',preview:'assets/dissertation-report-cover.png'},
    exercise:'How much tube makes a coil?',
    inputs:[['Turns',2,12,6,''],['Centreline diameter',40,160,90,'mm'],['Pitch per turn',12,45,24,'mm']],
    caveat:'Geometry only, not dissertation results. Centreline length = turns × √((π × diameter)² + pitch²). Excludes straight ends, fittings and bend allowances.',
    draw([turns,diameter,pitch]) {
      const radius=diameter/2,scale=Math.min(350/(turns*pitch+radius),147/(diameter+.23*turns*pitch))
      const path=Array.from({length:turns*80+1},(_,index)=>{
        const phase=index*Math.PI/40, advance=(index/80-turns/2)*pitch
        const left=200+scale*(.92*advance+.36*radius*Math.cos(phase))
        const top=90+scale*(-.23*advance+radius*Math.sin(phase))
        return `${index?'L':'M'}${left.toFixed(2)},${top.toFixed(2)}`
      })
      return diagram('Isometric view of the helix',`<path d="${path.join(' ')}" stroke="var(--accent)" stroke-width="4"/>`)+`Tube length: <strong>${Math.round(turns*Math.hypot(Math.PI*diameter,pitch)).toLocaleString('en-GB')} mm</strong>`
    }
  }
}

function diagram(label,content){
  return `<svg viewBox="0 0 400 180" role="img" aria-label="${label}" text-anchor="middle">${content}</svg>`
}

function rib(chord,diameter){
  const outline=Array.from({length:200},(_,index)=>{
    const fraction=(1-Math.cos(index*Math.PI/100))/2
    const ordinate=.6*chord*(.2969*Math.sqrt(fraction)-.126*fraction-.3516*fraction**2+.2843*fraction**3-.1036*fraction**4)
    return [fraction*chord,index<100?ordinate:-ordinate]
  })
  const holes=[.17,.36,.54].map(fraction=>fraction*chord)
  const area=Math.abs(outline.reduce((sum,[axial,height],index)=>{
    const [nextAxial,nextHeight]=outline[(index+1)%outline.length]
    return sum+axial*nextHeight-height*nextAxial
  },0))/2-holes.length*Math.PI*(diameter/2)**2
  return {outline,holes,area}
}

function exportRib([chord,diameter]){
  const {outline,holes}=rib(chord,diameter)
  const codes=[0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1015',9,'$INSUNITS',70,4,0,'ENDSEC',0,'SECTION',2,'ENTITIES']
  codes.push(0,'LWPOLYLINE',100,'AcDbEntity',8,'0',100,'AcDbPolyline',90,outline.length,70,1)
  for(const [axial,height] of outline) codes.push(10,axial.toFixed(6),20,height.toFixed(6))
  for(const centre of holes) codes.push(0,'CIRCLE',100,'AcDbEntity',8,'0',100,'AcDbCircle',10,centre,20,0,30,0,40,diameter/2)
  codes.push(0,'ENDSEC',0,'EOF','')
  const url=URL.createObjectURL(new Blob([codes.join('\r\n')],{type:'application/dxf'}))
  const download=document.createElement('a')
  download.href=url
  download.download=`example-rib-${chord}mm-holes-${diameter}mm.dxf`
  download.click()
  setTimeout(()=>URL.revokeObjectURL(url),10000)
}

const story=find('#story'),viewer=find('#viewer'),chooser=find('#model')
let previousFocus,engineReady
const storyKey=()=>Object.hasOwn(stories,location.hash.slice(1))?location.hash.slice(1):null

function route(){
  const key=storyKey(),project=stories[key]
  if(viewer.open)viewer.close()
  const openPresentation=find('#story .presentation-viewer[open]')
  if(openPresentation)openPresentation.close()
  document.title=`${project?project.title+' — ':''}Aaditya Syal — Aerospace Design Engineer`
  if(!project){
    if(!story.hidden){
      story.hidden=true
      find('main').hidden=false
      find('footer').hidden=false
      window.scrollTo(0,history.state?.returnY||0)
      previousFocus?.focus({preventScroll:true})
    }
    return
  }
  const keys=Object.keys(stories),next=keys[(keys.indexOf(key)+1)%keys.length]
  const alternate=project.model==='engine'?'0':'1'
  const visual=project.model?`<button data-view="${project.model}" aria-label="Open ${project.title} illustration in 3D"><img alt="${project.title} concept" src="${asset(`assets/${project.model}.webp`)}"></button>
    <button id="separate" aria-pressed="false">${project.model==='engine'?'Assemble':'Separate parts'}</button>`:`<img src="${asset(project.still)}" alt="${project.alt}">`
  find('#story article').innerHTML=`
    <div class="case-head page"><div class="case-title"><h1 id="story-name" tabindex="-1">${project.title}</h1>
      <p class="meta">${project.meta}</p><p class="lead">${project.intro}</p>
      ${project.model?`<button class="inspect" data-view="${project.model}">${icon('cube')} Inspect in 3D</button>`:''}</div>
    <figure class="${project.model||'still'}">
      <div class="art">${visual}</div>
      <figcaption>${project.caption}</figcaption>
    </figure></div>
    <div class="case-details page"><div class="case-notes">
      ${project.sections.map(([heading,text])=>`<h2>${heading}</h2>${Array.isArray(text)?`<ul>${text.map(item=>`<li>${item}</li>`).join('')}</ul>`:`<p>${text}</p>`}`).join('')}
    </div>
      ${project.draw||project.presentation||project.report?`<div class="case-side">
      ${project.draw?`<section class="experiment">
        <h2>${project.exercise}</h2><div id="result"></div>
        ${project.inputs.map(([label,min,max,value],index)=>`<label>${label}<output for="param${index}"></output><input type="range" id="param${index}" min="${min}" max="${max}" value="${value}"></label>`).join('')}
        <p class="note">${project.caveat}</p>
        ${key==='kestrel'?`<button class="action" id="export">Download example DXF ${icon('download')}</button>`:''}
      </section>`:''}
      ${project.presentation||project.report?`<section class="case-documents" aria-labelledby="documents-title">
        <h2 id="documents-title">Project documents</h2>
        <div class="document-grid">
          ${project.presentation?`<button class="document-card" data-presentation aria-label="View the PDF presentation, ${project.presentation.slideCount} slides">
            <img src="${asset(`assets/${project.presentation.asset}/slide-01.png`)}" alt="" loading="lazy">
            <span class="document-card-copy"><strong>${project.presentation.title}</strong><span>PDF · View slides</span></span>
          </button>`:''}
          ${project.report?`<a class="document-card report-card" href="${asset(project.report.file)}" target="_blank" rel="noopener" aria-label="Open the dissertation report PDF">
            <img src="${asset(project.report.preview)}" alt="" loading="lazy">
            <span class="document-card-copy"><strong>${project.report.title}</strong><span>PDF · View report</span></span>
          </a>`:''}
        </div>
        ${project.presentation?`
        <dialog class="presentation-viewer" aria-label="${project.presentation.title} presentation viewer">
          <div class="presentation-toolbar"><h2 class="presentation-title"></h2><button class="dismiss presentation-close" aria-label="Close presentation viewer" autofocus>${icon('close')}</button></div>
          <img class="presentation-slide" alt="">
          <div class="presentation-controls"><button class="presentation-previous" aria-label="Previous slide">Previous</button><output class="presentation-status" aria-live="polite"></output><button class="presentation-next" aria-label="Next slide">Next</button></div>
        </dialog>`:''}
      </section>`:''}
      </div>`:''}
    </div>
    <div class="page case-end"><a class="next" href="#${next}">Next: ${stories[next].title} ${icon('arrow')}</a></div>`
  if(project.model)find('#separate').onclick=event=>{
    const button=event.currentTarget,show=button.getAttribute('aria-pressed')==='false'
    button.setAttribute('aria-pressed',String(show))
    button.textContent=show?'Original view':project.model==='engine'?'Assemble':'Separate parts'
    find('article img').src=asset(`assets/${project.model}${show?alternate:''}.webp`)
  }
  const inputs=[...story.querySelectorAll('input')]
  const values=()=>inputs.map(input=>input.valueAsNumber)
  function calculate(){
    inputs.forEach((input,index)=>{
      const display=`${input.value} ${project.inputs[index][4]}`.trim()
      input.previousElementSibling.value=display
      input.setAttribute('aria-valuetext',display)
    })
    find('#result').innerHTML=project.draw(values())
  }
  inputs.forEach(input=>input.oninput=calculate)
  if(key==='kestrel')find('#export').onclick=()=>exportRib(values())
  if(project.presentation){
    const presentation=project.presentation
    const presentationDialog=story.querySelector('.presentation-viewer')
    const presentationSlide=presentationDialog.querySelector('.presentation-slide')
    const presentationStatus=presentationDialog.querySelector('.presentation-status')
    const previousSlide=presentationDialog.querySelector('.presentation-previous')
    const nextSlide=presentationDialog.querySelector('.presentation-next')
    const slideCount=presentation.slideCount
    let activeSlide=0
    const showSlide=index=>{
      activeSlide=Math.max(0,Math.min(index,slideCount-1))
      const source=asset(`assets/${presentation.asset}/slide-${String(activeSlide+1).padStart(2,'0')}.png`)
      presentationSlide.src=source
      presentationSlide.alt=`${presentation.title} PDF presentation, slide ${activeSlide+1} of ${slideCount}`
      presentationStatus.textContent=`Slide ${activeSlide+1} of ${slideCount}`
      previousSlide.disabled=activeSlide===0
      nextSlide.disabled=activeSlide===slideCount-1
    }
    story.querySelector('[data-presentation]').onclick=()=>{
      presentationDialog.querySelector('.presentation-title').textContent=`${presentation.title} · PDF`
      showSlide(0)
      presentationDialog.showModal()
    }
    previousSlide.onclick=()=>showSlide(activeSlide-1)
    nextSlide.onclick=()=>showSlide(activeSlide+1)
    presentationDialog.querySelector('.presentation-close').onclick=()=>presentationDialog.close()
    presentationDialog.addEventListener('click',event=>{
      if(event.target===presentationDialog)presentationDialog.close()
    })
    const handlePresentationKeydown=event=>{
      if(!presentationDialog.open)return
      if(event.key==='ArrowLeft'){event.preventDefault();showSlide(activeSlide-1)}
      if(event.key==='ArrowRight'){event.preventDefault();showSlide(activeSlide+1)}
    }
    document.addEventListener('keydown',handlePresentationKeydown)
    presentationDialog.addEventListener('close',()=>document.removeEventListener('keydown',handlePresentationKeydown),{once:true})
  }
  if(project.draw)calculate()
  find('main').hidden=true
  find('footer').hidden=true
  story.hidden=false
  find('#share-case').hidden=location.protocol==='file:'
  find('#share-case').textContent='Copy project link'
  window.scrollTo(0,0)
  find('#story-name').focus({preventScroll:true})
}

function closeStory(){
  if(history.state?.project)history.back()
  else {
    history.replaceState(null,'',location.pathname+location.search+'#projects')
    route()
    find('#projects').scrollIntoView()
  }
}
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!story.hidden&&!viewer.open)closeStory()
})
find('#story .dismiss').onclick=closeStory
find('#share-case').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);find('#share-case').textContent='Link copied'}
  catch{window.prompt('Copy this project link',location.href)}
}
const whiteLayerTrigger=find('[data-white-layer-presentation]')
if(whiteLayerTrigger){
  const dialog=find('#white-layer-presentation')
  const slide=dialog.querySelector('.white-layer-slide')
  const status=dialog.querySelector('.white-layer-status')
  const previous=dialog.querySelector('.white-layer-previous')
  const next=dialog.querySelector('.white-layer-next')
  let activeSlide=0
  const showSlide=index=>{
    activeSlide=Math.max(0,Math.min(index,9))
    slide.src=asset(`assets/white-layer-presentation/slide-${String(activeSlide+1).padStart(2,'0')}.png`)
    slide.alt=`White Layer Formation presentation, slide ${activeSlide+1} of 10`
    status.textContent=`Slide ${activeSlide+1} of 10`
    previous.disabled=activeSlide===0
    next.disabled=activeSlide===9
  }
  whiteLayerTrigger.onclick=()=>{
    showSlide(0)
    dialog.showModal()
  }
  previous.onclick=()=>showSlide(activeSlide-1)
  next.onclick=()=>showSlide(activeSlide+1)
  dialog.querySelector('.white-layer-close').onclick=()=>dialog.close()
  dialog.addEventListener('click',event=>{
    if(event.target===dialog)dialog.close()
  })
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'){event.preventDefault();showSlide(activeSlide-1)}
    if(event.key==='ArrowRight'){event.preventDefault();showSlide(activeSlide+1)}
  })
}
find('#viewer .dismiss').onclick=()=>viewer.close()
viewer.addEventListener('click',event=>{
  if(event.target!==viewer)return
  const rect=viewer.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom){
    viewer.close()
  }
})
document.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(link&&Object.hasOwn(stories,link.hash.slice(1))&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault()
    if(!story.hidden)history.replaceState(history.state,'',link.hash)
    else {
      previousFocus=link
      history.replaceState({returnY:window.scrollY},'',location.href)
      history.pushState({project:true},'',link.hash)
    }
    route()
  }
  const launch=event.target.closest('[data-view]')
  if(launch)openModel(launch.dataset.view)
})
find('#skin').onclick=()=>{
  const open=find('.hero').classList.toggle('open')
  find('#skin').setAttribute('aria-pressed',String(open))
  find('.hero').setAttribute('aria-label',open?'Exposed wing ribs and spars. Open glider in 3D':'Open the concept glider in 3D')
}
function sketch(){
  const ratio=find('#fold').valueAsNumber/100
  const lower=157-51*ratio,upper=1+41*ratio
  const angle=degrees=>degrees*Math.PI/180
  const elbow=[180+134*Math.cos(angle(lower)),286-134*Math.sin(angle(lower))]
  const head=[elbow[0]+178*Math.cos(angle(upper)),elbow[1]-178*Math.sin(angle(upper))]
  find('#lamp-lower').setAttribute('transform',`translate(180 286) rotate(${-lower})`)
  find('#lamp-upper').setAttribute('transform',`translate(${elbow}) rotate(${-upper})`)
  find('#lamp-head').setAttribute('transform',`translate(${head})`)
  find('#light-cone').setAttribute('d',`M${head[0]+17} ${head[1]+8}l115 -5 L${head[0]+205} 325 H${head[0]-50}Z`)
  find('#light-pool').setAttribute('cx',head[0]+75)
  find('#reach').textContent=`Head pivot: ${Math.round(head[0]-180)} mm forward · ${Math.round(286-head[1])} mm up`
}
find('#fold').oninput=sketch
find('#reveal').onclick=()=>{
  const expanded=find('#progress').classList.toggle('revealed')
  find('#reveal').setAttribute('aria-expanded',String(expanded))
  find('#reveal').innerHTML=expanded?'Hide concept':`Reveal concept ${icon('arrow')}`
  find('#sketch').hidden=!expanded
}
sketch()
configureEdition(stories,asset,icon)
window.addEventListener('hashchange',route)
route()

function staticView(){
  const expanded=find('#spread').valueAsNumber>=50
  const suffix=chooser.value==='engine'?(expanded?'':'0'):(expanded?'1':'')
  find('.stage img').src=asset(`assets/${chooser.value}${suffix}.webp`)
}
function fallback(){
  find('#parts').hidden=true
  find('#inventory').hidden=true
  find('#part-actions').hidden=true
  find('#spread').disabled=false
  find('.tools').hidden=true
  find('.stage canvas').hidden=true
  find('.stage img').hidden=false
  find('#hint').textContent='3D unavailable. Switch between two rendered views.'
  const slider=find('#spread')
  slider.step=100
  slider.oninput=staticView
  chooser.onchange=staticView
  staticView()
}
async function openModel(name){
  chooser.value=name
  find('#spread').value=name==='engine'?84:0
  find('.stage img').hidden=false
  staticView()
  viewer.showModal()
  if(!engineReady)engineReady=new Promise(resolve=>{
    const script=document.createElement('script')
    script.src=asset('assets/viewer.js')
    script.onload=()=>resolve(window.loadAssembly)
    script.onerror=()=>resolve(null)
    document.head.append(script)
  })
  try {
    const load=await engineReady
    chooser.disabled=false
    if(!viewer.open||chooser.value!==name)return
    if(!load||find('.tools').hidden)return fallback()
    load(name,fallback)
    find('#spin').disabled=false
    if(name==='engine')find('#spin').click()
  }catch(error){fallback()}
}
