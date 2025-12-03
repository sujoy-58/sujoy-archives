

function updateDateTime() {
    // create a new `Date` object
    const now = new Date();

    // get the current date and time as a string
    const currentDateTime = now.toLocaleString();

    // update the `textContent` property of the `span` element with the `id` of `datetime`
    document.querySelector('#datetime').textContent = currentDateTime;
}

// call the `updateDateTime` function every second
setInterval(updateDateTime, 1000);

var time = document.querySelector('.date-time');
gsap.from(time, {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 1.2
})

//navbar
var nav = document.querySelector("#navbar");
var effect = document.querySelector('#hover-effect');
// var floatHover = document.querySelector("#nav-hover");
var navContain = nav.querySelectorAll('.nav-links');
var logo = document.querySelector("#logo");
var lSpan = logo.querySelectorAll('span');
var background = document.querySelector(".bg2");
var upperlogo = document.querySelector("#upperlogo");



gsap.from(background, {
    y: -20,
    duration: 4,
    delay: 3,
    repeat: -1,
    ease: "power1.inOut",
    yoyo: true
})
gsap.from(nav, {
    y: -10,
    duration: 1,
    opacity: 0,
    delay: 1
})


logo.addEventListener("mouseenter", () => {
    gsap.to(upperlogo, {
        // rotation: -90,
        x: 40,
        transformOrigin: 'right',
        duration: 1.5, // Adjust the duration as needed
        ease: 'expo.out' // Use a different ease if needed
    })
})
logo.addEventListener("mouseleave", () => {
    gsap.to(upperlogo, {
        // rotation: -10,
        x: 0,
        transformOrigin: 'right',
        duration: 1.5, // Adjust the duration as needed
        ease: 'expo.out' // Use a different ease if needed
    })
})

// for entering the div 

navContain.forEach(function (e) {
    e.addEventListener('mouseenter', function () {
        gsap.to(e, {
            y: -5,
            opacity: 1,
            duration:0.3
        })

    });
});
// for leaving the div 

navContain.forEach(function (e) {
    e.addEventListener('mouseleave', function () {
        gsap.to(e, {
            y: 0,
            opacity: 1,
            duration:0.3
        })
    });
});
// to follow the mouse 

// navContain.forEach(function (e) {
//     e.addEventListener('mousemove', function (dets) {
//         gsap.to(effect, {
//             left: dets.x -60,
//             top: dets.y -60
//         })
//     });
// });


//first line

var firstLine = document.querySelector("#text1");
var heading1 = document.querySelector(".heading-text");
var texts = heading1.querySelectorAll(".div-text1");

var video1 = document.querySelector("#video1");

gsap.to(firstLine, {
    y: -50,
    // opacity:0,
    scrollTrigger: {
        trigger: "#text1",
        scroller: "body",
        // markers:true,
        start: "top 15%",
        // end: "top 10%",
        scrub: 1.2
    }
})
gsap.from(texts, {
    x: 30,
    // y:30,
    // rotateY: 40,
    rotateX: 40,
    scale: 1.2,
    stagger: 0.12,
    delay: 0.5,
    opacity: 0

})
gsap.from(video1, {
    x: 60,
    opacity: 0,
    delay: 1.5
})
// gsap.to(video1,{
//     y:50,
//     scrollTrigger: {
//         trigger: "#video1",
//         scroller: "body",
//         // markers:true,
//         start: "top 15%",
//         // end: "top 10%",
//         scrub:1.2
//     }
// })

texts.forEach(function (e) {
    e.addEventListener('mouseenter', function () {
        gsap.to(effect, {
            scale: 1,
            opacity: 1,
        })

    });
});
// for leaving the div 

texts.forEach(function (e) {
    e.addEventListener('mouseleave', function () {
        gsap.to(effect, {
            scale: 0,
            opacity: 0
        })
    });
});
// to follow the mouse 

texts.forEach(function (e) {
    e.addEventListener('mousemove', function (dets) {
        gsap.to(effect, {
            left: dets.x - 40,
            top: dets.y - 40
        })
    });
});


// second line
var secondLine = document.querySelector("#text2");
var heading2 = document.querySelector(".heading-text-2");
var texts2 = heading2.querySelectorAll("div");
var video2 = document.querySelector("#video2");


gsap.from(texts2, {
    x: 30,
    // rotateY: 60,
    rotateX: 40,
    scale: 1.2,
    stagger: 0.12,
    delay: 0.7,
    opacity: 0,
})
gsap.to(secondLine, {
    y: -100,
    // opacity:0,
    scrollTrigger: {
        trigger: "#text2",
        scroller: "body",
        // markers:true,
        start: "top 35%",
        scrub: 1.2
    }
})

