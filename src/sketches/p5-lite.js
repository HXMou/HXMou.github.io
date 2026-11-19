// A trimmed p5.js build: only the modules the orbit sketch uses.
// The full 'p5' entry also bundles WebGL, DOM, IO, image and data modules,
// roughly doubling the download.
import p5 from 'p5/core';
import shape from 'p5/shape';
import color from 'p5/color';
import math from 'p5/math';
import type from 'p5/type';
import events from 'p5/events';
import utilities from 'p5/utilities';

[shape, color, math, type, events, utilities].forEach((addModule) => addModule(p5));

export default p5;
