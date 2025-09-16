let xmlns = "http://www.w3.org/2000/svg";
const text = document.querySelector(".text h1");

const changeBG = color => {
  gsap.to(":root", { "--background": color, duration: 1 });
};
const animateSeasonTextOut = season => {
  gsap.to(text, { y: 20, autoAlpha: 0, duration: 0.32, onComplete: () => {
      setTimeout(() => text.textContent = season, 250);
    } });
};
const animateSeasonTextIn = () => {
  gsap.to(text, { y: 0, autoAlpha: 1, duration: 0.32 });
};
const checkRepeatingTls = (tl, season) => {
  if (!season) {
    tl.eventCallback("onRepeat", () => {
      tl.pause();
    });
  } else {
    tl.eventCallback("onRepeat", null);
  }
};

const checkIfTlShouldPlayOrRestart = tl => {
  tl.progress() === 1 ? tl.restart() : tl.play();
};

const snowDropConfig = particle => {
  gsap.set(particle, {
    attr: {
      rx: "5",
      ry: "5",
      fill: "#FFF",
      stroke: "none" },

    autoAlpha: 0 });

};
const leafConfig = particle => {
  gsap.set(particle, {
    attr: {
      d:
      "M5.618,0c0,0-12.639,14.368,0,27.007C18.257,14.368,5.618,0,5.618,0z",
      fill: "#d0916a",
      stroke: "none" },

    autoAlpha: 0,
    rotation: gsap.utils.random(-60, 60, 1),
    transformOrigin: "50% 50%" });

};

const createParticles = (particleAmount, shape, pGroup, className, particleConfig) => {
  for (let i = 0; i < particleAmount; i++) {
    particle = document.createElementNS(xmlns, shape);
    particleGroup = document.querySelector(pGroup);
    gsap.set(particle, { attr: { class: className } });

    particleGroup.appendChild(particle);
    particleConfig();
  };
};


// ANIMATE THE RANDOM PARTICLES
const animateSnow = drop => {
  gsap.set(drop, {
    y: 0,
    x: gsap.utils.random(265, 545, 8),
    scale: gsap.utils.random(0.2, 0.4) });

  if (isWinter) {
    gsap.fromTo(
    drop,
    { autoAlpha: 1 },
    {
      duration: gsap.utils.random(6, 10),
      motionPath: {
        path: snowPaths[gsap.utils.random(0, snowPaths.length - 1, 1)],
        relative: true,
        curviness: 0.5 },

      ease: "none",
      delay: gsap.utils.random(0, 10),
      onComplete: animateSnow,
      onCompleteParams: [drop] });


  }
};

const animateLeaves = leaf => {
  gsap.set(leaf, {
    y: -20,
    x: gsap.utils.random(265, 545, 30),
    scale: gsap.utils.random(0.2, 0.35) });

  if (isFall) {
    gsap.fromTo(
    leaf,
    { autoAlpha: 1 },
    {
      duration: gsap.utils.random(6, 10),
      motionPath: {
        path:
        leafPaths[
        gsap.utils.random(0, leafPaths.length - 1, 1)],

        relative: true,
        curviness: 0.5 },

      rotation: gsap.utils.random(-360, 360),
      delay: gsap.utils.random(0, 10, 0.5),
      ease: "none",
      onComplete: animateLeaves,
      onCompleteParams: [leaf] });


  }
};


const shouldSnowDrop = (season, particle) => {
  const particleGroup = document.querySelectorAll(particle);
  if (season) {
    for (let i = 0; i < particleGroup.length; i++) {
      animateSnow(particleGroup[i]);
    }
  }
};
const shouldLeavesDrop = (season, particle) => {
  const particleGroup = document.querySelectorAll(particle);
  if (season) {
    for (let i = 0; i < particleGroup.length; i++) {
      animateLeaves(particleGroup[i]);
    }
  }
};

const shouldParticleGroupBeVisible = (season, particleGroup) => {
  !season ? gsap.to(particleGroup, { autoAlpha: 0 }) : gsap.set(particleGroup, { autoAlpha: 1 });
};


gsap.registerPlugin(MotionPathPlugin);
gsap.registerPlugin(ScrollTrigger);

gsap.set("#seed", { scale: 0, transformOrigin: "50% 50%" });
gsap.set("#holeBack,#holeFront", { scale: 0, transformOrigin: "50% 50%" });
gsap.set("#dirt ellipse", { scale: 0, transformOrigin: "50% 50%" });

