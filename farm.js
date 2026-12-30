const colors = {
  x:'#482019', b:'#98401e', o:'#e37820', y:'#ffbd32', l:'#ffe77b',
  w:'#fff9d8', r:'#db3032', p:'#ff7260', s:'#ffa66d', f:'#ffcf8f',
  d:'#25365e', u:'#2974b5', a:'#72cbeb', g:'#4d9636', v:'#9bda49'
}
const sprites = {
  heart:`
.xx...xx.
xppxrxxrx
xpwprrrrx
xprrrrrrx
.xrrrrrx.
..xrrrx..
...xrx...
....x....`,
  farmer:`
......xxxxxx......
....xxlllyyyxx....
...xyllylyyyoox...
...xylyyyyyoyox...
...xrrrprrrrbbx...
.xxlllyyyyyyyyyxx.
xllylyyyoyyyoyyyox
xoyyyyyyyyyyyyyyox
.xxbbbbxxbbbbbxxx.
..xxbxbsffxbxbxx..
..xbxsffffffsxbx..
..xfxffxffxffxfx..
...xsppffffppsx...
....xxsffffsxx....
...xrwuxxxxuwrx...
..xprwuaaaauwrbx..
..xrrduuuuududxx..
..xffduyuuyudffx..
..xssduuuuuudssx..
...xxduudduudxx...
....xdddx.xdddx...
...xbbbx..xbbbx...
...xxxx....xxxx...`,
  sun:`
.......o.......
...o..oyo..o...
..oy...o...yo..
...o..ooo..o...
....ooyyyoo....
....oywllyo....
.o.oywlllyyo.o.
oyooyllyyyoooyo
.o.oyyyyyyyo.o.
....oyyyoyo....
....ooyyyoo....
...o..ooo..o...
..oy...o...yo..
...o..oyo..o...
.......o.......`,
  hat:`
..............
.....xxxx.....
...xxlllyx....
...xlylyyox...
..xlyyyyyox...
..xyyyyyoyox..
..xrrrrrrbbx..
.xylppprrrroyx
xllyyyyyyyyyox
xyyoyyoyoyyoox
.xboooooooobx.
..xxxxxxxxxx..`,
  box:`
..xxxxxxxxxx..
.xyyyyyyyyyyx.
xylbooooobolyx
xlobbbbbbboyox
xyoboooooboyox
xxxxxyyyxxxxxx
xoyoxlyyxoyobx
xbobxyxyxbobxx
xoyoxyyyxoyobx
xoyobxxxboyobx
xbobbbbbbbobxx
xxxxxxxxxxxxxx`,
  book:`
...xxxxxxxxxx.
..xprrrrrrrrbx
.xprxpppppprbx
.xprprrrrrprbx
.xprprlyrrprbx
.xprplylyrprbx
.xprprlyrrprbx
.xprprrrrrprbx
.xprppppppprbx
.xbrrrrrrrrrbx
.xxxxxxxxxxxbx
.xwwwwwwwwwxbx
.xllluullllxx.
..xxxuuxxxxx..
.....u........`,
  mail:`
.xxxxxxxxxxxx.
xwwwwwwwwwwwwx
xbswwwwwwwwsbx
xfbswwwwwwsbfx
xffbswwwwsbffx
xfffxxrrxxfffx
xffsxrpppxsffx
xfswwxrrrxwsfx
xswwwwxxwwwwsx
xwfffffffffwwx
.xxxxxxxxxxxx.`,
  mute:`
......x.......
.....xx.......
....xxx.......
.xxxxxx..x...x
xxxxxxx...x.x.
xxxxxxx....x..
xxxxxxx...x.x.
.xxxxxx..x...x
....xxx.......
.....xx.......
......x.......`,
  sound:`
......x....x..
.....xx.....x.
....xxx..x..x.
.xxxxxx...x..x
xxxxxxx...x..x
xxxxxxx...x..x
xxxxxxx...x..x
.xxxxxx...x..x
....xxx..x..x.
.....xx.....x.
......x....x..`,
  full:`
xxxxx..xxxxx
xxxxx..xxxxx
xx........xx
xx........xx
xx........xx
............
............
xx........xx
xx........xx
xx........xx
xxxxx..xxxxx
xxxxx..xxxxx`
}
function draw(el, name) {
  const rows = sprites[name].trim().split('\n')
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(...rows.map(row => row.length))
  canvas.height = rows.length
  const ctx = canvas.getContext('2d')
  rows.forEach((row,y) => [...row].forEach((c,x) => {
    if (!colors[c]) return
    ctx.fillStyle = colors[c]
    ctx.fillRect(x,y,1,1)
  }))
  el.replaceChildren(canvas)
}
document.querySelectorAll('[data-art]').forEach(el => draw(el, el.dataset.art))
const time = document.querySelector('time')
function tick() {
  const now = new Date()
  const pad = n => String(n).padStart(2,'0')
  time.textContent = (now.getMonth()+1)+'月'+now.getDate()+'日 '+pad(now.getHours())+':'+pad(now.getMinutes())
}
tick()
setInterval(tick,1000)

