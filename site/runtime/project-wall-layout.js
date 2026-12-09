export const speed = 18;
export const variance = 0.45;
export const tilt = 19;
export const turn = -8;
export const depth = 120;
export const parallax = 1;
export const tileScale = 1.3;
export const clusterImageSize = { width: 1200, height: 450 };
export const referenceLaneCount = 4;
export const longWallLaneThreshold = 10;
export const planeScale = 1.18;
export const perspective = 850;

export const withLaneVelocities = lanes => lanes.map((lane, index) => {
  const varianceSample = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return {
    ...lane,
    velocity: speed * (1 + variance * varianceSample) * (index % 2 === 0 ? 1 : -1),
  };
});

export const wrap = (value, period) => ((value % period) + period) % period;
export const getWallLayout = (width, lanes, tileAspect, uniqueCards) => {
  const baseTileWidth = Math.max(166, Math.min(width * 0.215, 440));
  const preferredTileWidth = baseTileWidth * tileScale;
  const gap = width < 600 ? 12 : 18;
  const modulesPerRow = Math.max(1, Math.round(width / (2 * (preferredTileWidth + gap))));
  let rows = lanes;
  let tileWidth = preferredTileWidth;
  if (uniqueCards) {
    tileWidth = Math.min(preferredTileWidth, width * 0.96 / (2 * modulesPerRow) - gap);
    rows = withLaneVelocities(Array.from({ length: Math.ceil(lanes.length / modulesPerRow) }, (_, index) => {
      const start = index * modulesPerRow;
      const modules = lanes.slice(start, start + modulesPerRow);
      return {
        id: modules[0].id,
        title: modules.map(module => module.title).join("、"),
        cards: modules.flatMap(module => module.cards.map(card => ({ ...card, id: `${module.id}-${card.id}` }))),
      };
    }));
  }

  rows = rows.map(row => ({
    ...row,
    tileHeight: tileWidth * (row.imageSize ? row.imageSize.height / row.imageSize.width : tileAspect),
  }));
  const laneCount = rows.length;
  const extraHeight = Math.max(0, tileWidth - baseTileWidth) * tileAspect * referenceLaneCount * planeScale;
  const rowsHeight = rows => rows.reduce((height, row) => height + row.tileHeight + gap, 0) * planeScale;
  const addedLanesHeight = rowsHeight(rows.slice(referenceLaneCount));
  // Tall walls need a longer perspective distance to keep the lower lanes in view.
  const planeHeight = rowsHeight(rows);
  const wallPerspective = laneCount > longWallLaneThreshold || tileAspect > clusterImageSize.height / clusterImageSize.width
    ? Math.max(perspective, planeHeight * 0.85, uniqueCards ? width : 0)
    : perspective;
  const projectionRise = addedLanesHeight ** 2 / (wallPerspective * 5);
  const extensionHeight = addedLanesHeight + projectionRise * 0.7;
  const overscan = Math.max(90, width * 0.32);
  const laneWidth = width + overscan * 2;
  return { width, rows, tileWidth, extraHeight, extensionHeight, projectionRise, wallPerspective, gap, overscan, laneWidth };
};
