"use client";

import { useEffect, useState } from "react";

type MascotOutfit = {
  label: string;
  coat: string;
  trim: string;
  accessory: "cap" | "christmas" | "headset" | "helmet" | "party" | "scarf" | "none";
};

const EVERYDAY: MascotOutfit = {
  label: "Utegi's smiling assistant",
  coat: "#10274b",
  trim: "#f47b20",
  accessory: "headset",
};

function easterSundayUtc(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(year, month - 1, day);
}

function getOutfit(year: number, month: number, day: number): MascotOutfit {
  if (month === 12 && day >= 20 && day <= 26) {
    return {
      label: "Christmas outfit",
      coat: "#c62937",
      trim: "#ffffff",
      accessory: "christmas",
    };
  }

  if (month === 10) {
    const firstDay = new Date(Date.UTC(year, 9, 1)).getUTCDay();
    const firstMonday = 1 + ((8 - firstDay) % 7);
    if (day >= firstMonday && day <= firstMonday + 6) {
      return {
        label: "Customer Service Week outfit",
        coat: "#f47b20",
        trim: "#ffe0b5",
        accessory: "headset",
      };
    }
  }

  const dateUtc = Date.UTC(year, month - 1, day);
  const easterSunday = easterSundayUtc(year);
  const easterDayOffset = Math.round(
    (dateUtc - easterSunday) / (24 * 60 * 60 * 1000)
  );
  if (easterDayOffset >= -2 && easterDayOffset <= 1) {
    return {
      label: "Easter holiday outfit",
      coat: "#694d91",
      trim: "#f4d18a",
      accessory: "scarf",
    };
  }

  const fixedEvents: Record<string, MascotOutfit> = {
    "1-1": {
      label: "New Year outfit",
      coat: "#6744a0",
      trim: "#ffd166",
      accessory: "party",
    },
    "1-12": {
      label: "Zanzibar Revolution Day outfit",
      coat: "#176b87",
      trim: "#d9f3ff",
      accessory: "cap",
    },
    "4-7": {
      label: "Karume Day outfit",
      coat: "#27845a",
      trim: "#f3d37a",
      accessory: "cap",
    },
    "4-26": {
      label: "Union Day outfit",
      coat: "#258456",
      trim: "#f3d37a",
      accessory: "cap",
    },
    "5-1": {
      label: "Labour Day outfit",
      coat: "#315b8e",
      trim: "#f7c548",
      accessory: "helmet",
    },
    "7-7": {
      label: "Saba Saba outfit",
      coat: "#b94c36",
      trim: "#f7c548",
      accessory: "cap",
    },
    "8-8": {
      label: "Nane Nane outfit",
      coat: "#348355",
      trim: "#f1d26d",
      accessory: "cap",
    },
    "10-14": {
      label: "Nyerere Day outfit",
      coat: "#76543a",
      trim: "#ead4b5",
      accessory: "cap",
    },
    "12-9": {
      label: "Tanzania Independence Day outfit",
      coat: "#1d7555",
      trim: "#f4d14f",
      accessory: "cap",
    },
  };
  const fixedEvent = fixedEvents[`${month}-${day}`];
  if (fixedEvent) return fixedEvent;

  try {
    const islamicParts = new Intl.DateTimeFormat(
      "en-TZ-u-ca-islamic-umalqura",
      {
        day: "numeric",
        month: "numeric",
        timeZone: "Africa/Dar_es_Salaam",
      }
    ).formatToParts(
      new Date(Date.UTC(year, month - 1, day, 12))
    );
    const islamicMonth = Number(
      islamicParts.find((part) => part.type === "month")?.value
    );
    const islamicDay = Number(
      islamicParts.find((part) => part.type === "day")?.value
    );

    if (islamicMonth === 9) {
      return {
        label: "Ramadan outfit",
        coat: "#28765c",
        trim: "#e5d38d",
        accessory: "scarf",
      };
    }

    if (
      (islamicMonth === 10 && islamicDay >= 1 && islamicDay <= 3) ||
      (islamicMonth === 12 && islamicDay >= 10 && islamicDay <= 12)
    ) {
      return {
        label: "Eid celebration outfit",
        coat: "#217a63",
        trim: "#e5d38d",
        accessory: "cap",
      };
    }
  } catch {
    return EVERYDAY;
  }

  return EVERYDAY;
}

