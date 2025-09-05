var animation = gsap.timeline();
animation.from("#nav",{
    y:20,
    opacity:0,
    duration:1,
    delay:0.5,
    stragger:0.2
})
animation.from("#content h1",{
    x:-100,
    opacity:0,
    duration:0.5,
    delay:0.3,
    stragger:0.2
})

animation.from("#content p",{
    x:-100,
    opacity:0,
    duration:0.7,
    delay:0.3,
    stragger:0.2
})

animation.from("#content button",{
    y:-100,
    opacity:0,
    duration:0.8,
    delay:0.3,
    stragger:0.2
})
animation.from("#content i",{
    x:-100,
    opacity:0,
    duration:0.8,
    delay:0.3,
    stragger:0.2
})

animation.from("#content img",{
    // x:-50,
    opacity:0,
    duration:0.3,
    delay:0.1,
    stragger:0.2
})







