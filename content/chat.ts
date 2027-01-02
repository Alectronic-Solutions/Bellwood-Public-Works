import type { ChatWords } from "@/components/chat/DemoChat";
import type { Language } from "../lib/i18n";

interface ChatCopy {
  note: string;
  greeting: string;
  starters: string[];
  words: ChatWords;
  /** Pages the assistant may link to, and what each link says. */
  pages: Record<string, string>;
}

export const chatCopy: Record<Language, ChatCopy> = {
  en: {
    note: "An AI assistant for a fictional city. It can be wrong and it cannot file a report. In an emergency, call 911.",
    greeting: "Hello. I can tell you which division handles a problem, which form to use, and when offices are open. What do you need?",
    starters: ["There is a pothole on my street", "How do I start water service?", "Do I need a permit for a fence?"],
    words: {
      region: "Chat",
      launcher: "Ask a question",
      title: "Ask Public Works",
      close: "Close chat",
      log: "Conversation",
      you: "You: ",
      assistant: "Assistant: ",
      waiting: "Answering...",
      label: "Your question",
      placeholder: "Type your question",
      send: "Send",
      failed: "I could not answer just now. Please try again in a moment.",
      offline: "The chat could not connect. Check your connection and try again.",
    },
    pages: {
      "/services": "All services",
      "/services/water-sewer": "Water and sewer",
      "/services/streets-sidewalks": "Streets and sidewalks",
      "/services/traffic-signals-signs": "Traffic signals and signs",
      "/services/waste-recycling": "Trash and recycling",
      "/services/hazardous-tree-removal": "Hazardous trees",
      "/services/building-permits": "Building permits",
      "/services/snow-removal": "Snow removal",
      "/services/stormwater": "Stormwater",
      "/services/utility-billing-assistance": "Utility billing",
      "/services/illegal-dumping": "Illegal dumping",
      "/services/parks-recreation": "Parks and recreation",
      "/forms": "Forms",
      "/notices": "Notices",
      "/meetings": "Meetings",
      "/departments": "Departments",
      "/public-records": "Public records",
      "/contact": "Contact",
    },
  },
  es: {
    note: "Un asistente de IA para una ciudad ficticia. Puede equivocarse y no puede presentar un reporte. En una emergencia, llame al 911.",
    greeting: "Hola. Puedo decirle qué división atiende un problema, qué formulario usar y cuándo abren las oficinas. ¿Qué necesita?",
    starters: ["Hay un bache en mi calle", "¿Cómo inicio el servicio de agua?", "¿Necesito un permiso para una cerca?"],
    words: {
      region: "Chat",
      launcher: "Haga una pregunta",
      title: "Pregunte a Obras Públicas",
      close: "Cerrar el chat",
      log: "Conversación",
      you: "Usted: ",
      assistant: "Asistente: ",
      waiting: "Respondiendo...",
      label: "Su pregunta",
      placeholder: "Escriba su pregunta",
      send: "Enviar",
      failed: "No pude responder en este momento. Inténtelo de nuevo en un momento.",
      offline: "El chat no pudo conectarse. Revise su conexión e inténtelo de nuevo.",
    },
    pages: {
      "/services": "Todos los servicios",
      "/services/water-sewer": "Agua y alcantarillado",
      "/services/streets-sidewalks": "Calles y aceras",
      "/services/traffic-signals-signs": "Semáforos y señales",
      "/services/waste-recycling": "Basura y reciclaje",
      "/services/hazardous-tree-removal": "Árboles peligrosos",
      "/services/building-permits": "Permisos de construcción",
      "/services/snow-removal": "Remoción de nieve",
      "/services/stormwater": "Aguas pluviales",
      "/services/utility-billing-assistance": "Facturación de servicios",
      "/services/illegal-dumping": "Vertido ilegal",
      "/services/parks-recreation": "Parques y recreación",
      "/forms": "Formularios",
      "/notices": "Avisos",
      "/meetings": "Reuniones",
      "/departments": "Departamentos",
      "/public-records": "Registros públicos",
      "/contact": "Contacto",
    },
  },
};
