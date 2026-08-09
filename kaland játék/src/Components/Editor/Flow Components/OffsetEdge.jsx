import { BaseEdge } from '@xyflow/react';

function OffsetEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  data,
}) {
  const offset = data?.offset ?? 0;

  const midY = (sourceY + targetY) / 2;

  const path = `
    M ${sourceX} ${sourceY}
    C ${sourceX + offset} ${midY},
      ${targetX + offset} ${midY},
      ${targetX} ${targetY}
  `;

  return <BaseEdge id={id} path={path} />;
}

export default OffsetEdge