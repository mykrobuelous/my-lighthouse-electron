/* ===================================================================== */
/*
💾 COLOR DATA - All color variants of with color label.
📚 CONTENT
    1. ColorWheelType - Type for color wheel variants.
    2. COLOR_WHEEL - Record of color wheel variants.
*/

// 🧾 COLOR WHEEL TYPE - The types with all tailwin variants for colors
export type ColorWheelType = {
     text: string; // text-(color)
     background: string; // bg-(color)
     border: string; // border-(color)
     divide: string; // divide-(color)
     ring: string; // ring-(color)
     accent: string; // accent-(color)
     caret: string; // caret-(color)
     shadow: string; // shadow-(color)
     outline: string; // outline-(color)
     decoration: string; // decoration-(color)
     placeholder: string; // placeholder-(color)
     from: string; // from-(color) (gradient start)
     via: string; // via-(color)   (gradient middle)
     to: string; // to-(color)    (gradient end)
     fill: string; // fill-(color)  (SVG fill)
     stroke: string; // stroke-(color) (SVG stroke)
     ringOffset: string; // ring-offset-(color)
};

// 💾 RED COLOR WHEEL - Color wheel variants of red
const redTWName: ColorWheelType = {
     text: 'text-gen-red',
     background: 'bg-gen-red',
     border: 'border-gen-red',
     divide: 'divide-gen-red',
     ring: 'ring-gen-red',
     accent: 'accent-gen-red',
     caret: 'caret-gen-red',
     shadow: 'shadow-gen-red',
     outline: 'outline-gen-red',
     decoration: 'decoration-gen-red',
     placeholder: 'placeholder-gen-red',
     from: 'from-gen-red',
     via: 'via-gen-red',
     to: 'to-gen-red',
     fill: 'fill-gen-red',
     stroke: 'stroke-gen-red',
     ringOffset: 'ring-offset-gen-red',
};

// 💾 BLUE COLOR WHEEL - Color wheel variants of blue
const blueTWName: ColorWheelType = {
     text: 'text-gen-blue',
     background: 'bg-gen-blue',
     border: 'border-gen-blue',
     divide: 'divide-gen-blue',
     ring: 'ring-gen-blue',
     accent: 'accent-gen-blue',
     caret: 'caret-gen-blue',
     shadow: 'shadow-gen-blue',
     outline: 'outline-gen-blue',
     decoration: 'decoration-gen-blue',
     placeholder: 'placeholder-gen-blue',
     from: 'from-gen-blue',
     via: 'via-gen-blue',
     to: 'to-gen-blue',
     fill: 'fill-gen-blue',
     stroke: 'stroke-gen-blue',
     ringOffset: 'ring-offset-gen-blue',
};

// 💾 GREEN COLOR WHEEL - Color wheel variants of green
const greenTWName: ColorWheelType = {
     text: 'text-gen-green',
     background: 'bg-gen-green',
     border: 'border-gen-green',
     divide: 'divide-gen-green',
     ring: 'ring-gen-green',
     accent: 'accent-gen-green',
     caret: 'caret-gen-green',
     shadow: 'shadow-gen-green',
     outline: 'outline-gen-green',
     decoration: 'decoration-gen-green',
     placeholder: 'placeholder-gen-green',
     from: 'from-gen-green',
     via: 'via-gen-green',
     to: 'to-gen-green',
     fill: 'fill-gen-green',
     stroke: 'stroke-gen-green',
     ringOffset: 'ring-offset-gen-green',
};

// 💾 YELLOW COLOR WHEEL - Color wheel variants of yellow
const yellowTWName: ColorWheelType = {
     text: 'text-gen-yellow',
     background: 'bg-gen-yellow',
     border: 'border-gen-yellow',
     divide: 'divide-gen-yellow',
     ring: 'ring-gen-yellow',
     accent: 'accent-gen-yellow',
     caret: 'caret-gen-yellow',
     shadow: 'shadow-gen-yellow',
     outline: 'outline-gen-yellow',
     decoration: 'decoration-gen-yellow',
     placeholder: 'placeholder-gen-yellow',
     from: 'from-gen-yellow',
     via: 'via-gen-yellow',
     to: 'to-gen-yellow',
     fill: 'fill-gen-yellow',
     stroke: 'stroke-gen-yellow',
     ringOffset: 'ring-offset-gen-yellow',
};

// 💾 PINK COLOR WHEEL - Color wheel variants of pink
const pinkTWName: ColorWheelType = {
     text: 'text-gen-pink',
     background: 'bg-gen-pink',
     border: 'border-gen-pink',
     divide: 'divide-gen-pink',
     ring: 'ring-gen-pink',
     accent: 'accent-gen-pink',
     caret: 'caret-gen-pink',
     shadow: 'shadow-gen-pink',
     outline: 'outline-gen-pink',
     decoration: 'decoration-gen-pink',
     placeholder: 'placeholder-gen-pink',
     from: 'from-gen-pink',
     via: 'via-gen-pink',
     to: 'to-gen-pink',
     fill: 'fill-gen-pink',
     stroke: 'stroke-gen-pink',
     ringOffset: 'ring-offset-gen-pink',
};

