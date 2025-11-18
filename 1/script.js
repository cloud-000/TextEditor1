async function main() {
    const MAIN = new Main()
    // Main.createDebugConsole()
    Theme.storeTheme(new Theme('one-dark', {
        'primary text': '209, 213, 221',
        'secondary text': '130, 136, 147',
        'primary background': '59, 65, 77',
        'secondary background': '47, 52, 62',
        'editor background': '40, 44, 51',
        'accent color': '111, 164, 222',
        'border color': '70, 75, 87'
    }))
    Theme.theme = 'one-dark'
    
    function loop() {
        MAIN.frame()
        requestAnimationFrame(loop)
    }
    MAIN.start()
    await removeLoadOverlay()
    loop()

}

async function removeLoadOverlay() {
    document.querySelector('main').nextElementSibling.style.opacity = '0'
    await sleep(500)
    document.querySelector('main').nextElementSibling.remove()
}

function createScript(script) {
    let s = UI.element('script')
    s.type = 'text/javascript'
    s.text = script
    return s
}

function createStyle(style) {
    let s = UI.element('style')
    s.rel = 'stylesheet'
    s.textContent = style
    return s
}

var sleepSetTimeout_ctrl;
function sleep(ms) { clearInterval(sleepSetTimeout_ctrl); return new Promise(resolve => sleepSetTimeout_ctrl = setTimeout(resolve, ms)); }
function randint(min, max) { min = Math.ceil(min); max = Math.floor(max); return Math.floor(Math.random() * (max - min + 1) + min); }
function Ez(obj, value, to, factor=.1, interval=30) {
    let i = setInterval(() => { 
        obj[value] += (to - obj[value])*factor
        if (Math.abs(obj[value] - to) <= factor) {
            clearInterval(i)
            i = null
        }
    }, interval)
    return i
}

class Main {
    #lastTime = 0
    static TYPES = {
        NORMAL: 0,
        ERROR: 1,
    }
    static console;
    constructor() {
        this.element = document.querySelector('#main-content')
        this.states = new ManageState(this)
        this.frameTime = 30/1000;
        this.dt = -1;
        this.version = '0.0.2'

        window.addEventListener('mousemove', (e) => this.mousemove(e))
        window.addEventListener('mousedown', (e) => this.mousedown(e))
        window.addEventListener('mouseup', (e) => this.mouserelease(e))
        window.addEventListener('resize', (e) => this.resize(e))

        let w = 64.9095, h =72.0303
        let scale = 2;
        let svgFillColor = '#428cf4'
        this.icon = (UI.html(`<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width=${w*scale} height=${h*scale} viewBox='0,0,${w},${h}'><g transform='translate(-207.07025,-144.18485)'><g data-paper-data='{&quot;isPaintingLayer&quot;:true}' fill-rule='nonzero' stroke-linejoin='miter' stroke-miterlimit='10' stroke-dasharray='' stroke-dashoffset='0' style='mix-blend-mode: normal'><path d='M215.98582,216.21515v-55.95959l15.91418,-16.07071h32.11418v72.0303z' fill='${svgFillColor}' stroke='#000000' stroke-width='0' stroke-linecap='butt'/><g><path d='M239.14667,160.67532l-9.03945,14.70228c0,0 -5.2917,-4.39885 -3.55967,-7.16535c2.03968,-3.25791 12.59912,-7.53693 12.59912,-7.53693z' data-paper-data='{&quot;index&quot;:null}' fill='#ffffff' stroke='none' stroke-width='NaN' stroke-linecap='butt'/><path d='M257.48958,183.96072c-8.41116,8.54708 -21.2632,13.341 -27.89735,6.59965c-6.63414,-6.74136 -1.85689,-19.74056 6.55427,-28.28764c8.41116,-8.54708 20.96528,-13.15937 27.59942,-6.41801c6.63414,6.74136 2.15481,19.55892 -6.25634,28.106z' fill='#ffffff' stroke='none' stroke-width='0' stroke-linecap='butt'/><path d='M234.51529,185.57323c5.54188,5.63144 5.54188,14.76181 0,20.39325c-5.54188,5.63144 -2.05281,-7.04439 -7.59468,-12.67583c-5.54188,-5.63144 -18.01612,-2.08598 -12.47424,-7.71742c5.54188,-5.63144 14.52705,-5.63144 20.06893,0z' fill='#ffffff' stroke='none' stroke-width='0' stroke-linecap='butt'/><path d='M250.02231,160.40652c0,-1.34291 1.07133,-2.43156 2.39289,-2.43157c1.32155,0 2.39289,1.08865 2.39289,2.43156c0,1.34291 -1.07133,2.43155 -2.39289,2.43156c-1.32155,0 -2.39289,-1.08865 -2.39289,-2.43156z' fill='${svgFillColor}' stroke='none' stroke-width='0' stroke-linecap='butt'/><path d='M263.29684,176.76244c0,0 -10.50053,1.00305 -15.88809,-4.24722c-5.38756,-5.25026 -3.93807,-15.73488 -3.93807,-15.73488' fill='none' stroke='${svgFillColor}' stroke-width='1.5' stroke-linecap='round'/><path d='M251.64448,193.71477c-2.72251,1.76002 -7.0514,-3.61721 -7.0514,-3.61721l14.46846,-9.18553c0,0 -4.21096,10.7301 -7.41706,12.80274z' data-paper-data='{&quot;index&quot;:null}' fill='#ffffff' stroke='none' stroke-width='NaN' stroke-linecap='butt'/></g><g data-paper-data='{&quot;index&quot;:null}' fill='none' stroke-opacity='0.4' stroke='#3066b3' stroke-width='4' stroke-linecap='round'><path d='M269.97975,179.87988l-13.4595,-15.40975' data-paper-data='{&quot;index&quot;:null}'/><path d='M269.97975,180.22013l-13.4595,15.40975' data-paper-data='{&quot;index&quot;:null}'/></g><g data-paper-data='{&quot;index&quot;:null}' fill='none' stroke-opacity='0.4' stroke='#3066b3' stroke-width='4' stroke-linecap='round'><path d='M222.52975,164.42013l-13.4595,15.40975' data-paper-data='{&quot;index&quot;:null}'/><path d='M209.07025,180.17013l13.4595,15.40975' data-paper-data='{&quot;index&quot;:null}'/></g><path d='M227.7,206.7l23.4,-55.6' fill='none' stroke-opacity='0.30196' stroke='#3066b3' stroke-width='4' stroke-linecap='round'/></g></g></svg><!--rotationCenter:32.92975000000001:35.81515000000002-->`, 'width: auto; height: auto; z-index: -1; padding: 0;'))
    }

