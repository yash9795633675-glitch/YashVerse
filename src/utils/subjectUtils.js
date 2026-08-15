import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export const normalizeText = (value = "") =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const normalizeYearValue = (value = "") =>
  value.toString().trim().replace(/\s+/g, " ");

export const normalizeUnitValue = (value = "") => {
  const normalized = normalizeText(value);
  if (!normalized) return "";
  return normalized.replace(/^unit\s*/, "unit ");
};

export const ensureSubjectExists = async ({
  subjectName,
  year,
  branch = "General",
  semester = "N/A",
  addedBy = "System",
  role = "system",
}) => {
  if (!subjectName || !year) return null;

  const normalizedSubject = normalizeText(subjectName);
  const normalizedYear = normalizeYearValue(year);

  const snapshot = await getDocs(collection(db, "subjects"));
  const existingSubject = snapshot.docs.find((docItem) => {
    const data = docItem.data();
    return (
      normalizeText(data.subjectName) === normalizedSubject &&
      normalizeYearValue(data.year) === normalizedYear
    );
  });

  if (existingSubject) {
    return { id: existingSubject.id, ...existingSubject.data() };
  }

  const slug = `${normalizedYear}-${normalizedSubject}`
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const subjectData = {
    subjectName: subjectName.trim(),
    year: normalizedYear,
    branch: branch || "General",
    semester: semester || "N/A",
    addedBy: addedBy || "System",
    role: role || "system",
    createdAt: new Date(),
  };

  await setDoc(doc(db, "subjects", slug), subjectData);

  return { id: slug, ...subjectData };
};
