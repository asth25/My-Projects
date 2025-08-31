// var tl=gsap.timeline()

// tl.to("#box1",{
//     x:700,
//     rotate:360,
//     duration:2,
//     scale:0.5,
//     delay:1,
// })

// tl.to("#box2",{
//     x:600,
//     rotate:360,
//     duration:2,
//     scale:0.5,
// })

// tl.to("#box3",{
//     x:500,
//     rotate:360,
//     duration:2,
//     scale:0.5,
// })

var tl = gsap.timeline()
tl.from("#nav h3",{
    y:-50,
    opacity:0,
    delay:0.4,
    duration:0.8,
    stagger:0.2
})

tl.from("#main h1",{
    x:-500,
    opacity:0,
    duration:0.8,
    delay:1,
    stagger:0.4,
})

tl.from("img",{
    x:100,
    rotate:45,
    opacity:0,
    duration:0.5,
    stagger:0.5,
})





