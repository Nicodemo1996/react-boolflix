import React from "react";

export default function MediaCard({ item }) {
  const isMovie = !!item.title;
  const title = isMovie ? item.title : item.name;
  const originalTitle = isMovie ? item.original_title : item.original_name;
  const language = item.original_language.toUpperCase();
  const vote = item.vote_average;
  const poster = item.poster_path
    ? `https://image.tmdb.org/t/p/w342${item.poster_path}`
    : null;

  // 🔹 Voto convertito da 1–10 → 1–5
  const stars = Math.ceil(vote / 2);

  // 🔹 Bandiere base
  const flags = {
    it: "🇮🇹",
    en: "🇬🇧",
    fr: "🇫🇷",
    de: "🇩🇪",
    es: "🇪🇸",
    ja: "🇯🇵",
    ko: "🇰🇷",
    zh: "🇨🇳",
  };
  const flag = flags[item.original_language] || "🏳️";

  return (
    <div
      className="card"
      style={{
        backgroundImage: poster ? `url(${poster})` : "none",
      }}
    >
      <div className="overlay">
        <h3>{title}</h3>
        <p className="original">{originalTitle}</p>
        <p>{flag} Lingua: {language}</p>
        <p>⭐ {stars}/5</p>
        <p className="overview">
          {item.overview
            ? item.overview.length > 200
              ? item.overview.slice(0, 200) + "..."
              : item.overview
            : "Nessuna descrizione disponibile."}
        </p>
      </div>
    </div>
  );
}