    mousemove(e) {
        this.states.mousemove(e)
    }

    mousedown(e) {
        this.states.mousedown(e)
    }

    mouserelease(e) {
        this.states.mouserelease(e)
    }

    resize(e) {
        this.states.resize(e)
    }

    static log(message) {
        if (!this.console) { return; }
        let d = UI.element('div', 'width: 100%; display: flex; flex-direction: row; align-items: center; justify-content: space-between;', 'message')
        d.appendChild(UI.element('span', '', '', message))
        // new Error().stack.match(/(:[\d]+)/)[0].replace(':','')
        let e = new Error()
        Error.captureStackTrace(e)
        let f = e.stack.split('\n')
        d.appendChild(UI.element('span', 'font-size: 1rem; opacity: .5', '', `line:${f[2].match(/(:[\d]+)/)[0].replace(':','')}`))
        this.console.document.querySelector('.messages').appendChild(d)
    }

    static createDebugConsole() {
        this.console = open('about:blank', '_blank', `popup,width=${window.innerWidth*.25},height=${window.innerHeight*.75},left=${window.screenLeft + window.innerWidth*.75},top=${window.screenTop + window.innerHeight*.25}`)
        let script = 
`
function main() {
    console.log('Debuggin the debugger be like')
}

main()
`
        let style = 
`
@import url('https://fonts.googleapis.com/css?family=Roboto')
body, html {
    margin: 0;
    padding: 0;
}
body {
    width: 100vw;
    height: 100vh;
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    background-color: rgb(var(--secondary-background));
}

.messages {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: .5rem;
    overflow-y: auto;
}

.message {
    font-family: Roboto, sans-serif, arial;
    font-size: 1.5rem;
    color: rgba(var(--primary-text), .75);
}

.message::selection {
    background-color: rgb(var(--primary-background));
    color: rgb(var(--secondary-text));
}
`
        let html = 
`
<!DOCTYPE html>
<html>
<head>
<title>Codfish debug panel</title>
</head>
<body>
    <div class="messages"></div>
</body>
</html>
`
        this.console.document.open()
        this.console.document.write(html.replace(/(\r\n|\n|\r)/gm, ""))
        this.console.document.close()
        this.console.document.body.appendChild(createScript(script))
        this.console.document.head.appendChild(createStyle(style))
    }
    
    start() {
        document.title += ' v' + this.version
        this.states.createState(new MainDashboard(this.states), 'dashboard')
        this.states.createState(new Editor(this.states), 'editor')
        this.states.setState('dashboard')
        this.#lastTime = Date.now()
        Main.log("Welcome to the custom console, created because apparently, the neferious adminstrator absuses power; thus even preventing innocent children from debugging")
    }

    frame() {
        let currentTime = Date.now()
        this.dt = currentTime - this.#lastTime
        this.#lastTime = currentTime
        this.states.update(this.dt * this.frameTime)
    }
}

class UI {
    /**
     * @param {String} type
     * @param {String} style
     * @param {String} className
     * @param {String} text
     * @returns {HTMLElement}
     */    
    static element(type, style, className, text) {
        let element = document.createElement(type)
        element.textContent = text
        if (className) { element.className = className }
        return UI.setElementStyle(element, style)
    }

    /**
     * A function that sets the style of an HTMLElement
     * @param {HTMLElement} element 
     * @param {String} style 
     * @returns 
     */
    static setElementStyle(element, style) {
        if (!style) { return element }
        let elType = {style: "", value: ""}
        let isKnown = {style: false, value: false}
        for (let i = 0; i < style.length; ++i) {
            let current_char = style[i]
            if (current_char === ":") {
                isKnown.style = true;
                isKnown.value = false;
                elType.value = ""
            } else if (current_char === ";" || i == style.length - 1) {
                elType.value += current_char === ";" ? "" : current_char
                isKnown.value = true;
                isKnown.style = false;
                element.style.setProperty(elType.style, elType.value)
                elType.style = ""
            } else {
                if (!isKnown.style) {
                    elType.style += (current_char === " " && elType.style.length == 0) ? "" : current_char;
                }
                if (!isKnown.value) {
                    elType.value += (current_char === " " && elType.value.length == 0) ? "" : current_char;
                }
            }
        }
        elType = null
        isKnown = null
        return element
    }

    static DOMELement(type, style='', className='', text='') { return new DOMELement(type, style, className, text) }

    static icon(name, style='', className='', onclick=null) {
        let u = UI.element('span', 'margin: 0; padding: 0;'+style, 'material-symbols-outlined' + (className ? (' ' + className) : ''), name)
        if (onclick) {
            u.onclick = onclick
        }
        return u
    }
    static html(string, style='') {

        let parent = UI.element('div', style)
        parent.innerHTML = string
        return parent
    }

    static selection(style='', textContent='') {
        return UI.element('div', 'position: relative; font-size: calc(var(--ui-font-size)*1.25); width: 100%; border-radius: calc(var(--ui-font-size)*.25); padding: calc(var(--ui-font-size)*.5); ' + style, 'no-select', textContent)
    }

