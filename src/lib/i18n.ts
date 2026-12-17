export interface Dict {
  single: {
    title: string;
    label: string;
    out: string;
    listen: string;
  };
  sections: {
    single: string;
    shows: string;
    videos: string;
    about: string;
    mail: string;
    photos: string;
    listen: string;
  };
  about: {
    short: string;
    long: string;
  };
  shows: {
    upcoming: string;
    archive: string;
    empty: string;
  };
  labels: {
    cat: string;
    year: string;
    format: string;
    artists: string;
    duration: string;
  };
  loading: string;
  scroll: string;
  follow: string;
  footer: string;
  close: string;
}

export const dict: Dict = {
  single: {
    title: "permadeath",
    label: "ep · 2026",
    out: "demos · soundcloud",
    listen: "listen on soundcloud",
  },
  sections: {
    single: "ep",
    shows: "shows",
    videos: "videos",
    about: "about",
    mail: "e-mail",
    photos: "photos",
    listen: "listen",
  },
  about: {
    short: "post-punk, dance-punk, noise.",
    long:
      "real no ficcíon fuses post-punk urgency with lo-fi intimacy. permadeath is the next step — a single that doesn't repeat, no respawn.",
  },
  shows: {
    upcoming: "upcoming",
    archive: "archive",
    empty: "no shows scheduled",
  },
  labels: {
    cat: "cat",
    year: "year",
    format: "format",
    artists: "artists",
    duration: "runtime",
  },
  loading: "rendering",
  scroll: "↓ scroll",
  follow: "follow",
  footer: "real no ficcíon · 2025—",
  close: "close",
};