let hidingText = false;

const plantSeed = () => {
  const holeTl = gsap.timeline({ onComplete: () => {
      drawTreeTl.play();
      drawLeavesTl.play();
      rotTl.play();
      cloudTl.play();
    } });
  holeTl.
  to(
  "#holeBack,#holeFront",
  {
    scale: 1,
    ease: "back.out",
    duration: 0.3 },

  0.2).

  to(
  "#holeGroup",
  {
    scale: 0,
    transformOrigin: "50% 50%",
    y: -10,
    ease: "power1.inOut" },

  1).

  to("#dirt ellipse", { scale: 1, stagger: { each: 0.05, from: 'start', duration: 0.16 } }, 0.6);


  gsap.to("#seed", {
    keyframes: [
    { y: -10, scale: 1, ease: "back.out", duration: 0.32 },
    { y: 35, rotation: -45, transformOrigin: "50% 50%", duration: 0.32, ease: "sine.in" }] });


};

// Pre scroll animations
const seedBtn = document.getElementById("plant-seed-btn");
gsap.set("#drawing", { visibility: "visible" });
gsap.set(seedBtn, { autoAlpha: 0, y: 10 });
gsap.set("#intro-text", { y: -10, autoAlpha: 0 });

// animate seed btn
const btnTl = gsap.timeline({
  defaults: { transformOrigin: "50% 50%" },
  paused: true });


btnTl.
to(
"#blur circle",
{
  scale: 2,
  stagger: { each: 0.3, repeat: -1, repeatDelay: 1 },
  autoAlpha: 0,
  duration: 1 },

"grow").

to(
"#front",
{ scale: 1.2, repeat: -1, yoyo: true, duration: 1 },
"grow");

// event listener btn
seedBtn.addEventListener("click", () => {
  gsap.to(seedBtn, {
    autoAlpha: 0,
    onComplete: () => {
      gsap.to(
      "#intro-text",
      {
        autoAlpha: 0,
        duration: 0.38,
        onComplete: () => {
          // pausing button timelines
          gsap.set(btnTl, { pause: true });
          gsap.set(document.body, { overflow: "auto" });
        } });


    } });

  plantSeed();
});

// Growing
const branches = [
"#trunkBot",
"#trunkTop",
"#branchesLeftBot path",
"#branchesLeftTop path",
"#branchestm path",
"#branchesRightBot path",
"#branchesRightTop path"];

const leaves = [
"#leavesLeftBot path",
"#leavesLeftTop path",
"#leavesRightTop path",
"#leavesRightBot path",
"#lMid path",
"#lm_one path",
"#lm_five path"];

const leafGroups = [
"#lMid",
"#leavesLeftTop",
"#leavesLeftBot",
"#leavesRightTop",
"#leavesRightBot",
"#lm_one path",
"#lm_five path"];

gsap.set(branches, { drawSVG: "0% 0%" });
gsap.set(leaves, { scale: 0, transformOrigin: "50% 50%" });

gsap.set("#lm_one_left path", { x: -6, y: -1 });
gsap.set("#lm_one_right path", { x: 3 });
gsap.set("#lm_five_down", { y: 3, x: 2 });
gsap.set("#lm_five_up", { y: -3, x: 1 });
gsap.set(
"#bl_root_leaves_g1_up path, #bl_three_leaves_up path, #bl_root_leaves_g2_up path",
{ transformOrigin: "50% 100%", y: 3 });

gsap.set(
"#bl_root_leaves_g1_down path, #bl_one_root_leaves_down path, #tl_root_leaves_down path, #tl_two_one_leaves_down path, #bl_root_leaves_g2_down path",
{ transformOrigin: "50% 0%", y: -3 });

gsap.set('.text', { autoAlpha: 0, y: 20 });

const drawTreeTl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
drawTreeTl
// animating the viewBox
.to("#drawing", { height: "auto" }, 'start').
to(
"#drawing",
{ attr: { viewBox: "250 0 300 600" }, duration: 1.5, ease: "power1.out" },
"start+=0.5")

