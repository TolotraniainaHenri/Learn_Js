
// Imprtation du fichier mathUtil

import { getCircumference } from "./mathUtil";
import {PI, getCircumference, getArea,getVolume} from `./mathUtil`;

console.log(PI);

const circumference = getCircumference(10);
const area = getArea(10);
const volume = getVolume(10);


console.log(`${circumference.toFixed(2)}cm`);
console.log(`${area.toFixed(2)}cm²`);
console.log(`${volume.toFixed(2)}cm³`);