export function SeasonalMascot({ className = "" }: { className?: string }) {
  const [outfit, setOutfit] = useState(EVERYDAY);

  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-TZ", {
      day: "numeric",
      month: "numeric",
      timeZone: "Africa/Dar_es_Salaam",
      year: "numeric",
    }).formatToParts(new Date());
    const datePart = (type: "day" | "month" | "year") =>
      Number(parts.find((part) => part.type === type)?.value);

    setOutfit(getOutfit(datePart("year"), datePart("month"), datePart("day")));
  }, []);

  return (
    <svg
      viewBox="0 0 80 80"
      role="img"
      aria-label={outfit.label}
      className={className}
    >
      <title>{outfit.label}</title>
      <ellipse cx="40" cy="75" rx="26" ry="3" fill="#061024" opacity=".14" />
      <path
        d="M12 75c1-15 10-24 28-24s27 9 28 24H12Z"
        fill={outfit.coat}
      />
      <path d="M34 51h12v10H34z" fill="#e7ad83" />
      <path
        d="M25 29c0-15 7-23 15-23s15 8 15 23v10c0 11-7 18-15 18s-15-7-15-18V29Z"
        fill="#f3c7a2"
      />
      <path
        d="M25 30c0-15 7-24 16-24 8 0 14 7 15 20-5-2-9-6-11-10-4 6-10 10-20 11v3Z"
        fill="#34251f"
      />
      <path d="M32 36h.5M47.5 36h.5" stroke="#34251f" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M34 44c3 4 9 4 12 0"
        fill="none"
        stroke="#a9443b"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M38 61h4l4 14H34l4-14Z" fill={outfit.trim} />
      <path d="M23 63c5-5 10-7 17-7s12 2 17 7" fill="none" stroke={outfit.trim} strokeWidth="3" />
      {outfit.accessory === "headset" && (
        <>
          <path d="M23 35a17 17 0 0 1 34 0" fill="none" stroke="#f47b20" strokeWidth="3" />
          <rect x="21" y="34" width="6" height="12" rx="3" fill="#f47b20" />
          <rect x="53" y="34" width="6" height="12" rx="3" fill="#f47b20" />
          <path d="M55 46c0 4-4 5-9 5" fill="none" stroke="#f47b20" strokeWidth="2" />
          <circle cx="45" cy="51" r="2" fill="#f47b20" />
        </>
      )}
      {outfit.accessory === "christmas" && (
        <>
          <path d="M26 19 47 5l-3 15H26Z" fill="#c62937" />
          <rect x="25" y="19" width="23" height="5" rx="2" fill="#fff" />
          <circle cx="47" cy="5" r="3" fill="#fff" />
        </>
      )}
      {outfit.accessory === "cap" && (
        <>
          <path d="M25 23c2-9 7-13 15-13s13 4 15 13H25Z" fill={outfit.trim} />
          <rect x="22" y="23" width="37" height="4" rx="2" fill={outfit.trim} />
        </>
      )}
      {outfit.accessory === "helmet" && (
        <>
          <path d="M25 24c1-10 6-15 15-15s14 5 15 15H25Z" fill={outfit.trim} />
          <rect x="21" y="23" width="38" height="5" rx="2" fill={outfit.trim} />
        </>
      )}
      {outfit.accessory === "party" && (
        <>
          <path d="m31 16 9-16 9 16H31Z" fill={outfit.trim} />
          <circle cx="40" cy="2" r="2" fill="#f47b20" />
          <path d="M32 11h16" stroke="#f47b20" strokeWidth="2" />
        </>
      )}
      {outfit.accessory === "scarf" && (
        <path d="M25 24c2-9 7-13 15-13s13 4 15 13H25Z" fill={outfit.trim} />
      )}
    </svg>
  );
}