// animating the text
.to(".text", { autoAlpha: 1, y: 0, delay: 1.6 }, "start")
// animating the tree
// animating the thickness of the branches
.to("#trunkBot,#trunkTop", { strokeWidth: 14, duration: 1 }, "start").
to("#trunkBot", { drawSVG: "0% 100%" }, "start").
to("#trunkTop", { drawSVG: "0% 100%", duration: 0.75 }, "start+=0.5")
// left side bottom branches
.to("#bl_root", { drawSVG: "0% 100%" }, "start+=0.52").
to("#bl_two", { drawSVG: "0% 100%" }, "start+=0.77")
// left side top branches
.to("#tl_root", { drawSVG: "0% 100%" }, "start+=0.72").
to("#tl_one_root", { drawSVG: "0% 100%" }, "start+=0.72").
to("#tl_two_root", { drawSVG: "0% 100%" }, "start+=0.98").
to("#tl_two_one", { drawSVG: "0% 100%" }, "start+=1.17").
to("#tl_three", { drawSVG: "0% 100%" }, "start+=1.06")
// middle branches
.to("#tm_two", { drawSVG: "0% 100%" }, "start+=1").
to("#tm_three", { drawSVG: "0% 100%" }, "start+=1.05")
// right side bottom branches
.to("#br_root", { drawSVG: "0% 100%" }, "start+=0.55")
// right side top branches
.to("#tr_root", { drawSVG: "0% 100%" }, "start+=0.65").
to("#tr_two", { drawSVG: "0% 100%" }, "start+=0.77").
to("#tr_three_root", { drawSVG: "0% 100%" }, "start+=0.77").
to("#tr_four_root", { drawSVG: "0% 100%" }, "start+=1.01");


const drawLeavesTl = gsap.timeline({
  paused: true });

drawLeavesTl
// bottom left leaves
.to("#bl_root_leaves_g1_up path", { scale: 1 }, "start+=0.92").
to("#bl_root_leaves_g2_up path", { scale: 1 }, "start+=0.9").
to("#bl_root_leaves_g2_down path", { scale: 1, y: -5 }, "start+=0.9").
to("#bl_two_leaves_down_g1 path", { scale: 1 }, "start+=0.9").
to("#bl_two_leaves_up_g1 path", { scale: 1 }, "start+=0.75").
to("#bl_two_leaves_down_g2 path", { scale: 1 }, "start+=1.2").
to("#bl_two_leaves_up_g2 path", { scale: 1 }, "start+=1.2")
// topLeft_root_leaves
.to(
"#tl_root_leaves_up path",
{ scale: 1, stagger: { each: 0.075, from: "start" } },
"start+=0.86").

to(
"#tl_root_leaves_down path",
{ scale: 1, stagger: { each: 0.075, from: "start" } },
"start+=0.88")

//topLeft_one_root_leaves
.to(
"#tl_one_root_leaves_up path",
{ scale: 1, stagger: { each: 0.075, from: "start" } },
"start+=0.88").

to(
"#tl_one_root_leaves_down path",
{ scale: 1, stagger: { each: 0.075, from: "end" } },
"start+=0.88")

// topLeft_two_root_leaves
.to("#tl_two_root_leaves_left path", { scale: 1 }, "start+=1.42").
to("#tl_two_root_leaves_right path", { scale: 1 }, "start+=1.34")
// topLeft_two_one_leaves
.to("#tl_two_one_leaves_up path", { scale: 1 }, "start+=1.50").
to("#tl_two_one_leaves_down path", { scale: 1 }, "start+=1.48").
to("#tl_three_leaves_up path", { scale: 1 }, "start+=1.54").
to("#tl_three_leaves_down path", { scale: 1 }, "start+=1.48")
// leaves mid
// leavesMid_one
.to(
"#lm_one_left path",
{ scale: 1, stagger: { each: 0.075, from: "start" } },
"start+=0.88").

to(
"#lm_one_right path",
{ scale: 1, stagger: { each: 0.075, from: "start" } },
"start+=0.9")

