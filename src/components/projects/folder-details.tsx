import type { FolderArtwork } from "@/data/projects";
import { odiaIconPaths } from "@/data/odia-icons";

/** The labels and stickers drawn on the front of each folder. */
function Circles({ items }: { items: [string, string, string][] }) {
  return items.map(([letter, fill, color], i) => (
    <g key={letter}>
      <circle cx={38 + i * 19} cy="138" r="12" fill={fill} stroke="#fff" strokeOpacity=".75" strokeWidth="1.5" />
      <text x={38 + i * 19} y="141.5" textAnchor="middle" fontSize="10" fontWeight="600" fill={color}>{letter}</text>
    </g>
  ));
}

export function FolderDetails({ type }: { type: FolderArtwork["front_details"] }) {
  switch (type) {
    case "stickers":
      return (
        <>
          <Circles items={[["ଅ", "#d9c6b0", "#5b4030"], ["କ", "#e9defc", "#5b3aa6"], ["ଓ", "#d8f3e4", "#1f6b45"]]} />
          <g transform="translate(150 80) rotate(8 24 29)">
            <rect width="48" height="58" rx="4" fill="#fff" stroke="#e6e0d0" strokeDasharray="3 2" />
            <rect x="5" y="5" width="38" height="48" rx="3" fill="#2f5fb8" />
            <svg x="10" y="15" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={odiaIconPaths[0]} />
            </svg>
            <path d="M17-8V14a5 5 0 0 0 10 0V-4a3.4 3.4 0 0 0-6.8 0V11" fill="none" stroke="#8b93a1" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </>
      );
    case "letter":
      return (
        <>
          <text x="110" y="135" textAnchor="middle" fontSize="66" fontWeight="700" fill="#fff" fillOpacity=".65">a</text>
          <rect x="160" y="66" width="38" height="22" rx="11" fill="#fff" fillOpacity=".28" stroke="#fff" strokeOpacity=".6" />
          <text x="179" y="80.6" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#fff">UI</text>
        </>
      );
    case "status":
      return (
        <>
          <circle cx="37" cy="82" r="13" fill="#fff" stroke="#d9dade" strokeWidth="1.5" />
          <text x="37" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#8a8d96">3</text>
          <rect x="130" y="71" width="68" height="22" rx="11" fill="#fff" stroke="#d9dade" strokeWidth="1.5" />
          <text x="157" y="85.6" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#7c808a">Live</text>
          <circle cx="182" cy="82" r="3.5" fill="#22c55e" />
        </>
      );
    case "rank":
      return (
        <>
          <Circles items={[["K", "#5b4a86", "#e4d9ff"], ["C", "#3f6b60", "#bff3da"], ["P", "#80506a", "#ffd9ea"]]} />
          <rect x="118" y="127" width="80" height="22" rx="11" fill="#fff" fillOpacity=".2" stroke="#fff" strokeOpacity=".6" />
          <text x="158" y="141.6" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#fff">Your rank</text>
        </>
      );
  }
}
