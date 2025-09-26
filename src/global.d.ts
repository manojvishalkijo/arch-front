declare module "gsap" {
  const gsap: {
    to: (target: gsap.TweenTarget, vars: gsap.TweenVars) => gsap.core.Tween;
    from: (target: gsap.TweenTarget, vars: gsap.TweenVars) => gsap.core.Tween;
    fromTo: (
      target: gsap.TweenTarget,
      fromVars: gsap.TweenVars,
      toVars: gsap.TweenVars
    ) => gsap.core.Tween;
    set: (target: gsap.TweenTarget, vars: gsap.TweenVars) => gsap.core.Tween;
    timeline: (vars?: gsap.TimelineVars) => gsap.core.Timeline;
  };
  export default gsap;
}