// leavesMid_three
.to("#lm_three_left path", { scale: 1 }, "start+=1.34").
to("#lm_three_right path", { scale: 1 }, "start+=1.4")
// leavesMid_four
.to("#lm_four_left path", { scale: 1 }, "start+=1.5").
to("#lm_four_right path", { scale: 1 }, "start+=1.58")
// leavesMid_five
.to("#lm_five_up path", { scale: 1 }, "start+=1.2").
to("#lm_five_down path", { scale: 1 }, "start+=1.2")
// leaves right
// botRight_root_leaves
.to("#br_root_leaves_g1 path", { scale: 1 }, "start+=0.73").
to("#br_root_leaves_g2 path", { scale: 1 }, "start+=0.93")
// botRight_one_leaves
// topRight_root
.to("#tr_root_g2 path", { scale: 1 }, "start+=0.88").
to("#tr_root_g3 path", { scale: 1, y: -1 }, "start+=1")
// topRight_two_leaves
.to("#tr_two_leaves_g1 path", { scale: 1 }, "start+=0.92").
to("#tr_two_leaves_g2 path", { scale: 1 }, "start+=1.04")
// topRight_three_root_leaves
.to("#tr_three_root_leaves_g1 path", { scale: 1 }, "start+=0.94").
to("#tr_three_root_leaves_g2 path", { scale: 1 }, "start+=1.16")
// topRight_four_root_leaves
.to("#tr_four_root_leaves_g1 path", { scale: 1 }, "start+=0.94").
to("#tr_four_root_leaves_g2 path", { scale: 1 }, "start+=1.2");



// leaf + tree rotation
const rotTl = gsap.timeline({
  paused: true,
  yoyo: true,
  repeat: -1,
  defaults: {
    ease: "sine.inOut",
    duration: 1,
    rotation: 1,
    transformOrigin: "50% 100%" },

  delay: 2.08 });


rotTl.
to("#tl,#bl", { transformOrigin: "100% 100%" }, "rotate").
to("#tr,#br", { transformOrigin: "0% 100%" }, "rotate").
to("#trunkTopGroup", { rotation: 0.35 }, "rotate").
to("#lm_five", { rotation: 0.5 }, "rotate").
to("#tm_two_g,#lm_three", { transformOrigin: "100% 100%" }, "rotate").
to("#tm_three_g,#lm_four", { transformOrigin: "0% 100%" }, "rotate");

gsap.set("#clouds", {
  autoAlpha: 0,
  scale: 1.05,
  y: 30,
  transformOrigin: "50% 50%" });


const cloudTl = gsap.timeline({
  paused: true,
  delay: 1 });

cloudTl.
to("#clouds", { y: -20, scale: 1, autoAlpha: 1, duration: 1 }).
to("#cloudGroup", {
  y: "+=1",
  duration: 1,
  repeat: -1,
  yoyo: true,
  transformOrigin: "50% 50%",
  ease: "sine.inOut" });



// Spring
let isSpring = false;

gsap.set('#birdR g,#birdL g', { transformOrigin: "50% 50%", scale: 0.1, y: -6, autoAlpha: 0 });


const birdTl = gsap.timeline({ repeat: -1, paused: true });

birdTl.
set("#birdL g,#birdR g", { autoAlpha: 1 }, 'flap').
to(
".wingL",
{
  rotation: -28,
  transformOrigin: "100% 100%",
  repeat: 24,
  yoyo: true,
  yoyoEase: "sine.in",
  ease: "sine.in",
  duration: 0.5 },

"flap").

to(
".wingR",
{
  rotation: 28,
  transformOrigin: "0% 100%",
  repeat: 24,
  yoyo: true,
  yoyoEase: "sine.in",
  ease: "sine.in",
  duration: 0.5 },

"flap").

to(
"#birdL g",
{ x: -100, y: -30, scale: 1, duration: 12, ease: "expoScale(0.1,1)" },
"flap").

to("#birdL g", { autoAlpha: 0, duration: 1 }, "flap+=11").

to(
"#birdR g",
{ x: 100, y: -30, scale: 1, duration: 12, ease: "expoScale(0.1,1)" },
"flap").

to("#birdR g", { autoAlpha: 0, duration: 1 }, "flap+=11");

// START    
const startTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#start",
    start: "top top",
    end: "center #spring",
    onUpdate: self => {
      if (self.progress > 0.5 && self.direction === -1 && hidingText === true) {
        hidingText = false;
        text.textContent = "Seasons";
        animateSeasonTextIn();

      }
      if (self.progress > 0.5 && self.direction === 1 && hidingText === false) {
        hidingText = true;
        animateSeasonTextOut("Spring");
      }
    },
    onEnterBack: () => {
      hidingText = false;
      animateSeasonTextIn();
    } } });