// 💾 ORANGE COLOR WHEEL - Color wheel variants of orange
const orangeTWName: ColorWheelType = {
     text: 'text-gen-orange',
     background: 'bg-gen-orange',
     border: 'border-gen-orange',
     divide: 'divide-gen-orange',
     ring: 'ring-gen-orange',
     accent: 'accent-gen-orange',
     caret: 'caret-gen-orange',
     shadow: 'shadow-gen-orange',
     outline: 'outline-gen-orange',
     decoration: 'decoration-gen-orange',
     placeholder: 'placeholder-gen-orange',
     from: 'from-gen-orange',
     via: 'via-gen-orange',
     to: 'to-gen-orange',
     fill: 'fill-gen-orange',
     stroke: 'stroke-gen-orange',
     ringOffset: 'ring-offset-gen-orange',
};

// 💾 PURPLE COLOR WHEEL - Color wheel variants of purple
const purpleTWName: ColorWheelType = {
     text: 'text-gen-purple',
     background: 'bg-gen-purple',
     border: 'border-gen-purple',
     divide: 'divide-gen-purple',
     ring: 'ring-gen-purple',
     accent: 'accent-gen-purple',
     caret: 'caret-gen-purple',
     shadow: 'shadow-gen-purple',
     outline: 'outline-gen-purple',
     decoration: 'decoration-gen-purple',
     placeholder: 'placeholder-gen-purple',
     from: 'from-gen-purple',
     via: 'via-gen-purple',
     to: 'to-gen-purple',
     fill: 'fill-gen-purple',
     stroke: 'stroke-gen-purple',
     ringOffset: 'ring-offset-gen-purple',
};

const darkredTWName: ColorWheelType = {
     text: 'text-dark-red',
     background: 'bg-dark-red',
     border: 'border-dark-red',
     divide: 'divide-dark-red',
     ring: 'ring-dark-red',
     accent: 'accent-dark-red',
     caret: 'caret-dark-red',
     shadow: 'shadow-dark-red',
     outline: 'outline-dark-red',
     decoration: 'decoration-dark-red',
     placeholder: 'placeholder-dark-red',
     from: 'from-dark-red',
     via: 'via-dark-red',
     to: 'to-dark-red',
     fill: 'fill-dark-red',
     stroke: 'stroke-dark-red',
     ringOffset: 'ring-offset-dark-red',
};

const darkyellowTWName: ColorWheelType = {
     text: 'text-dark-yellow',
     background: 'bg-dark-yellow',
     border: 'border-dark-yellow',
     divide: 'divide-dark-yellow',
     ring: 'ring-dark-yellow',
     accent: 'accent-dark-yellow',
     caret: 'caret-dark-yellow',
     shadow: 'shadow-dark-yellow',
     outline: 'outline-dark-yellow',
     decoration: 'decoration-dark-yellow',
     placeholder: 'placeholder-dark-yellow',
     from: 'from-dark-yellow',
     via: 'via-dark-yellow',
     to: 'to-dark-yellow',
     fill: 'fill-dark-yellow',
     stroke: 'stroke-dark-yellow',
     ringOffset: 'ring-offset-dark-yellow',
};

const darkpurpleTWName: ColorWheelType = {
     text: 'text-dark-purple',
     background: 'bg-dark-purple',
     border: 'border-dark-purple',
     divide: 'divide-dark-purple',
     ring: 'ring-dark-purple',
     accent: 'accent-dark-purple',
     caret: 'caret-dark-purple',
     shadow: 'shadow-dark-purple',
     outline: 'outline-dark-purple',
     decoration: 'decoration-dark-purple',
     placeholder: 'placeholder-dark-purple',
     from: 'from-dark-purple',
     via: 'via-dark-purple',
     to: 'to-dark-purple',
     fill: 'fill-dark-purple',
     stroke: 'stroke-dark-purple',
     ringOffset: 'ring-offset-dark-purple',
};

const darkgreenTWName: ColorWheelType = {
     text: 'text-dark-green',
     background: 'bg-dark-green',
     border: 'border-dark-green',
     divide: 'divide-dark-green',
     ring: 'ring-dark-green',
     accent: 'accent-dark-green',
     caret: 'caret-dark-green',
     shadow: 'shadow-dark-green',
     outline: 'outline-dark-green',
     decoration: 'decoration-dark-green',
     placeholder: 'placeholder-dark-green',
     from: 'from-dark-green',
     via: 'via-dark-green',
     to: 'to-dark-green',
     fill: 'fill-dark-green',
     stroke: 'stroke-dark-green',
     ringOffset: 'ring-offset-dark-green',
};

// 💾 COLOR WHEEL - Complete color wheel for usage
export const COLOR_WHEEL = {
     red: redTWName,
     yellow: yellowTWName,
     purple: purpleTWName,
     green: greenTWName,
     darkred: darkredTWName,
     darkpurple: darkpurpleTWName,
     darkyellow: darkyellowTWName,
     darkgreenTWName: darkgreenTWName,
     blue: blueTWName,
     pink: pinkTWName,
     orange: orangeTWName,
} as const;

export type ColorWheelKey = keyof typeof COLOR_WHEEL;
