
anime({
  targets: '.line-mv',
  translateX: ['-3vh', '90vw'], // Move 80% of the container's width
  easing: 'easeInOutCubic',
  duration: 2000, // Animation duration in milliseconds
  loop: true, // Repeat indefinitely
  direction: 'alternate'
});

anime({
  targets: '.line2-mv',
  translateY: ['-5vh', '90vw'], // Move 80% of the container's width
  easing: 'easeInOutCubic',
  duration: 3000, // Animation duration in milliseconds
  loop: true, // Repeat indefinitely
  direction: 'infinite',
  delay: anime.stagger(500)
});


// const scroll = new LocomotiveScroll({
//   el: document.querySelector('#all-in-one'),
//   smooth: true
// });