// SPRING
const springTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#spring",
    start: "top top",
    end: "bottom #summer",
    onEnter: () => {
      hidingText = false;
      isSpring = true;
      // change bg color
      changeBG("#c8d1fb");
      // check if birds should be flying
      checkIfTlShouldPlayOrRestart(birdTl);
      // animate season text
      animateSeasonTextIn();
    },
    onEnterBack: () => {
      isSpring = true;
    },
    onLeave: () => {
      isSpring = false;
      checkRepeatingTls(birdTl, isSpring);
    },
    onLeaveBack: () => {
      isSpring = true;
      // change bg color
      changeBG("#edf0ff");
      // hide background trees
      gsap.to("#treeBGR,#treeBGL", {
        scale: 0,
        transformOrigin: "50% 100%",
        ease: "back.in(1)",
        duration: 1,
        stagger: 0.3 });

    },
    onUpdate: self => {
      if (self.progress < 0.5 && self.direction === -1) {
        animateSeasonTextOut("Seasons");
      }
      if (self.progress > 0.5 && self.direction === 1 && hidingText === false) {
        hidingText = true;
        animateSeasonTextOut("Summer");
      }
    } } });




// SUMMER
gsap.set("#sun", { autoAlpha: 0, rotation: -45, transformOrigin: "50% 50%" });
let isSummer = false;

const summerTl = gsap.timeline({ paused: true });
summerTl.to("#sun", {
  y: -20,
  autoAlpha: 1,
  rotation: 0,
  ease: "back.out",
  duration: 1 });

// scroll trigger
ScrollTrigger.create({
  trigger: "#summer",
  start: "top top",
  end: "bottom #fall",
  onEnter: () => {
    hidingText = false;
    isSummer = true;
    checkIfTlShouldPlayOrRestart(summerTl);
    animateSeasonTextIn();
  },
  onEnterBack: () => {
    isSummer = true;
    changeBG("#c8d1fb");
    gsap.to(leaves, { attr: { fill: "#6BDE84", duration: 0.5 } });
    gsap.to("#birdGroup", { autoAlpha: 1 });
  },
  onLeave: () => {
    isSummer = false;
    gsap.to('#birdGroup', { autoAlpha: 0 });
  },
  onUpdate: self => {
    if (self.progress < 0.5 && self.direction === -1) {
      animateSeasonTextOut("");
    }
    if (self.progress > 0.5 && self.direction === 1 && hidingText === false) {
      hidingText = true;
      animateSeasonTextOut("Fall");
    }
  } });



// sun exits view timeline
const sunExitTl = gsap.timeline({ paused: true });
sunExitTl.to("#sun", { autoAlpha: 0, y: 0, ease: "back.in", duration: 1 });


// FALL
let isFall = false;
const fallTl = gsap.timeline({ paused: true });
fallTl.
to(":root", { "--background": "#fbe2c8", duration: 1 }, "fall").
to(leaves, { attr: { fill: "#D0916A" }, duration: 1 }, "fall");
// .to(leafGroups, { autoAlpha: 0, duration: 1 }, "fall+=0.5");

// create leaf particles
createParticles(10, "path", "#leafGroup", "leaf", () => leafConfig('.leaf'));
const leafPaths = [
[{ x: -8, y: 50 }, { x: 8, y: 100 }, { x: -13, y: 200 }, { x: 10, y: 250 }],
[{ x: -6, y: 50 }, { x: 14, y: 100 }, { x: -13, y: 200 }, { x: 10, y: 250 }],
[{ x: -6, y: 50 }, { x: 6, y: 100 }, { x: -6, y: 200 }, { x: 6, y: 250 }]];

