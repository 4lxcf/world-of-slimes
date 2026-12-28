const UNASSIGNED_SLIME_IMAGE_COUNT = 122;

export const unassignedSlimeImages: readonly string[] = Array.from(
  { length: UNASSIGNED_SLIME_IMAGE_COUNT },
  (_, index) =>
    `/images/slimes/unassigned/asset-${String(index + 1).padStart(3, "0")}.png`,
);