    static specialSelection(style, textContent, icon, oc=null) {
        let a = UI.selection('display: flex; flex-direction: row; align-items: center; gap: calc(var(--ui-font-size)*.5); background-color: rgb(var(--secondary-background)); border: 2px solid rgba(var(--secondary-text), .5) ' + style)
        a.appendChild(UI.icon(icon, 'font-size: calc(var(--ui-font-size)*1.75); color: rgb(var(--primary-text))'))
        let text = UI.element('div', 'position: relative; display: flex; flex-direction: column;')
        text.appendChild(UI.element('span', 'font-family: var(--ui-font); font-size: calc(var(--ui-font-size)*1.25); color: rgb(var(--primary-text))', '', textContent[0]))
        text.appendChild(UI.element('span', 'font-family: var(--ui-font); font-size: calc(var(--ui-font-size)*.75); color: rgb(var(--secondary-text))', '', textContent[1]))
        a.appendChild(text)
        a.addEventListener('mouseenter', () => { a.style.filter = 'brightness(1.2)' })
        a.addEventListener('mouseleave', () => { a.style.filter = 'brightness(1)' })
        a.onclick = oc
        return a
    }
}

class DOMELement {
    #element = null;
    #type = '';
    #shown = false;
    
    constructor(type, style='', className='', text='') {
        this.#type = type
        this.#element = UI.element(type, style, className, text)
        this.#element.classList.add('normal-element')
        this.visible = true
    }