// scroll trigger
const fallTl2 = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    trigger: "#fall",
    start: "top top",
    end: "bottom #winter",
    scrub: true,
    onEnter: () => {
      hidingText = false;
      isFall = true;
      checkIfTlShouldPlayOrRestart(fallTl);
      checkIfTlShouldPlayOrRestart(sunExitTl);
      // show leaves
      shouldParticleGroupBeVisible(isFall, "#leafGroup");
      shouldLeavesDrop(isFall, ".leaf");
      animateSeasonTextIn();
    },
    onEnterBack: () => {
      isFall = true;
      changeBG("#fbe2c8");
      // hide the snow
      gsap.to(treeSnow, { autoAlpha: 0 });
      // show the leaves
      shouldParticleGroupBeVisible(isFall, "#leafGroup");
      shouldLeavesDrop(isFall, ".leaf");
    },
    onLeave: () => {
      isFall = false;
      // stop the falling leaves
      shouldLeavesDrop(isFall, ".leaf");
      // hide leaves 
      shouldParticleGroupBeVisible(isFall, "#leafGroup");
    },
    onLeaveBack: () => {
      isFall = false;
      shouldLeavesDrop(isFall, ".leaf");
      shouldParticleGroupBeVisible(isFall, "#leafGroup");
    },
    onUpdate: self => {
      if (self.progress < 0.5 && self.direction === -1) {
        animateSeasonTextOut("");
      }
      if (self.progress > 0.5 && self.direction === 1 && hidingText === false) {
        hidingText = true;
        animateSeasonTextOut("Winter");
      }
    } } });



fallTl2.
to(leafGroups, { autoAlpha: 0, duration: 0.016, ease: "none" }, 0.5);

// Winter
let isWinter = false;
const snowPaths = [
[
{ x: 10, y: 50 },
{ x: -10, y: 100 },
{ x: 15, y: 200 },
{ x: -20, y: 250 }],

[
{ x: -5, y: 50 },
{ x: 14, y: 100 },
{ x: -22, y: 200 },
{ x: 5, y: 250 }]];



createParticles(
50,
"ellipse",
"#snowGroup",
"snowDrop",
() => snowDropConfig('.snowDrop'));


const treeSnow = ["#tr_snow", "#tl_snow", "#top_snow", "#br_snow", '#bl_snow', '#tm_snow_right', '#tm_snow_left'];
gsap.set(treeSnow, { autoAlpha: 0 });

const snowTl = gsap.timeline({ paused: true });

snowTl.
to(treeSnow, { autoAlpha: 1, duration: 1 }, "winter").
to(":root", { "--background": "#edf0ff" }, "winter");


// scroll trigger
ScrollTrigger.create({
  trigger: "#winter",
  start: "top top",
  end: "bottom #end",
  onEnter: () => {
    hidingText = false;
    isWinter = true;
    shouldParticleGroupBeVisible(isWinter, "#snowGroup");
    checkIfTlShouldPlayOrRestart(snowTl);
    shouldSnowDrop(isWinter, ".snowDrop");
    animateSeasonTextIn();
  },
  onEnterBack: () => {
    isWinter = true;
    shouldParticleGroupBeVisible(isWinter, "#snowGroup");
    shouldSnowDrop(isWinter, ".snowDrop");
  },
  onLeaveBack: () => {
    isWinter = false;
    shouldParticleGroupBeVisible(isWinter, "#snowGroup");
    shouldSnowDrop(isWinter, ".snowDrop");
  },
  onUpdate: self => {
    if (self.progress < 0.5 && self.direction === -1) {
      animateSeasonTextOut("");
    }
    if (self.progress > 0.5 && self.direction === 1) {
      animateSeasonTextOut("");
    }
  } });


/* */
// Progress bar scroll trigger
const progressTl = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    start: "top top",
    end: "bottom bottom",
    scrub: true } });



progressTl.to('.progress-bar', { value: 100 }, 0);

// onLoad 
const onLoad = gsap.timeline({ paused: true });
onLoad.
to(".loader", { autoAlpha: 0 }, 'fadeIn').
to(
"#intro-text",
{
  x: 0,
  y: 0,
  autoAlpha: 1,
  duration: 1,
  ease: "power3.out" },
'fadeIn+=0.45').

to(
seedBtn,
{
  y: 0,
  autoAlpha: 1,
  onStart: () => {
    // animate the btn
    btnTl.play();
  } },
'fadeIn+=0.7');


/* IMAGESLOADED PRELOADER */
const images = document.querySelectorAll('img');
let imgToLoad = imagesLoaded(images);
let loadedCount = 0;

const loadTl = gsap.timeline({ paused: true });
loadTl.to('.loader-bar span', { x: 0, ease: "none", duration: 0.5 });


imgToLoad.on('progress', () => {
  loadedCount++;
  loadingProgress = loadedCount / images.length;
  gsap.to(loadTl, {
    progress: loadingProgress,
    ease: "none",
    duration: 0.5,
    onComplete: () => {
      onLoad.play();
    } });

});