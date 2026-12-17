// Small enamel illustrations, drawn in the same 44-unit space as the dock.
const sprig =
  '<path stroke="#e2bb71" d="M12 39 33 6"/><path fill="#91b579" d="M17 31Q5 30 7 20Q17 20 17 31M17 31Q23 21 34 26Q26 35 17 31M22 22Q12 18 16 9Q24 13 22 22M24 19Q31 10 39 15Q35 23 24 19M29 13Q26 6 35 3Q39 10 29 13"/>';
function seafood(c, b, g = false) {
  return (
    '<g transform="rotate(-38 22 22)"><path fill="' +
    b +
    '" d="M21 18 17 9Q26 9 29 16M23 29 18 34 16 28"/><path fill="' +
    c +
    '" d="M39 22Q30 6 11 20L3 14 5 22 3 30 11 24Q30 38 39 22Z"/><path fill="' +
    b +
    '" stroke="none" d="M12 23Q28 29 37 22Q29 35 12 23"/><path fill="none" d="M30 16Q25 22 30 28"/><circle fill="#202425" stroke="#f6df9a" cx="33" cy="21" r="2"/>' +
    (g
      ? '<path stroke="#73381e" d="M14 20 17 25M19 18 22 26M24 18 26 25"/>'
      : '<path stroke="#fff8dc" d="m16 20 8-2"/>') +
    "</g>"
  );
}
const art = {
  bag: `<path d="M14 13V9Q15 3 22 3Q30 3 30 13" stroke="#28180e" stroke-width="6" fill="none"/>
  <path d="M14 13V9Q15 3 22 3Q30 3 30 13" fill="none" stroke="#bd8852" stroke-width="3"/>
  <path fill="#6d341d" d="M6 14Q18 6 37 13L40 34 36 39Q19 43 5 37Z"/>
  <path fill="#a9572f" d="M8 15 34 13 35 37Q23 40 8 36Z"/>
  <path fill="#c68346" d="M6 12Q19 8 36 12L35 23Q22 29 6 23Z"/>
  <path stroke="#f0b96c" fill="none" d="M9 14Q20 11 33 14"/>
  <path fill="#66361b" d="M18 12H24V33H18Z"/>
  <rect x="16" y="21" width="10" height="8" rx="2" fill="#f3bf61"/><path stroke="#753f24" d="M19 25h4"/> `,
  gear: `<path fill="#ba8950" d="M10 5 16 3Q22 14 28 3L34 5Q32 16 40 17L34 27 36 37 23 41 8 37 10 26 4 17Q12 15 10 5Z"/>
  <path d="M16 6Q22 15 28 6L31 7Q26 16 22 16T13 7Z" fill="#633c29"/>
  <path fill="#e7b777" d="M8 18 13 11 22 16 31 11 36 18Q33 25 22 21 12 25 8 18"/>
  <path fill="#815238" d="M11 23 22 26 33 23 32 32 22 35 12 32Z"/>
  <path d="M22 16V21M13 26 22 28 31 26M13 30 22 32 31 30M11 35 22 38 33 35" fill="none" stroke="#eecc88"/>`,
  skills: `<path fill="#9d562f" d="M5 22H14V37H5Z"/><path fill="#70988d" d="M17 14H26V37H17Z"/><path fill="#d4a359" d="M29 6H38V37H29Z"/>
  <path fill="none" stroke="#ffdc9a" d="M7 34V24H12M19 34V16H24M31 34V8H36"/><path stroke="#b98c56" stroke-width="2" d="M3 39H41"/>`,
  journalOpen: `<path fill="#9b6641" d="M7 5H36Q42 6 40 14H9Q2 14 7 5Z"/>
  <path fill="#ebcd94" d="M7 5H37Q31 5 33 16L35 31Q36 39 29 39H7Q14 36 11 22L10 11Q10 6 7 5Z"/>
  <path fill="#bd9358" d="M6 39Q2 38 4 31H26Q24 38 30 39Z"/>
  <path d="M15 13H28M16 17H28M16 21H24" stroke="#976039"/>
  <path fill="#a33b25" d="M26 28 24 41 30 36 35 40 33 28Z"/><circle cx="30" cy="27" r="6" fill="#b84329"/><path stroke="#ef9456" d="M29 24l3 3-3 2"/>`,
  places: `<path fill="#d9b67b" d="M3 10 15 5 28 10 40 5 41 34 29 39 16 34 4 39Z"/>
  <path fill="#50817c" stroke="none" d="M4 23L12 18 17 19 24 28 31 26 40 15 40 33 29 38 16 33 5 37Z"/>
  <path fill="none" stroke="#654321" d="M15 6 16 33M28 11 29 38"/>
  <path d="M7 15L22 19 35 10" stroke="#9b4128" stroke-dasharray="2 3" fill="none" stroke-width="2"/><path d="M19 14 26 22M26 14 19 22" stroke="#9b3423" stroke-width="3"/>`,
  info: `<circle cx="22" cy="22" r="18" fill="#99693b"/><circle cx="22" cy="22" r="15" fill="#354f4c" stroke="#efd9a4"/><path d="M15 17C15 7 30 7 29 16Q29 19 24 22Q21 23 21 26" stroke="#f2d299" stroke-width="4" fill="none"/><circle cx="21" cy="32" r="2.6" fill="#ffe1a7" stroke="none"/>`,
  sandals: `<path fill="#8e4529" d="M8 8H24L22 22 40 32Q41 39 29 39H6L5 31Z"/>
  <path fill="#e4b575" d="M5 34 39 33 37 38 5 39Z"/><path stroke="#deb27c" stroke-width="3" d="M9 12H23M9 18H22M9 23 19 32M22 23 10 32M32 29 30 33"/>`,
  coin: '<g fill="#cc7e18"><ellipse cx="16" cy="31" rx="12" ry="6"/><ellipse cx="16" cy="26" rx="12" ry="6"/><ellipse cx="16" cy="21" rx="12" ry="6"/><ellipse fill="#fbd36c" cx="16" cy="16" rx="12" ry="6"/><circle cx="29" cy="25" r="12" fill="#f7b839"/><circle cx="29" cy="25" r="8" fill="#d08927"/><path fill="#fff1a0" d="m29 19 4 6-4 6-4-6Z"/></g>',
  Cooking: `<path d="M20 40Q2 40 6 22L11 28Q9 17 23 3Q21 14 29 17L31 10Q44 33 28 39Z" fill="#d45027"/><path d="M20 39Q9 31 19 20L20 26Q27 25 25 18Q38 35 24 39" fill="#ffcb59" stroke="#9a4118"/><path fill="#ffedab" stroke="none" d="M21 39Q17 34 24 29Q23 33 26 34L24 39Z"/>`,
  Fishing: seafood("#94d9dc", "#4888ae"),
  fish: seafood("#94d9dc", "#558baf"),
  mullet: seafood("#ed8b59", "#f6ca6e"),
  grilled: seafood("#e6ac58", "#a2532d", true),
  roast:
    seafood("#e18e45", "#ffce7e", true) +
    '<g transform="translate(23 19) scale(.53)">' +
    sprig +
    "</g>",
  thyme: sprig,
  octopus:
    '<path fill="none" stroke="#f18d82" stroke-width="4" d="M14 21Q10 32 4 28M18 22Q19 42 9 35M22 24Q21 42 29 37M26 23Q37 39 39 27M29 21Q41 26 39 17"/><path fill="#ca6365" d="M12 24Q3 5 22 4Q37 6 30 23Q24 30 12 24"/><path fill="none" stroke="#ffbba1" d="M13 14Q14 8 20 8"/><circle cx="17" cy="19" r="2" fill="#ffe8aa"/><circle cx="25" cy="19" r="2" fill="#ffe8aa"/>',
  skewer:
    '<path stroke-width="3" stroke="#edce7f" d="M5 39 39 5"/><g transform="rotate(45 22 22)" fill="#cf623a"><rect x="13" y="4" width="18" height="9" rx="4"/><rect x="12" y="15" width="20" height="9" rx="4"/><rect x="14" y="26" width="16" height="9" rx="4"/><path stroke="#ffc480" stroke-width="3" d="M18 8h7m-8 11h7m-6 11h5"/></g>',
  pearl:
    '<circle fill="#c88391" cx="21" cy="24" r="15"/><circle fill="#f9c8c1" cx="23" cy="21" r="12" stroke="none"/><circle cx="26" cy="17" r="5" fill="ivory" stroke="none"/><path fill="#fff7d8" d="M34 1 36 7 42 9 36 11 34 17 32 11 26 9 32 7Z"/>',
  torch: `<g transform="rotate(32 22 22)"><path fill="#ad6030" d="M19 19h6l-1 23h-4Z"/><path fill="#f4b661" d="m19 25 6-2v3l-6 2zm1 12 4-2v2l-4 2z"/><path fill="#fa6426" d="M17 20C8 13 21 7 17 0q9 3 8 11l4-5q5 10-3 14Z"/><path fill="#ffde5d" stroke="none" d="M20 20q-6-3 0-12 0 5 3 6l4-4q2 7-3 10Z"/><path fill="#784330" d="M15 17h14l-4 6h-6Z"/><path stroke="#eca942" d="M16 19h12m-10 2h8"/></g>`,
  line: '<g fill="#c7813e"><path d="M4 29 27 5 33 11 10 35Z"/><path stroke="#ffdc95" stroke-width="3" d="m10 20 9 9m-6-12 9 9m-6-12 9 9m-6-12 9 9"/></g><path fill="none" stroke="#fbe7b5" d="M21 17Q36 2 36 25"/><path fill="none" stroke="#b3d5d9" stroke-width="3" d="M36 24Q39 46 25 37Q22 36 23 30L27 33"/>',
  rod: '<path fill="#e5a757" d="M4 37Q19 10 36 4Q18 20 9 41Z"/><path stroke-width="3" d="m11 28 5 4m2-13 4 3"/><path stroke="#fff5c4" d="m36 5-3 21"/><ellipse fill="#dc562e" cx="33" cy="30" rx="4" ry="7"/>',
  net: '<path fill="#508087" stroke="#fac97b" d="M23 6Q25 18 39 31Q30 42 4 35Q16 23 23 6Z"/><path stroke="#ffda97" fill="none" d="m17 19 13 17m-18-9 7 10m10-18L13 36m20-11L23 37M23 6Q13 10 17 4Q22 0 23 6Q34 16 38 9"/>',
  bait: '<path fill="none" stroke="#6a3122" stroke-width="8" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/><path fill="none" stroke="#ff9779" stroke-width="5" d="M8 13C2 35 37 1 33 18S6 28 14 35Q21 41 35 29"/>',
};
export function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 44 44" stroke="#482b23" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">' +
    art[id] +
    "</svg>"
  );
}