    appendChild(child) { this.#element.appendChild(child) }

    appendTo(parentElement) { parentElement.appendChild(this.#element) }

    destroy() {
        this.#element.remove()
        this.#element = null
        this.#type = null
        this.#shown = null
    }

    /**
     * @param {Boolean} b
     */
    set visible(b) {
        this.#shown = b
        this.#element.style.visibility = this.#shown ? 'visible' : 'hidden'
    }

    get element() { return this.#element } 

    get type() { return this.#type }

}

class DOMTabContainer extends DOMELement {
    #tabs = []
    #activeIndex = 0
    constructor(type, style='', className='') {
        super(type, style, className)
    }
    
    add(tabEl) {
        tabEl.index = this.#tabs.length
        this.#tabs.push(tabEl)
        this.appendChild(tabEl.element)
        if (tabEl.index == this.#activeIndex) {
            this.setActive(tabEl.index)
        }
    }
    
    setActive(index) {
        if (this.#tabs[index].active) { return; }
        if (typeof index === 'number') {
            if (this.#activeIndex != null) {
                this.#tabs[this.#activeIndex].active = false
            }            
            this.#tabs[index].active = true
        } else {
            if (this.#activeIndex != null) {
                this.#tabs[this.#activeIndex].active = false   
            }
        }
        this.#activeIndex = index
    }
    
    get current() { return this.#tabs[this.#activeIndex] }
}

class DOMTabElement extends DOMELement {
    #active = false
    constructor(type, style='', className='', text='') {
        super(type, style, className, text)
        this.onActive = () => {}
        this.onInactive = () => {}
    }
    
    /**
     * @param {Boolean} bool
     */
    set active(bool) {
        if (this.#active == bool) { return; }
        this.#active = bool
        if (this.#active) {
            this.onActive()
        } else {
            this.onInactive()
        }
    }

    get active() { return this.#active }
}

class CStorage {
    static #storage = {}
    static #identifer = window.document.location.href
    static init() {
        if (localStorage.getItem(this.#identifer) === null) {
            this.#update()
        } else {
            this.#storage = JSON.parse(localStorage.getItem(this.#identifer))
        }
    }
    static clear() {
        this.#storage = {}
        this.#update()
    }
    static setItem(key, value) {
        this.#storage[key] = value
        this.#update()
    }
    static getItem(key) {
        return this.#storage[key]
    }
    static #update() {
        localStorage.setItem(this.#identifer, JSON.stringify(this.#storage))
    }
}

class ManageState {
    #states
    #stateKey
    #currentState
    #key = null
    constructor(main) {
        this.main = main
        this.#states = []
        this.#stateKey = {}
        this.#currentState = null
    }
  
    /**
     *
     * @param {State} state
     * @param {String} name
     */
    createState(state, name) {
        this.#states.push(state)
        this.#stateKey[name] = this.#states.length - 1
    }

    onkey(e) {
        if (this.#currentState) {
            this.#currentState.onkey(e)
        }
    }
    mousemove(e) {
        if (this.#currentState) {
            this.#currentState.mousemove(e)
        }
    }
    
    mouserelease(e) {
        if (this.#currentState) {
            this.#currentState.mouserelease(e)
        }
    }

    mousedown(e) {
        if (this.#currentState) {
            this.#currentState.mousedown(e)
        }
    }

    contextmenu(e) {
        if (this.#currentState) {
            this.#currentState.contextmenu(e)
        }
    }
  
    /**
     *
     * @param {String} name
     */
    setState(name) {
        if (this.#currentState != null && name !== this.#key) { this.#currentState.exit() }
        this.#key = name
        if (name === null) {
            this.#currentState = null
            return;
        }
        this.#states[this.#stateKey[name]].enter()
        this.#currentState = this.#states[this.#stateKey[name]]
    }

    get key() { return this.#key }
  
    update(deltaTime) {
        if (this.#currentState) {
            this.#currentState.update(deltaTime)
        }
    }
    draw(context) {
        if (this.#currentState) {
            this.#currentState.draw(context)
        }
    }
    resize() {
        if (this.#currentState) {
            this.#currentState.resize()
        }      
    }
    getStateByName(n) { return this.#states[this.#stateKey[n]] }

    get state() {
        return this.#currentState
    }
}

class State {
    constructor(manager) {
        this.manager = manager
    }
    contextmenu(_e) {}
    enter() {}
    exit() {}
    update(_deltaTime) {}
    draw(_context) {}
    resize() {}
    onkey(_e) {}
    mousemove(_e) {}
    mousedown(_e) {}
    mouserelease(_e) {}
}


class Theme {
    static #themes = {}
    static #currentKey = null
    /**
     * @param {Theme} v
     */
    static set theme(v) {
        /*if (Object.keys(this.#themes).includes(v.name)) {
            this.#currentKey = v.name
            v.activate()
        } else {
            Theme.storeTheme(v)
            Theme.theme = v
        }*/
        this.#currentKey = v
        this.#themes[v].activate()
    }

    static get currentTheme() {
        return this.#currentKey ? this.#themes[this.#currentKey] : null
    }

    static storeTheme(v) {
        this.#themes[v.name] = v
    } 

    constructor(name, theme) {
        this.theme = theme
        this.name = name
    }
    
    activate() {
        Object.keys(this.theme).forEach(k => {
            document.querySelector(':root').style.setProperty(Theme.toCss(k), this.theme[k])
            if (Main.console) {
                Main.console.document.querySelector(':root').style.setProperty(Theme.toCss(k), this.theme[k])
            }
        });
    }

    static toCss(string) { return '--' +string.replaceAll(' ', '-') }
}

class MainDashboard extends State {
    constructor(m) {
        super(m)
        this.element = UI.element('div', '', 'container')
        this.sidebar = UI.element('div', 'position: absolute; left: 0; top: 0; height: 100%; width: fit-content; box-sizing: border-box; padding: calc(var(--ui-font-size)*.5) calc(var(--ui-font-size)*.25); z-index: 1;')
        this.sidebar.appendChild(UI.element('div', 'display: flex; flex-direction: column; align-items: center; font-size: calc(var(--ui-font-size)*2); width: 100%; height: 100%; position: relative;'))
        this.sidebar.appendChild(UI.element('div', 'position: absolute; left: 0; top: 0; width: calc(var(--ui-font-size)*.15); height: 0; background-color: rgba(var(--primary-text), .75); transition: top .2s ease; box-sizing: border-box; border-radius: 0 calc(var(--ui-font-size)*.5) calc(var(--ui-font-size)*.5) 0'))
        this.element.appendChild(this.sidebar)
        this.states = new ManageState(this.manager.main)
        this.states.element = this.element;
        this.nState(new DashboardHome(this.states), 'home', 'home')
        this.nState(new DashboardSettings(this.states), 'palette', 'themes')
        this.nState(new DashboardSettings(this.states), 'settings', 'config')
        this.nState(new DashboardLearn(this.states), 'lightbulb', 'learn')
    }

    nState(state, icon, name) {
        this.states.createState(state, name)
        let div = UI.element('div', 'color: rgb(var(--secondary-text)); width: fit-content; height: fit-content;', 'no-select')
        div.appendChild(UI.icon(icon, 'font-size: inherit; color: inherit; opacity: .75; transition: color 0.2s ease'))
        state.__index = this.sidebar.firstChild.children.length
        
        div.onmousedown = () => this.sState(name)
        div.onmouseenter = () => div.style.color = 'rgb(var(--primary-text))'
        div.onmouseleave = () => { if (!div.active) { div.style.color = 'rgb(var(--secondary-text))' } }
        this.sidebar.firstChild.appendChild(div)
    }
    
    sState(name) {
        if (this.states.state) {
            this.sidebar.firstChild.children[this.states.state.__index].style.color = 'rgb(var(--secondary-text))'
            this.sidebar.firstChild.children[this.states.state.__index].active = false
        }
        let c = this.sidebar.firstChild.children[this.states.getStateByName(name).__index]
        c.style.color = 'rgb(var(--primary-text))'
        c.active = true
        this.sidebar.children[1].style.top = c.offsetTop + 'px'
        this.sidebar.children[1].style.height = c.offsetHeight + 'px'
        this.states.setState(name)
        c = null
    }
    
    contextmenu(_e) { this.states.contextmenu(_e) }
    
    update(_deltaTime) { this.states.update(_deltaTime) }
    
    draw(_context) { this.states.draw(_context) }
    
    resize() { this.states.resize() }
    
    onkey(_e) { this.states.onkey(_e) }
    
    mousemove(_e) { this.states.mousemove(_e) }
    
    mousedown(_e) { this.states.mousedown(_e) }
    
    mouserelease(_e) { this.states.mouserelease(_e) }

    enter() {
        this.manager.main.element.appendChild(this.element)
        this.sState('home')
    }

    exit() {
        this.element.remove()
    }
}

class DashboardHome extends State {
    constructor(m) {
        super(m)
        this.element = UI.element('div', 'color: rgb(var(--primary-text)); display: flex; flex-direction: column; align-items: center; box-sizing: border-box; padding-top: calc(var(--ui-font-size)*3.5); padding-bottom: calc(var(--ui-font-size)*2.5); overflow-y: auto;', 'container')
        this.states = new ManageState(this.manager.main)
    
        
        let logo = UI.element('div', 'display: flex; flex-direction: column; width: fit-content; height: fit-content; align-items: center;', 'no-select')
        this.icon = this.manager.main.icon.cloneNode(true)
        this.h = this.icon.firstChild.height.baseVal.value
        this.icon.style.filter = 'drop-shadow(0 .5rem 0.2rem rgba(var(--secondary-background), .5))'
        logo.appendChild(this.icon)
        logo.appendChild(UI.element('span', 'font-weight: 900; font-size: calc(var(--ui-font-size)*2); transition: transform .2s ease-in-out', '', 'Cod'))
        logo.appendChild(UI.element('span', 'font-size:  calc(var(--ui-font-size)*.75); color: rgb(var(--secondary-text), .7); transition: opacity .4s ease', '', `Version ${this.manager.main.version}`))
        let logoContainer = UI.element('div', 'display: flex; flex-direction: row; width: fit-content; height: fit-content; align-items: flex-start')
        logoContainer.appendChild(logo)
        this.element.appendChild(logoContainer)
        logo = null
        logoContainer = null
        
        this.element.appendChild(UI.element('div', 'width: 0; height: calc(var(--ui-font-size)*10);'))
        this.states.createState(new DashboardHomeSetup(this.states, this), 'setup')
        this.states.createState(new DashboardHomeWebSetup(this.states, this), 'web-setup')
    }
    
    enter() { 
        this.manager.element.appendChild(this.element)
        this.states.setState('setup')
    }
    
    exit() { this.element.remove() }

    contextmenu(_e) { this.states.contextmenu(_e) }
    
    update(_deltaTime) { this.states.update(_deltaTime) }
    
    draw(_context) { this.states.draw(_context) }
    
    resize() { this.states.resize() }
    
    onkey(_e) { this.states.onkey(_e) }
    
    mousemove(_e) { this.states.mousemove(_e) }
    
    mousedown(_e) { this.states.mousedown(_e) }
    
    mouserelease(_e) { this.states.mouserelease(_e) }    
}

class DashboardHomeState extends State {
    constructor(m, dashboard) {
        super(m)
        this.dashboard = dashboard
        this.transition = 'transform .4s ease, opacity .4s ease'
        this.element = UI.element('div', 'color: rgb(var(--primary-text)); display: flex; flex-direction: column; align-items: center; transition: ' + this.transition, 'container')
    }

    enter() {
        this.element.style.position = 'relative'
        this.element.style.top = '0'
        this.dashboard.element.appendChild(this.element)
    }

    exit() {
        this.element.style.top = this.element.offsetTop + 'px'
        this.element.style.position = 'absolute'
        this.exitMation()
        setTimeout(() => this.element.remove(), 400)
    }

    enterMation() {
        this.element.style.transition = ''
        this.element.style.transform = 'translateX(calc(var(--ui-font-size)*10))'
        this.element.style.opacity = '0'
        setTimeout(() => {
            this.element.style.transition = this.transition
            this.element.style.transform = ''
            this.element.style.opacity = '1'
        }, 100)
    }

    exitMation() {
        this.element.style.transition = this.transition
        this.element.style.transform = 'translateX(calc(var(--ui-font-size)*-10))'
        this.element.style.opacity = '0'
    }
}

class DashboardHomeSetup extends DashboardHomeState {
    constructor(m, dashboard) {
        super(m, dashboard)
        let options = UI.element('div', 'display: flex; flex-direction: column; align-items: center; justify-content: center', 'no-select')

        let subOptions1Container = UI.element('div', 'font-family: var(--ui-font); display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: calc(var(--ui-font-size)*.75)')
        let subOptions = UI.element('div', 'display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; gap: calc(var(--ui-font-size)*.5);')
        subOptions.appendChild(UI.specialSelection(' ', ['New Web Project', 'Start with an basic HTML/JS/CSS setup'], 'language', () => { this.manager.setState('web-setup') }))
        subOptions.appendChild(UI.specialSelection(' ', ['New Blank Project', 'Start with a completely blank setup'], 'draft'))
        subOptions.appendChild(UI.specialSelection(' ', ['Open Existing Project', 'Start from an already created project'], 'drive_folder_upload', () => {
            let i = UI.element('input')
            i.type = 'file'
            i.accept = 'text/*'
            i.click()
        }))
        subOptions1Container.appendChild(UI.element('span', 'font-family: var(--ui-font); font-size: calc(var(--ui-font-size)*1); font-weight: 900', '', 'Quick Setup'))
        subOptions1Container.appendChild(subOptions)

        let subOptions2Container = UI.element('div', 'display: flex; flex-direction: column; align-items: center; justify-content: center')

        options.appendChild(subOptions1Container)
        options.appendChild(subOptions2Container)
        
        this.element.appendChild(options)
    }

    enter() {
        this.dashboard.icon.parentNode.children[2].style.opacity = '1'
        this.dashboard.icon.parentNode.children[1].style.transform = 'scale(1)'
        this.dashboard.icon.parentNode.children[1].style.fontWeight = '900'
        this.dashboard.icon.parentNode.children[1].textContent = 'Cod'
        this.interval = Ez(this.dashboard.icon.firstChild.height.baseVal, 'value', this.dashboard.h, .1, 30)
        super.enter()
        setTimeout(() => this.enterMation(), 0)
    }

    exit() {
        clearInterval(this.interval)
        super.exit()
    }
}

class CreateProjectState extends DashboardHomeState {
    constructor(m, d, n) {
        super(m, d)
        this.name = n
        this.back = UI.icon('arrow_left_alt', 'font-size: calc(var(--ui-font-size)*1.5); color: rgb(var(--secondary-text)); margin-left: calc(var(--ui-font-size)*-1.5);', 'no-select')
        this.element.style.setProperty('box-sizing', 'border-box');
        this.element.style.setProperty('padding', '0 calc(var(--ui-font-size)*5)');
        this.element.style.setProperty('padding-bottom', 'calc(var(--ui-font-size)*1.5)');
        this.top = UI.element('div', '', 'container')
        this.bottom = UI.element('div', 'flex-shrink: 0; height: fit-content; display: flex; flex-direction: row; align-items: center; justify-content: center;', 'container')
        this.element.appendChild(this.top)
        this.element.appendChild(this.bottom)
        this.back.onmouseenter = () => { this.back.style.color = 'rgb(var(--primary-text))' }
        this.back.onmouseleave = () => { this.back.style.color = 'rgb(var(--secondary-text))' }
        this.back.onclick = () => { this.manager.setState('setup'); this.back.onmouseleave() }
        this.allTemplates = []
        this.currentTemplate = null
    }
    enter() {
        this.dashboard.icon.parentNode.children[2].style.opacity = '0'
        this.dashboard.icon.parentNode.children[1].style.transform = 'scale(.75)'
        this.dashboard.icon.parentNode.children[1].style.fontWeight = '100'
        this.dashboard.icon.parentNode.children[1].textContent = this.name
        this.dashboard.icon.parentNode.parentNode.insertBefore(this.back, this.dashboard.icon.parentNode.parentNode.firstChild)
        this.interval = Ez(this.dashboard.icon.firstChild.height.baseVal, 'value', this.dashboard.h*.5, .1, 10)
        super.enter()
        setTimeout(() => this.enterMation(), 0)
    }
    
    static input(label, placeholder='') {
        let c = UI.element('div', 'width: fit-content; height: fit-content; display: flex; flex-direction: row; align-items: center; gap: calc(var(--ui-font-size)*.5); font-size: calc(var(--ui-font-size)*.75)')
        let i =  UI.element('input', 'width: calc(var(--ui-font-size)*15); height: 100%; font-size: inherit;', 'input')
        i.placeholder = placeholder
        i.spellcheck = false
        c.appendChild(UI.element('span', 'color: rgb(var(--secondary-text));', 'no-select', label))
        c.appendChild(i)
        return c
    }

    static button(text, oc=null) {
        let button = UI.element('button', '', 'button special-button no-select', text)
        button.onclick = oc
        return button
    }

    exit() {
        clearInterval(this.interval)
        this.back.remove()
        super.exit()
    }
    
    template(name, desc, image) {
        let t = UI.element('div', '', 'container no-select code-template')
        t.appendChild(UI.element('span', '', 'code-template-text', name))
        t.firstChild.setAttribute('data-text', desc)
        if (image != undefined) {
            image.classList.add('code-template-image')
            t.appendChild(image)
        }
        this.currentTemplate =  this.allTemplates.length ? this.currentTemplate : t
        if (this.currentTemplate) {
            this.currentTemplate.setAttribute('data-active', true)
        }
        t.onclick = () => {
            this.currentTemplate.removeAttribute('data-active')
            this.currentTemplate = t
            t.setAttribute('data-active', true)
        }
        this.allTemplates.push(t)
        return t
    }
}

class DashboardHomeWebSetup extends CreateProjectState {
    constructor(m, d) {
        super(m, d, 'New Web Project')
        this.top.appendChild(UI.element('div', 'height: calc(var(--ui-font-size)*8); display: flex; flex-direction: column; align-items: center; justify-content: center', 'container'))
        this.top.firstChild.appendChild(UI.element('span', 'font-size: calc(var(--ui-font-size)*1)', '', 'Templates'))
        
        this.top.firstChild.appendChild(UI.element('div', 'display: flex; flex-direction: row; padding: calc(var(--ui-font-size)*.75); gap: calc(var(--ui-font-size)*.5);', 'container'))
        
        let svgStyle = ''
        this.top.firstChild.children[1].appendChild(this.template('None', 'Embrace the creativity bounded by no limits', UI.html('<svg width="125px" height="125px" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h32v32H0V0Z" fill="rgb(var(--primary-text))"/><path d="m8.414 26.741 2.449-1.482c.472.838.902 1.547 1.933 1.547.988 0 1.611-.387 1.611-1.89V14.69h3.007v10.267c0 3.115-1.826 4.533-4.49 4.533-2.405 0-3.801-1.246-4.51-2.75m10.634-.32 2.448-1.418c.645 1.052 1.483 1.826 2.965 1.826 1.246 0 2.04-.623 2.04-1.483 0-1.03-.816-1.396-2.19-1.997l-.752-.323c-2.17-.923-3.61-2.083-3.61-4.532 0-2.255 1.72-3.974 4.404-3.974 1.912 0 3.287.666 4.275 2.406l-2.342 1.504c-.515-.924-1.074-1.29-1.933-1.29-.88 0-1.439.56-1.439 1.29 0 .902.559 1.267 1.847 1.826l.752.322c2.556 1.095 3.995 2.212 3.995 4.725 0 2.707-2.126 4.189-4.983 4.189-2.792 0-4.597-1.332-5.477-3.072" fill="rgb(var(--secondary-background))"/></svg>', svgStyle)))
        this.top.firstChild.children[1].appendChild(this.template('Canvas', 'HTML5 Canvas Setup', UI.html('<svg xmlns="http://www.w3.org/2000/svg" width="170" height="190" viewBox="0 0 170 250" fill="none"><path d="M28.5386 229.98L12.4254 49.1211H189.574L173.461 229.883L100.853 250" fill="rgb(var(--secondary-background))"/><path d="M101 234.619V63.9648H173.412L159.594 218.262" fill="rgb(var(--secondary-text))"/><path d="M55.5 198.5L45 86H101V108H69L76 182L101 188.5V212L55.5 198.5Z" fill="#ECEFF4"/><path d="M156.5 86H101V108H132L130 131H152L156.5 86Z" fill="rgb(var(--primary-text))"/><path d="M101 212L144 200L148 166H127.5L126 181L101 188.5V212Z" fill="rgb(var(--primary-text))"/></svg>', svgStyle + 'margin-bottom: calc(var(--ui-font-size)*1.5)')))
        this.top.firstChild.children[1].appendChild(this.template('THREE.JS', 'Good ol three js', UI.html('<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="square" stroke-miterlimit="10" version="1.1" viewBox="0 0 226.77 226.77" width="226.77" height="226.77"><g transform="translate(8.964 4.2527)" fill-rule="evenodd" stroke="rgb(var(--primary-text))" stroke-linecap="butt" stroke-linejoin="round" stroke-width="4"><path d="m63.02 200.61-43.213-174.94 173.23 49.874z"/><path d="m106.39 50.612 21.591 87.496-86.567-24.945z"/><path d="m84.91 125.03-10.724-43.465 43.008 12.346z"/><path d="m63.458 38.153 10.724 43.465-43.008-12.346z"/><path d="m149.47 62.93 10.724 43.465-43.008-12.346z"/><path d="m84.915 125.06 10.724 43.465-43.008-12.346z"/></g></svg>', svgStyle)))
		this.top.firstChild.children[1].appendChild(this.template('REACT', 'React.js with reactivitiy', UI.html('<svg fill="rgb(var(--primary-text))" width="220px" height="220px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" data-name="Layer 1"><path d="M11.103,10.43793a1.78593,1.78593,0,1,0,2.43957.65362A1.786,1.786,0,0,0,11.103,10.43793Zm8.0047,1.93768q-.17587-.201-.37116-.40308.13641-.14337.264-.28649c1.60583-1.80427,2.28357-3.61371,1.65558-4.70154-.60217-1.043-2.39343-1.35382-4.63593-.91779q-.33132.06482-.659.14624-.06272-.21624-.13343-.43C14.467,3.49042,13.2381,1.99921,11.98206,2,10.77765,2.00055,9.61359,3.39709,8.871,5.5575q-.10959.31969-.20276.64471-.21908-.05375-.44-.0993c-2.366-.48578-4.27167-.16584-4.89844.9226-.601,1.04376.02753,2.74982,1.52851,4.47211q.22329.25562.45922.49976c-.18542.191-.361.38189-.52465.57171-1.4646,1.698-2.05719,3.37616-1.45716,4.41541.61969,1.07348,2.49854,1.42437,4.7854.97436q.278-.05511.55292-.124.10071.35156.22095.697c.73932,2.11706,1.89685,3.46863,3.097,3.4682,1.23944-.00073,2.48194-1.45288,3.23474-3.65875.05945-.17432.11573-.35535.16907-.54175q.35514.08835.71485.1568c2.20336.41687,3.95251.089,4.55145-.951C21.28058,15.93109,20.64288,14.12933,19.10767,12.37561ZM4.07019,7.45184c.38586-.67,1.94324-.93139,3.98608-.512q.19584.04027.39838.09a20.464,20.464,0,0,0-.42126,2.67767,20.88659,20.88659,0,0,0-2.10389,1.6936q-.21945-.22695-.42718-.4649l.00006.00006C4.21631,9.46057,3.708,8.08081,4.07019,7.45184Zm3.88666,5.72809c-.51056-.3866-.98505-.78265-1.41571-1.181.43036-.39587.90515-.79059,1.41467-1.17615q-.02746.58915-.02722,1.1792Q7.929,12.59117,7.95685,13.17993Zm-.00061,3.94061a7.23675,7.23675,0,0,1-2.63971.09314,1.766,1.766,0,0,1-1.241-.65631c-.36407-.63067.11176-1.978,1.36432-3.43023q.23621-.273.48791-.53174a20.49026,20.49026,0,0,0,2.10712,1.70007,20.80226,20.80226,0,0,0,.42621,2.712Q8.21011,17.07023,7.95624,17.12054Zm7.10113-8.03936q-.50309-.317-1.01861-.61365-.5073-.292-1.0268-.56207c.593-.24933,1.17591-.46228,1.73865-.63581A18.21775,18.21775,0,0,1,15.05737,9.08118ZM9.679,5.83521c.63623-1.85114,1.57763-2.98053,2.30352-2.98084.77308-.00037,1.77753,1.21826,2.43433,3.19763q.064.19355.121.38928a20.478,20.478,0,0,0-2.52716.9712,20.06145,20.06145,0,0,0-2.519-.98194Q9.578,6.13062,9.679,5.83521ZM9.27863,7.259a18.30717,18.30717,0,0,1,1.72967.642Q9.95746,8.4433,8.96094,9.0824C9.0412,8.4444,9.148,7.83313,9.27863,7.259ZM8.9624,14.91968q.49695.31813,1.00843.61273.52174.30039,1.05737.57556a18.19577,18.19577,0,0,1-1.74445.66492C9.15161,16.1908,9.04364,15.56879,8.9624,14.91968Zm5.45569,3.14551A7.23556,7.23556,0,0,1,13.18,20.39844l-.00006.00006a1.76585,1.76585,0,0,1-1.18841.747c-.72821.00042-1.65766-1.085-2.28992-2.89545q-.11169-.32108-.20551-.648a20.10863,20.10863,0,0,0,2.52918-1.0097,20.79976,20.79976,0,0,0,2.54736.97851Q14.50141,17.81983,14.41809,18.06519Zm.36224-1.32422c-.56921-.176-1.16058-.39252-1.76214-.64551q.50867-.2677,1.02472-.56543.52955-.30579,1.0321-.62689A18.1524,18.1524,0,0,1,14.78033,16.741Zm.44629-4.74268q.00111.91095-.05688,1.82044c-.49268.33343-1.01282.659-1.554.97143-.53894.31116-1.07293.59711-1.59674.8559q-.82682-.39624-1.62176-.854-.79047-.455-1.54468-.969-.06894-.90921-.06946-1.82172l.00012.00019q-.00063-.91187.06794-1.82184c.49255-.33637,1.00891-.66168,1.54278-.96991.53632-.30969,1.077-.59442,1.61469-.85248q.81664.39688,1.60382.85065.78992.454,1.549.95868.06519.91443.06524,1.83166Zm.95673-5.09283c1.92133-.37372,3.37-.12232,3.73291.50622.3866.66962-.16748,2.1485-1.55383,3.70636l-.00006.00006q-.1149.12891-.23841.25891A20.06118,20.06118,0,0,0,15.98,9.68915a20.04054,20.04054,0,0,0-.40546-2.64893Q15.88486,6.96387,16.18335,6.90546Zm-.12988,3.8847A18.16447,18.16447,0,0,1,17.51483,11.978a18.11912,18.11912,0,0,1-1.45672,1.20831q.02325-.59391.02288-1.18842Q16.08072,11.39389,16.05347,10.79016Zm3.8681,5.78876c-.36346.63116-1.76788.89435-3.65222.53784q-.32391-.06115-.66474-.14557a20.069,20.069,0,0,0,.38746-2.68176,19.93914,19.93914,0,0,0,2.13708-1.71588q.17643.18329.33563.36487v-.00007a7.23437,7.23437,0,0,1,1.40308,2.23792A1.76563,1.76563,0,0,1,19.92157,16.57892Z"/></svg>', svgStyle)))
		
        this.top.appendChild(CreateProjectState.input('Name', 'Project Name'))
        this.bottom.appendChild(CreateProjectState.button('Create', () => { this.manager.main.states.setState('editor') }))
    }
}

class DashboardThemes extends State {
    constructor(m) {
        super(m)
    }
}

class DashboardSettings extends State {
    constructor(m) {
        super(m)
    }
}

class DashboardLearn extends State {
    constructor(m) {
        super(m)
    }
}

class Editor extends State {
    constructor(m) {
        super(m)
        this.element = UI.element('div', '', 'container')
        this.element.appendChild(UI.element('div', 'display: flex; flex-direction: column; align-items: center; justify-content: center;', 'container'))

        this.header = UI.element('div', 'flex-shrink: 0; width: 100%; height: calc(var(--ui-font-size)*1.4); display: flex; flex-direction: row; justify-content: space-between; align-items: center; border-bottom: var(--border-weight) solid rgb(var(--border-color)); box-sizing: border-box; padding: 0 calc(var(--ui-font-size)*.5); font-size: calc(var(--ui-font-size)*1.25); color: rgb(var(--secondary-text))', 'no-select')
        this.footer = UI.element('div', 'flex-shrink: 0; width: 100%; height: calc(var(--ui-font-size)*1.4); display: flex; flex-direction: row; justify-content: space-between; align-items: center; border-top: var(--border-weight) solid rgb(var(--border-color)); box-sizing: border-box; padding: 0 calc(var(--ui-font-size)*.5); font-size: calc(var(--ui-font-size)*1.25); color: rgb(var(--secondary-text))', 'no-select')
        this.mainPanel = UI.element('div', 'position: relative; display: flex; flex-direction: row;', 'container')
    
        this.header.left = UI.element('div', 'display: flex; flex-direction: row; align-items: center; justify-content: center; height: 100%; font-size: inherit;')
        this.header.right = UI.element('div', 'display: flex; flex-direction: row; align-items: center; justify-content: center; height: 100%; font-size: inherit')
        this.header.appendChild(this.header.left)
        this.header.appendChild(this.header.right)

        this.footer.left = new DOMTabContainer('div', 'display: flex; flex-direction: row; align-items: center; justify-content: center; height: 100%; font-size: inherit; gap: calc(var(--ui-font-size)*.5);')
        this.footer.right = UI.element('div', 'display: flex; flex-direction: row; align-items: center; justify-content: center; height: 100%; font-size: inherit; gap: calc(var(--ui-font-size)*.5)')
        this.footer.appendChild(this.footer.left.element)
        this.footer.appendChild(this.footer.right)
        
        this.sidebar = UI.element('div', 'background-color: rgb(var(--secondary-background)); width: 260px; height: 100%; display: flex; flex-direction: row; flex-shrink: 0; border-right: var(--border-weight) solid rgb(var(--border-color));')
        this.sidebar.resizing = false
        this.contentPanel = UI.element('div', 'display: flex; flex-direction: column;', 'container')
        
        this.sidebar.appendChild(UI.element('div', '', 'container'))
        this.sidebar.appendChild(UI.element('div', 'height: 100%; width: calc(var(--border-weight)*1.5); background-color: rgba(var(--border-color), 0); flex-shrink: 0; cursor: col-resize;', 'no-select'))
        this.sidebar.children[1].setAttribute('data-id', 'sidebar')
        
        this.contentPanel.appendChild(UI.element('div', 'display: flex; flex-direction: row; flex-shrink: 0; height: calc(var(--ui-font-size)*1.25); font-size: calc(var(--ui-font-size)); background-color: rgb(var(--secondary-background)); border-bottom: var(--border-weight) solid rgb(var(--border-color));', 'container no-select'))
        this.tabContainer = UI.element('div', 'display: flex; flex-direction: row; font-family: var(--ui-font); overflow: visible', 'container')
        this.undoRedoTools = UI.element('div', 'flex-shrink: 0; height: 100%; display: flex; flex-direction: row; width: fit-content; align-items: center; color: rgb(var(--secondary-text)); padding: 0 calc(var(--ui-font-size)*.4); gap: calc(var(--ui-font-size)*.5); box-sizing: border-box; border-right: var(--border-weight) solid rgb(var(--border-color));')
        this.contentPanel.firstChild.appendChild(this.undoRedoTools)
        
        let tabContainer = UI.element('div', '', 'container')
        tabContainer.appendChild(this.tabContainer)
        this.contentPanel.firstChild.appendChild(tabContainer)

        this.contentPanel.appendChild(UI.element('div', 'background-color: rgb(var(--editor-background))', 'container'))

        this.mainPanel.appendChild(this.sidebar)
        this.mainPanel.appendChild(this.contentPanel)

        this.element.firstChild.appendChild(this.header)
        this.element.firstChild.appendChild(this.mainPanel)
        this.element.firstChild.appendChild(this.footer)

        this.init()
    }

    init() {
        this.undoRedoTools.appendChild(this.icon('undo'))
        this.undoRedoTools.appendChild(this.icon('redo'))
        
        this.tab('folder_copy', this.footer.left, () => {}, () => {})
        this.tab('event_list', this.footer.left, () => {}, () => {})
        this.tab('extension', this.footer.left, () => {}, () => {})
        
        this.header.left.appendChild(this.toolbarItem('Codfish', true))
        this.header.left.appendChild(this.toolbarItem('File'))
        this.header.left.appendChild(this.toolbarItem('Selection'))
        this.header.left.appendChild(this.toolbarItem('View'))
    }

    tab(icon, c, active, inactive) {
        let t = new DOMTabElement('div', 'color: rgb(var(--secondary-text)); font-size: inherit; width: fit-content; height: 100%; display: flex; align-items: center; justify-content: center;')
        let i = UI.icon(icon, 'font-size: inherit; opacity: .75;')
        i.onmouseover = () => { i.style.opacity = '1' }
        i.onmouseleave = () => { i.style.opacity = '.75' }
        t.appendChild(i)
        t.manager = c
        t.onActive = () => {
            active.call()
            t.element.style.color = 'rgb(var(--accent-color))'
        }
        t.onInactive = () => {
            inactive.call()
            t.element.style.color = 'rgb(var(--secondary-text))'
        }
        t.element.onclick = () => {
            t.manager.setActive(t.index)
        }
        c.add(t)
    }

    toolbarItem(name, bold=false) {
        let text = UI.element('div', bold ? 'font-family: var(--code-font)' :  '', 'no-select tool-bar-item')
        text.appendChild(UI.element('span', 'font-family: inherit; font-weight: inherit;', '', name))
        return text;
    }

    mousedown(e) {
        if (e.target.getAttribute('data-id') === 'sidebar') {
            this.sidebar.resizing = true
        }
    }

    mousemove(e) {
        if (this.sidebar.resizing) {
            this.sidebar.style.width =  `${e.clientX - this.sidebar.offsetLeft}px`
            this.sidebar.style.cursor = 'col-resize'
            this.contentPanel.style.cursor = 'col-resize'
        }
    }

    mouserelease(e) {
        this.sidebar.resizing = false
        this.sidebar.style.cursor = 'auto'
        this.contentPanel.style.cursor = 'auto'
    }

    icon(icon, onclick) {
        let i = UI.icon(icon, 'font-size: inherit; opacity: .75;')
        i.onmouseover = () => { i.style.opacity = '1' }
        i.onmouseleave = () => { i.style.opacity = '.75' }
        i.onclick = onclick ? onclick : null
        return i
    }

    enter() {
        this.manager.main.element.appendChild(this.element)
    }

    exit() {
        this.element.remove()
    }
}

window.onload = main