const sound = document.querySelector('#sound')
let audio, enabled = false
function pop(){
  if (!enabled) return
  const tone = audio.createOscillator()
  const gain = audio.createGain()
  const t = audio.currentTime
  tone.type = 'square'
  tone.frequency.setValueAtTime(480,t)
  tone.frequency.exponentialRampToValueAtTime(920,t+.075)
  gain.gain.setValueAtTime(.035,t)
  gain.gain.exponentialRampToValueAtTime(.001,t+.1)
  tone.connect(gain).connect(audio.destination)
  tone.start()
  tone.stop(t+.11)
}
sound.onclick = () => {
  audio ??= new AudioContext()
  audio.resume()
  enabled = !enabled
  sound.setAttribute('aria-pressed',enabled)
  sound.title = enabled ? '关闭音效' : '开启音效'
  draw(sound.firstElementChild,enabled ? 'sound' : 'mute')
  pop()
}
const full = document.querySelector('#full')
if (!document.fullscreenEnabled) full.hidden = true
full.onclick = () => {
  pop()
  if(document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen()
}
document.onfullscreenchange = () => {
  full.title = document.fullscreenElement ? '退出全屏' : '全屏'
  full.setAttribute('aria-label',full.title)
}
const dialog = document.querySelector('dialog')
document.querySelectorAll('[data-page]').forEach(button => {
  button.onclick = () => {
    const page = button.dataset.page
    const item = document.querySelector('nav [data-page="'+page+'"]')
    const heading = dialog.querySelector('h2')
    heading.textContent = item.textContent
    const art = document.createElement('i')
    draw(art,item.firstElementChild.dataset.art)
    heading.prepend(art)
    dialog.querySelectorAll('article').forEach(article => article.hidden = article.id !== page)
    dialog.showModal()
    dialog.scrollTop = 0
    pop()
  }
})
dialog.onclose = pop
dialog.onclick = e => {
  if(e.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
}

const farmer = document.querySelector('#farmer')
const field = document.querySelector('main')
let x = 51, y = 90, stop
function walk(toX,toY){
  x = Math.max(8,Math.min(92,toX))
  y = Math.max(78,Math.min(98,toY))
  farmer.classList.add('walk')
  farmer.style.left = x+'%'
  farmer.style.top = y+'%'
  clearTimeout(stop)
  stop = setTimeout(()=>farmer.classList.remove('walk'),600)
}
field.onclick = e => {
  if(e.target === field && e.clientY > field.clientHeight*.71)
    walk(100*e.clientX/field.clientWidth,100*e.clientY/field.clientHeight)
}
const directions = {ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-3],ArrowDown:[0,3]}
document.onkeydown = e => {
  if(dialog.open || !Object.hasOwn(directions,e.key) || e.altKey || e.metaKey) return
  e.preventDefault()
  const [dx,dy] = directions[e.key]
  walk(x+dx,y+dy)
}