gsap.from(video2, {
    x: -60,
    opacity: 0,
    delay: 1.7
})
// gsap.to(video2,{
//     y:30,
//     scrollTrigger: {
//         trigger: "#video2",
//         scroller: "body",
//         // markers:true,
//         start: "top 40%",
//         scrub:1.2
//     }
// })
texts2.forEach(function (e) {
    e.addEventListener('mouseenter', function () {
        gsap.to(effect, {
            scale: 1,
            opacity: 1,
        })

    });
});
// for leaving the div 

texts2.forEach(function (e) {
    e.addEventListener('mouseleave', function () {
        gsap.to(effect, {
            scale: 0,
            opacity: 0
        })
    });
});
// to follow the mouse 

texts2.forEach(function (e) {
    e.addEventListener('mousemove', function (dets) {
        gsap.to(effect, {
            left: dets.x - 40,
            top: dets.y - 40
        })
    });
});

// third line 
var thirdLine = document.querySelector("#text3");
var heading3 = document.querySelector(".heading-text-3");
var texts3 = heading3.querySelectorAll("div");
var extraAbt = document.querySelector('.something-abt');
var video3 = document.querySelector("#video3");



gsap.from(texts3, {
    x: 30,
    // y:30,
    // rotateX:30,
    // rotateY: 60,
    rotateX: 40,
    scale: 1.2,
    stagger: 0.12,
    delay: 0.5,
    opacity: 0
})
gsap.to(thirdLine, {
    y: -150,
    // opacity:0,
    scrollTrigger: {
        trigger: "#text3",
        scroller: "body",
        // markers:true,
        start: "top 55%",
        scrub: 1.2
    }
})

gsap.from(video3, {
    y: 60,
    opacity: 0,
    delay: 1.9
})
// gsap.to(video3,{
//     y:30,
//     scrollTrigger: {
//         trigger: "#video3",
//         scroller: "body",
//         markers:true,
//         start: "top 85%",
//         scrub:1.2
//     }
// })


texts3.forEach(function (e) {
    e.addEventListener('mouseenter', function () {
        // gsap.to(effect, {
        //     scale: 1,
        //     opacity: 1,
        // })

        gsap.to(extraAbt, {
            scale: 1,
            opacity: 1,
            duration: 0.6
        })



    });
});
// for leaving the div 

texts3.forEach(function (e) {
    e.addEventListener('mouseleave', function () {
        // gsap.to(effect, {
        //     scale: 0,
        //     opacity: 0
        // })
        gsap.to(extraAbt, {
            scale: 0,
            opacity: 0,
            duration: 0.6
        })

    });
});
// to follow the mouse 

texts3.forEach(function (e) {
    e.addEventListener('mousemove', function (dets) {
        // gsap.to(effect, {
        //     left: dets.x - 40,
        //     top: dets.y - 40
        // })
        gsap.to(extraAbt, {
            left: dets.x + 40,
            bottom: dets.y + 30
        })

    });
});

var middleLine = document.querySelector('.line1');

gsap.from(middleLine, {
    opacity: 0,
    duration: 1.2,
    delay: 1.5
})

//second page

var bgLines = document.querySelector(".bg-lines");
var abtText = document.querySelector(".text-abt");
var headLines = abtText.querySelectorAll("h1");
var imageSec = document.querySelector(".container-img");
var imgParts1 = document.querySelector(".parts1");
var imgParts2 = document.querySelector(".parts2");
var imgParts3 = document.querySelector(".parts3");
var imgParts4 = document.querySelector(".parts4");
var imgParts5 = document.querySelector(".parts5");
var imgParts6 = document.querySelector(".parts6");


gsap.from(bgLines, {
    opacity: 0,
    duration: 2.5,
    delay: 1,
    scrub: 1.2
})



// headLines.forEach((e)=>{
gsap.from(headLines, {
    x: -200,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    scrollTrigger: {
        trigger: "abtText",
        scroller: "body",
        // markers:true,
        scrub: 3
        // start:"top 70vh"
        // start:"top 110vh"
    }
})

// })

gsap.from(imgParts1, {
    y: -70,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "imgParts1",
        scroller: "body",
        scrub: 3
    }
})
gsap.from(imgParts2, {
    y: -70,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    scrollTrigger: {
        trigger: "imgParts2",
        scroller: "body",
        scrub: 3
    }
})
gsap.from(imgParts3, {
    y: -70,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    scrollTrigger: {
        trigger: "imgParts3",
        scroller: "body",
        scrub: 3
    }
})

gsap.from(imgParts4, {
    x: -90,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    scrollTrigger: {
        trigger: "imgParts4",
        scroller: "body",
        scrub: 3
    }
})
gsap.from(imgParts5, {
    x: 90,
    opacity: 0,
    duration: 1,
    delay: 0.8,
    scrollTrigger: {
        trigger: "imgParts5",
        scroller: "body",
        scrub: 3
    }
})
gsap.from(imgParts6, {
    y: 70,
    opacity: 0,
    duration: 1,
    delay: 0.8,
    scrollTrigger: {
        trigger: "imgParts6",
        scroller: "body",
        scrub: 3
    }
})







