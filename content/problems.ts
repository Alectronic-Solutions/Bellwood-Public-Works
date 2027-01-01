import type { Pool } from "@/components/living/living";
import type { Problem } from "./types";

// Six things people report on a street, in the order the buttons appear under the picture
// on phones. x and y say where the thing sits in the wide picture and the phone picture, in
// percent. camera says how the wide picture moves to land on the close one. All of them
// come from the script that cuts the photo (see README, "The street").
export const problems: Problem[] = [
  {
    id: "pothole",
    label: "Pothole",
    heading: "A pothole in the road",
    who: "Streets Division",
    body: "Tell us the street, the nearest address and which lane it is in. If you can do it safely, note how wide it is.",
    formId: "service-request-form",
    serviceSlug: "streets-sidewalks",
    wide: { x: 40.4, y: 86 },
    phone: { x: 51.1, y: 88 },
    camera: { zoom: 2.782, x: -22.46, y: -64.06 },
    es: {
      label: "Bache",
      heading: "Un bache en la calle",
      who: "División de Calles",
      body: "Indique la calle, la dirección más cercana y el carril. Si puede hacerlo sin peligro, anote el ancho.",
    },
  },
  {
    id: "street-light",
    label: "Street light out",
    heading: "A street light that is out",
    who: "Streets Division",
    body: "Look for the number on the pole and include it. Without a number, the nearest address and side of the street are enough.",
    formId: "streetlight-outage-report",
    serviceSlug: "traffic-signals-signs",
    labelBelow: true,
    wide: { x: 59.7, y: 5.5 },
    phone: { x: 78.5, y: 7 },
    camera: { zoom: 3.895, x: -44.93, y: 0 },
    es: {
      label: "Luz apagada",
      heading: "Una luz de calle apagada",
      who: "División de Calles",
      body: "Busque el número en el poste e inclúyalo. Si no hay número, basta la dirección más cercana y el lado de la calle.",
    },
  },
  {
    id: "missed-pickup",
    label: "Missed pickup",
    heading: "Trash or recycling not collected",
    who: "Sanitation Division",
    body: "Leave the cart at the curb. Give us the address, your collection day and whether it was trash or recycling.",
    formId: "service-request-form",
    serviceSlug: "waste-recycling",
    wide: { x: 59.4, y: 44.5 },
    phone: { x: 78, y: 47 },
    camera: { zoom: 3.315, x: -44.61, y: -32.81 },
    es: {
      label: "Basura no recogida",
      heading: "Basura o reciclaje sin recoger",
      who: "División de Saneamiento",
      body: "Deje el contenedor en la acera. Indique la dirección, su día de recolección y si era basura o reciclaje.",
    },
  },
  {
    id: "water-leak",
    label: "Water in the street",
    heading: "Water coming up in the street",
    who: "Water and Sewer Division",
    body: "Call instead of using a form. This can be a broken main, and the after hours line is answered nights and weekends.",
    urgentPhone: "(555) 555-0191",
    serviceSlug: "water-sewer",
    labelBelow: true,
    wide: { x: 66.1, y: 65.5 },
    phone: { x: 87.6, y: 65 },
    camera: { zoom: 2.782, x: -48.14, y: -47.29 },
    es: {
      label: "Agua en la calle",
      heading: "Agua que sale en la calle",
      who: "División de Agua y Alcantarillado",
      body: "Llame en lugar de usar un formulario. Puede ser una tubería principal rota. La línea fuera de horario atiende noches y fines de semana.",
    },
  },
  {
    id: "fallen-limb",
    label: "Fallen limb",
    heading: "A tree limb across the sidewalk",
    who: "Parks and Recreation",
    body: "Stay clear if it is touching a wire and call 911. Otherwise tell us where it fell and what it is blocking.",
    formId: "tree-hazard-report",
    serviceSlug: "hazardous-tree-removal",
    wide: { x: 17.3, y: 43 },
    phone: { x: 18.2, y: 45 },
    camera: { zoom: 1.9, x: 8.99, y: -18.42 },
    es: {
      label: "Rama caída",
      heading: "Una rama atravesada en la acera",
      who: "Parques y Recreación",
      body: "Si toca un cable, aléjese y llame al 911. Si no, díganos dónde cayó y qué está bloqueando.",
    },
  },
  {
    id: "broken-sidewalk",
    label: "Broken sidewalk",
    heading: "A cracked or raised sidewalk",
    who: "Streets Division",
    body: "Give us the nearest address and say what makes it hard to pass: a crack, a raised edge or a missing piece. Tell us if a wheelchair cannot get by.",
    formId: "service-request-form",
    serviceSlug: "streets-sidewalks",
    labelBelow: true,
    wide: { x: 14.8, y: 62.5 },
    phone: { x: 14.6, y: 63 },
    camera: { zoom: 2.996, x: 1.93, y: -45.42 },
    es: {
      label: "Acera rota",
      heading: "Una acera agrietada o levantada",
      who: "División de Calles",
      body: "Indique la dirección más cercana y qué impide el paso: una grieta, un borde levantado o un pedazo que falta. Avísenos si una silla de ruedas no puede pasar.",
    },
  },
];

/** Where water stands in each picture, for the drops (see components/living/living.ts). */
export const widePools: readonly Pool[] = [
  [0.405, 0.889, 0.062, 0.052],
  [0.9, 0.965, 0.14, 0.1],
  [0.728, 0.671, 0.06, 0.026],
  [0.262, 0.682, 0.09, 0.024],
];
export const phonePools: readonly Pool[] = [
  [0.516, 0.9, 0.078, 0.052],
  [0.29, 0.672, 0.14, 0.03],
  [0.925, 0.662, 0.05, 0.018],
];
