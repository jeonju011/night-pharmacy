import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = "c:\\Users\\d\\Downloads\\심야약국 (2).csv";
const outPath = path.resolve(__dirname, "../src/data/pharmacies.json");

const DAY_KEYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
  "holiday",
];

const DAY_LABELS = [
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
  "일요일",
  "공휴일",
];

function parseCsvLine(line) {
  const fields = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}

const rawBuffer = fs.readFileSync(csvPath);
const raw = new TextDecoder("euc-kr").decode(rawBuffer);
const lines = raw.split(/\r?\n/).filter(Boolean);

const dataLineStart = lines.findIndex((line) => line.startsWith("약국명,"));
if (dataLineStart === -1) {
  throw new Error("CSV header not found");
}

const extractedAt =
  lines[0]?.replace("데이터 추출일 : ", "").trim() ?? "";

const pharmacies = [];

for (let i = dataLineStart + 1; i < lines.length; i++) {
  const fields = parseCsvLine(lines[i]);
  if (fields.length < 12) continue;

  const hours = {};
  DAY_KEYS.forEach((key, idx) => {
    const value = fields[4 + idx]?.trim();
    if (value) hours[key] = value;
  });

  pharmacies.push({
    id: String(pharmacies.length + 1),
    name: fields[0],
    phone: fields[1],
    roadAddress: fields[2],
    jibunAddress: fields[3],
    hours,
  });
}

const output = { extractedAt, count: pharmacies.length, pharmacies };
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(output, null, 0), "utf-8");
console.log(`Converted ${pharmacies.length} pharmacies -> ${outPath}`);
