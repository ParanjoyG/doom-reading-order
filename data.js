// Reading order. Each step is [seriesKey, issues, optional?]. "1-6" expands to a range.
// Changing a series key or issue number resets the saved tick for that issue.
const SERIES = {
  f461: { name: "Fantastic Four (1961)", tone: "blue" },
  f4an: { name: "Fantastic Four Annual", tone: "blue" },
  bod:  { name: "Books of Doom", tone: "green" },
  tt:   { name: "Doctor Strange & Doctor Doom: Triumph and Torment", tone: "plum" },
  sw84: { name: "Secret Wars (1984)", tone: "red" },
  drff: { name: "Dark Reign: Fantastic Four", tone: "green" },
  f4:   { name: "Fantastic Four", tone: "blue" },
  ff:   { name: "FF (2011)", tone: "slate" },
  av:   { name: "Avengers (2012)", tone: "red" },
  na:   { name: "New Avengers (2013)", tone: "plum" },
  inf:  { name: "Infinity", tone: "ochre" },
  sw:   { name: "Secret Wars (2015)", tone: "green" },
  thor: { name: "Thors", tone: "ochre" },
  iim:  { name: "Infamous Iron Man", tone: "red" },
  owud: { name: "One World Under Doom", tone: "green" },
};
const PARTS = [
  { title: "Doom basics", note: "Who he is, and why he hates Reed Richards.", steps: [
    ["f461","5"],["f4an","2"],["bod","1-6"],["tt","GN"]] },
  { title: "The original Secret Wars", note: "A separate story that the 2015 version echoes.", steps: [["sw84","1-12"]] },
  { title: "Hickman’s Fantastic Four", note: "There is no Fantastic Four #589–599. From #600 the two series alternate.", steps: [
    ["drff","1-5"],["f4","570-588"],["ff","1-11"],["f4","600"],["ff","12"],["f4","601"],["ff","13"],["f4","602"],["ff","14"],
    ["f4","603"],["ff","15"],["f4","604"],["ff","16"],["f4","605,605.1,606"],["ff","17-18"],["f4","607-608"],["ff","19-21"],
    ["f4","609-610"],["ff","22"],["f4","611"],["ff","23"]] },
  { title: "Hickman’s Avengers", note: "Two Avengers series, one story, with Infinity in the middle.", steps: [
    ["na","1-3"],["av","1-4"],["na","4"],["av","5"],["na","5-6"],["av","6-13"],["na","7"],["av","14-17"],["na","8"],
    ["inf","1"],["av","18"],["na","9"],["inf","2"],["av","19"],["na","10"],["inf","3"],["av","20"],["inf","4"],["av","21"],["na","11"],
    ["inf","5"],["av","22-23"],["inf","6"],["na","12-15"],["av","24-28"],["na","16-17"],["av","29-34"],["na","18-23"]] },
  { title: "Time Runs Out", note: "The direct lead-in to Secret Wars.", steps: [
    ["av","35"],["na","24-25"],["av","36-37"],["na","26"],["av","38"],["na","27"],["av","39"],["na","28"],["av","40"],["na","29"],
    ["av","41"],["na","30"],["av","42"],["na","31"],["av","43"],["na","32"],["av","44"],["na","33"]] },
  { title: "Secret Wars", note: "The finale. Issue #0 is a recap, and Thors is a side story.", steps: [
    ["sw","0",true],["sw","1-4"],["thor","1-3",true],["sw","5-9"]] },
  { title: "Aftermath", note: "Where Doom goes next.", steps: [["iim","1-12"],["owud","1-9"]] },
];
