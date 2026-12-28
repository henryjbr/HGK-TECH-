// Animações da capa e do contato, sem dependências externas.
;(() => {
  const hero = document.querySelector('.hero')
  const art = hero.querySelector('.art')
  const flow = document.getElementById('flow')
  const rings = document.getElementById('rings')
  const contact = document.getElementById('contato')
  const contactFlow = document.getElementById('contactFlow')
  const contactCtx = contactFlow.getContext('2d')
  const motionButtons = [document.getElementById('motion'), document.getElementById('contactMotion')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const ctx = flow.getContext('2d')
  const gl = rings.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' })

  // Cada tubo segue um círculo cuja altura varia nos cruzamentos das argolas.
  function ringMesh() {
    const segments = 192, sides = 40, radius = .18
    const vertices = [], indices = []
    const { sin, cos, PI, hypot, atan2 } = Math
    const centers = [0, 1, 2].map(index => {
      const phase = PI / 2 + index * 2 * PI / 3
      return { x: .6 * cos(phase), y: .6 * sin(phase), phase }
    })
    const depth = t => .235 * (cos(t) > 0 ? -sin(t) : sin(3*t))

    for (const [id, ring] of centers.entries()) {
      for (let i = 0; i <= segments; i++) {
        const t = i * 2 * PI / segments
        const x = cos(t + ring.phase), y = sin(t + ring.phase)
        const slope = .235 * (cos(t) > 0 ? -cos(t) : 3*cos(3*t))
        const length = hypot(1, slope)
        for (let j = 0; j < sides; j++) {
          const a = j * 2 * PI / sides
          const nz = sin(a) / length
          const nx = x*cos(a) + y*slope*nz, ny = y*cos(a) - x*slope*nz
          const px = ring.x + x + radius*nx, py = ring.y + y + radius*ny
          const pz = depth(t) + radius*nz

          // A proximidade dos outros tubos escurece os pontos de encontro.
          let gap = 1
          for (const other of centers) {
            if (other === ring) continue
            const dx = px - other.x, dy = py - other.y
            const dz = pz - depth(atan2(dy,dx) - other.phase)
            gap = Math.min(gap, hypot(hypot(dx,dy) - 1, dz) - radius)
          }
          const k = vertices.length / 8
          vertices.push(px, py - .15, pz, nx, ny, nz, id, gap)
          if (i === segments) continue
          const next = j === sides - 1 ? k - j : k + 1
          indices.push(k, k + sides, next, next, k + sides, next + sides)
        }
      }
    }
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) }
  }

  function ringRenderer(gl) {
    const vertex = `
      attribute vec3 position, normal;
      attribute float material, gap;
      uniform vec3 tilt;
      varying vec3 n, p, metal;
      varying float space;
      mat2 rotate2d(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c,s,-s,c);
      }
      void main(){
        n = normal;
        p = position;
        p.yz = rotate2d(tilt.x) * p.yz;
        n.yz = rotate2d(tilt.x) * n.yz;
        p.xz = rotate2d(tilt.y) * p.xz;
        n.xz = rotate2d(tilt.y) * n.xz;
        p.xy = rotate2d(tilt.z) * p.xy;
        n.xy = rotate2d(tilt.z) * n.xy;
        gl_Position = vec4(p.xy / 1.88, -p.z * .55, 1.0 - p.z * .067);
        metal = material < .5 ? vec3(.04,.38,1.) :
                material < 1.5 ? vec3(.84,.90,1.) : vec3(.015,.80,1.);
        space = gap;
      }`
    const fragment = `
      precision highp float;
      uniform float time;
      varying vec3 n, p, metal;
      varying float space;

      float band(float x, float width) {
        x /= width;
        return exp(-x*x);
      }
      void main(){
        vec3 N = normalize(n);
        vec3 V = normalize(vec3(-p.xy*.067,1.));
        vec3 R = reflect(-V,N);
        float angle = .28 * sin(time*.72);
        float c = cos(angle), s = sin(angle);
        R.xy = mat2(c,s,-s,c) * R.xy;
        float facing = clamp(dot(N,V),0.,1.);
        float rim = 1. - facing;
        float occlusion = smoothstep(.05,.50,space);
        float height = R.y + .12 * R.x - .15 * p.y;
        float roll = R.z - .17 * R.x + .07 * p.x;

        // Iluminação de estúdio. Faixas finas e painéis largos no metal polido.
        float sky = .12 + .53*smoothstep(-.1,.86,height);
        sky += .43*band(height+.65,.28) + .26*band(roll-.78,.21);
        sky *= .46 + .54*smoothstep(-.52,-.33,roll);
        vec3 color = metal * sky * vec3(.92,.97,1.1);
        color += metal*metal * (.21 + .42*band(roll+.72,.09));
        color += vec3(.008,.036,.11) * (1.-facing);
        float panels = band(roll-.35,.12)*(.45+.55*R.y);
        panels += band(roll+.55,.06)*.29;
        panels += band(height-.74,.09)*smoothstep(-.6,.32,R.z);
        panels += band(R.x-.84,.06)*smoothstep(-.2,.4,R.z);
        panels += 1.4*pow(max(dot(R,normalize(vec3(-.64,.58,.53))),0.),32.);
        panels += 1.5*pow(max(dot(R,normalize(vec3(.82,-.38,.35))),0.),54.);
        panels += .85*pow(max(dot(R,normalize(vec3(-.4,-.85,.2))),0.),37.);
        color += mix(metal,vec3(.94,1.,1.),.72)*panels;
        float edge = .56*band(facing-.24,.06) + .7*rim*rim*rim;
        color += mix(metal,vec3(.67,.91,1.),.6)*edge;
        color *= .27 + .73*occlusion;
        // Comprime o brilho das luzes para preservar os detalhes no prata.
        vec3 shine = max(color - .82, 0.);
        color = min(color, .82) + .22*shine / (shine+.21);
        gl_FragColor = vec4(color,1.);
      }`
    const program = gl.createProgram()
    function compile(type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    compile(gl.VERTEX_SHADER, vertex)
    compile(gl.FRAGMENT_SHADER, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
    gl.useProgram(program)

    const mesh = ringMesh()
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW)
    function attribute(name, size, offset) {
      const location = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset*4)
    }
    attribute('position', 3, 0)
    attribute('normal', 3, 3)
    attribute('material', 1, 6)
    attribute('gap', 1, 7)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    const tilt = gl.getUniformLocation(program, 'tilt')
    const time = gl.getUniformLocation(program, 'time')

    return (t, x, y) => {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform3f(tilt, -.09 + .14*Math.sin(t*.73) + y*.17,
        .15 + .21*Math.sin(t*.54) + x*.23, -.09 + .065*Math.sin(t*.6))
      gl.uniform1f(time, t)
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0)
    }
  }

  // Dois feixes de curvas e partículas em planos de profundidade diferentes.
  const stars = Array.from({ length: 235 }, () => ({
    x: Math.random(), y: Math.random(), size: .35 + Math.random()**3 * 1.35,
    phase: Math.random() * 6.28
  }))

  function drawFlow(ctx, t) {
    if (!ctx) return
    const flow = ctx.canvas
    const behindForm = flow === contactFlow
    const w = flow.clientWidth, h = flow.clientHeight
    const mobile = w <= 740
    const height = mobile ? Math.min(w * .95, 420) : h
    const top = mobile && !behindForm ? h - height - 40 : 0
    ctx.setTransform(flow.width / w, 0, 0, flow.height / h, 0, 0)
    ctx.clearRect(0,0,w,h)
    ctx.globalCompositeOperation = 'lighter'
    for (const star of stars) {
      const x = star.x*w + Math.cos(star.phase + t*.25)*13
      const y = (star.y*h - t*star.size*3 % h + h) % h
      const alpha = .5 + .28*Math.sin(star.phase + t*star.size)
      ctx.globalAlpha = alpha * (behindForm ? .68 : (mobile ? y < top : x < w*.47) ? .28 : 1)
      ctx.beginPath()
      ctx.fillStyle = star.size > 1.45 ? '#80caff' : '#468cec'
      ctx.arc(x,y,star.size,0,Math.PI*2)
      ctx.fill()
      if (star.size > 1.45) {
        ctx.globalAlpha *= .25
        ctx.beginPath()
        ctx.arc(x,y,star.size*2.6,0,Math.PI*2)
        ctx.fillStyle = '#1653bf'
        ctx.fill()
      }
    }

    const light = ctx.createLinearGradient(0,0,w,0)
    light.addColorStop(0, '#1b61f9')
    light.addColorStop(.22, '#0e32a8')
    light.addColorStop(.45, '#175dff')
    light.addColorStop(.62, '#32c2ff')
    light.addColorStop(.8, '#008bff')
    light.addColorStop(1, '#258bff')
    ctx.strokeStyle = light
    ctx.translate(0,top)
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < 38; i++) {
        const u = i / 37
        const swell = Math.sin(t*.42 + u*2.4 + layer*2) * .075
        const peak = Math.sin(t*.53 + u*2 + layer) * .08
        ctx.beginPath()
        if (behindForm) {
          // Duas faixas passam por trás do painel em alturas diferentes.
          const mid = h * (mobile ? .29 + .45*layer + peak : .54 + .23*layer + peak + .14*u)
          const slope = h * (.19 - u*.18 + .06*layer + swell)
          ctx.moveTo(-2, h * (mobile ? .18 + .57*layer + .09*u + swell : .77 + .18*u + swell))
          ctx.bezierCurveTo(w*.19, h*(mobile ? .34 + .55*layer : 1.34 - .25*u), w*.32,mid+slope, w*.49,mid)
          ctx.bezierCurveTo(w*.66,mid-slope, w*.82,h*(.46 - .43*u + .42*layer + swell), w+2,h*(.12 + .3*u + .52*layer + peak))
        } else if (mobile) {
          ctx.moveTo(-2, height*(.42 + .4*u + swell))
          ctx.bezierCurveTo(w*.35,height*(1.13 - u*.57), w*.72,height*(.99 + peak), w+2,height*(.14 + u*.55 + swell))
        } else {
          // Os controles espelhados mantêm a tangente na união das curvas.
          const mid = h*(.89 + .04*u + .03*layer + swell*.7)
          const slope = h*(.09 - .29*u + .12*layer + peak)
          ctx.moveTo(-2, h*(.77 + .18*u + .11*layer + swell))
          ctx.bezierCurveTo(w*.19, h*(1.2 - .28*u + peak), w*.31,mid-slope, w*.48,mid)
          ctx.bezierCurveTo(w*.65,mid+slope, w*.82, h*(.44 + .35*u + swell), w+2, h*(.12 + .44*u + .17*layer + peak))
        }
        ctx.lineWidth = i % 9 === 0 ? 1.35 : .75
        ctx.globalAlpha = (.085 + .25*(1-u)**3) * (layer ? .58 : 1)
        ctx.stroke()
        if (i % 4 === 0) {
          ctx.lineWidth = 12 + i*.65
          ctx.globalAlpha = .023
          ctx.stroke()
        }
      }
    }
    ctx.globalAlpha = 1
  }

  let drawRings = gl && ringRenderer(gl)
  let elapsed = 0, last = 0, frame = 0
  let heroVisible = false, contactVisible = false, paused = reduced.matches
  let targetX = 0, targetY = 0, x = 0, y = 0

  function render() {
    if (contactVisible) drawFlow(contactCtx, elapsed)
    if (!heroVisible) return
    drawFlow(ctx, elapsed)
    if (drawRings) {
      drawRings(elapsed, x, y)
      rings.style.transform = 'translateY(' + 1.5 * Math.sin(elapsed*.94) + '%)'
      art.classList.add('rendered')
    }
  }

  function resizeFlow(canvas) {
    const ratio = Math.min(devicePixelRatio, 1.5, 2400 / canvas.clientWidth)
    const w = Math.round(canvas.clientWidth * ratio)
    const h = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
  }

  function resize() {
    if (heroVisible) {
      resizeFlow(flow)
      const side = Math.min(1220, Math.round(art.clientWidth * 1.75))
      if (side !== rings.width) rings.width = rings.height = side
    }
    if (contactVisible) resizeFlow(contactFlow)
    render()
  }

  function animate(now) {
    frame = requestAnimationFrame(animate)
    if (now - last < 1000 / 30 - 1) return
    elapsed += Math.min(.07, (now - last) / 1000)
    last = now
    x += (targetX - x) * .09
    y += (targetY - y) * .09
    render()
  }

  function sync() {
    cancelAnimationFrame(frame)
    const stopped = paused || document.hidden
    document.documentElement.classList.toggle('motion-paused', paused)
    hero.classList.toggle('paused', stopped || !heroVisible)
    contact.classList.toggle('paused', stopped || !contactVisible)
    const label = paused ? 'Reproduzir animações' : 'Pausar animações'
    for (const button of motionButtons) {
      button.setAttribute('aria-label', label)
      button.title = label
    }
    if (!stopped && (heroVisible || contactVisible)) {
      last = performance.now()
      frame = requestAnimationFrame(animate)
    }
  }

  rings.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    drawRings = null
    art.classList.remove('rendered')
    rings.style.removeProperty('transform')
  })
  rings.addEventListener('webglcontextrestored', () => {
    drawRings = ringRenderer(gl)
    render()
  })
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || paused) return
    targetX = event.clientX / innerWidth * 2 - 1
    targetY = event.clientY / innerHeight * 2 - 1
  })
  hero.addEventListener('pointerleave', () => { targetX = targetY = 0 })

  const panel = document.getElementById('form')
  panel.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || paused) return
    const box = panel.getBoundingClientRect()
    panel.style.setProperty('--light-x', (event.clientX - box.left) + 'px')
    panel.style.setProperty('--light-y', (event.clientY - box.top) + 'px')
  })
  for (const button of motionButtons) {
    button.addEventListener('click', () => { paused = !paused; sync() })
    button.hidden = false
  }
  reduced.addEventListener('change', () => { paused = reduced.matches; sync() })
  document.addEventListener('visibilitychange', sync)

  // Um só ciclo para os dois fundos, ativo apenas onde há algo visível.
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) heroVisible = entry.isIntersecting
      else contactVisible = entry.isIntersecting
    }
    resize()
    sync()
  })
  visibility.observe(hero)
  visibility.observe(contact)
  const observer = new ResizeObserver(resize)
  observer.observe(hero)
  observer.observe(art)
  observer.observe(contact)

  hero.classList.add('running')
  sync()
})()
