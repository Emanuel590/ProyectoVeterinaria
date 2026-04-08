import axios from "axios";
import type { BotAnalyticsResumen } from "../types/botAnalyticsInfo";

export const ObtenerBotAnalytics = async (): Promise<BotAnalyticsResumen[]> => {
  const url = `${import.meta.env.VITE_API_URL}/BotAnalytics`;
  const { data } = await axios.get<BotAnalyticsResumen[]>(url);
  return data;
};

export const ObtenerBotPreguntasFallidas = async (): Promise<
  BotAnalyticsResumen[]
> => {
  const url = `${import.meta.env.VITE_API_URL}/BotAnalytics/fallidas`;
  const { data } = await axios.get<BotAnalyticsResumen[]>(url);
  return data;
};
