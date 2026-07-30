import type { BotParsed, OpcionBoton } from "./types";

export function parsearRespuesta(raw: string): BotParsed {
  const botones: OpcionBoton[] = [];
  let texto = raw;
  let accionCrearCita: BotParsed["accionCrearCita"];
  let accionRegistrarMascota: BotParsed["accionRegistrarMascota"];

  const noRespondida   = /\[NO_RESPONDIDA\]/i.test(texto);
  const mostrarMascotas = /\[MOSTRAR_MASCOTAS\]/i.test(texto);
  texto = texto.replace(/\[NO_RESPONDIDA\]/gi, "").replace(/\[MOSTRAR_MASCOTAS\]/gi, "").trim();

  texto = texto.replace(/\[CREAR_CITA:([^\]]+)\]/gi, (_, params: string) => {
    const parts = params.split("|");
    if (parts.length >= 5) {
      accionCrearCita = {
        userID: parts[0].trim(),
        servicioID: parseInt(parts[1]),
        fechaISO: parts[2].trim(),
        tipo: parseInt(parts[3]),
        mascotaID: parts[4]?.trim() ?? "",
      };
    }
    return "";
  });

  texto = texto.replace(/\[REGISTRAR_MASCOTA:([^\]]+)\]/gi, (_, params: string) => {
    const parts = params.split("|");
    if (parts.length >= 2) {
      accionRegistrarMascota = { nombre: parts[0].trim(), especieID: parseInt(parts[1]) };
    }
    return "";
  });

  texto = texto.replace(/\[BTN:([^|\]]+)\|([^\]]+)\]/g, (_: string, valor: string, textoBtn: string) => {
    const id = valor.trim();
    if (!botones.find((b) => b.id === id)) {
      let url: string | undefined;
      if (id.startsWith("wa_")) url = `https://wa.me/${id.substring(3)}`;
      else if (id.startsWith("tel_")) url = `tel:+506${id.substring(4)}`;
      botones.push({ id, texto: textoBtn.trim(), valor: id, url });
    }
    return "";
  });

  texto = texto.replace(/([^\n[]*)\[SLOT:([^\]]+)\]/g, (_: string, labelPrev: string, fecha: string) => {
    const slotId = `slot_${fecha.trim()}`;
    const label = labelPrev.trim().replace(/^\d+\.\s*/, "") || fecha.trim();
    if (!botones.find((b) => b.id === slotId))
      botones.push({ id: slotId, texto: label, valor: slotId });
    return "";
  });

  texto = texto.replace(/^[ \t]*[-•*][ \t]*$/gm, "");
  texto = texto.replace(/\n{3,}/g, "\n\n").trim();

  return { texto, botones, noRespondida, mostrarMascotas, accionCrearCita, accionRegistrarMascota };
}
