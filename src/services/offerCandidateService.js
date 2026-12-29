import api from "./api";

export const getScrapedOffers = () => api.get("/offers-candidate");
