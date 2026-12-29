const UNASSIGNED_SKILL_IMAGE_COUNT = 214;

export const unassignedSkillImages: readonly string[] = Array.from(
  { length: UNASSIGNED_SKILL_IMAGE_COUNT },
  (_, index) =>
    `/images/skills/unassigned/asset-${String(index + 1).padStart(3, "0")}.png`,
);
