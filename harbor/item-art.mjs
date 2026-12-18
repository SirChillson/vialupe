// The same pigments and quantities drive slot art and pickups.
// Each material runs from the sunlit edge to the deep, reflected shadow.
export const pigments = {
  brass: ["#fff8b2", "#ffd560", "#d48723", "#874021"],
  bronze: ["#ffe299", "#dc9148", "#a35426", "#5c2920"],
  ash: ["#ffd795", "#be7941", "#8c4325", "#482018"],
  iron: ["#fffbea", "#c2dfe1", "#7293a2", "#354056"],
  flax: ["#ffffd8", "#f8db94", "#cd9551", "#85532b"],
  pine: ["#c8f09a", "#80bd69", "#43835c", "#1f4544"],
  plum: ["#ffe0f6", "#db91cd", "#99558e", "#55345e"],
  sea: ["#88e8ed", "#4595bb", "#23537b", "#152e4c"],
  jade: ["#a5eee1", "#4fb7ac", "#286770", "#193445"],
  reef: ["#ffde87", "#ff8d51", "#cc4841", "#752438"],
  rose: ["#ffc6a4", "#ed806d", "#c14756", "#642745"],
  wine: ["#ffab87", "#d6533f", "#9f2d2c", "#541b28"],
  roast: ["#fff0a0", "#ffb444", "#c86626", "#763429"],
};
export function coinTier(qty) {
  return qty >= 50 ? 3 : qty >= 10 ? 2 : qty > 1 ? 1 : 0;
}
