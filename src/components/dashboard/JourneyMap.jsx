// JOURNEY MAP: an isometric "system city"
// ---------------------------------------------------------------
// Each phase is a 3D building on a tilted platform. A building grows
// taller as you complete its lessons, and lights up in the phase colour
// when the phase is done. Pipes join the buildings in course order, and
// small "data packets" flow through them.
//
// How the 3D works (plain CSS, no library):
//   • The platform is a flat square turned into an isometric view with
//     transform: rotateX(…) rotateZ(…). `transform-style: preserve-3d`
//     lets its children live in the same 3D space.
//   • Each building is a box made of 5 faces (top + 4 sides), each face
//     rotated into place.
//   • The icons "face the camera" by undoing the platform's rotation.
//   • Dragging changes two CSS variables: --rz (spin around) and --rx
//     (tilt). We set them directly on the element and keep the angles in
//     a ref, not in React state, so dragging does not re-render anything.
//     Double-click resets the view.
//
// The list next to the city is the accessible version: real links with
// the phase names and counts. The city itself is decorative (aria-hidden).

import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../../i18n/useLanguage.js';
import { PHASE_ICONS } from './phaseIcons.js';
import styles from './JourneyMap.module.css';

// Where each phase sits on the platform grid (column, row): a snake path
//   1 → 2 → 3
//           ↓
//   6 ← 5 ← 4
const POSITIONS = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1]];

const REST = { rx: 60, rz: -45 }; // degrees: the classic isometric view
const TILT_LIMITS = [30, 80];       // never tilt flat or upside down

/**
 * @param {Array} phaseStats - from getPhaseStats(): [{ phase, completed, total, percent }]
 * @param {string} [currentPhaseId] - the phase of the next lesson to do
 */
function JourneyMap({ phaseStats, currentPhaseId }) {
  const { t } = useLanguage();
  const sceneRef = useRef(null);
  const angles = useRef({ ...REST });  // current view angles
  const drag = useRef(null);           // where the drag started, while dragging
  const [highlighted, setHighlighted] = useState(null); // phase id being hovered
  const [isDragging, setIsDragging] = useState(false);

  function applyAngles({ rx, rz }) {
    angles.current = { rx, rz };
    sceneRef.current.style.setProperty('--rx', `${rx}deg`);
    sceneRef.current.style.setProperty('--rz', `${rz}deg`);
  }

  function handlePointerDown(event) {
    // Keep receiving move events even if the pointer leaves the scene
    sceneRef.current.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, ...angles.current };
    setIsDragging(true);
  }

  function handlePointerMove(event) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    const rx = Math.min(TILT_LIMITS[1], Math.max(TILT_LIMITS[0], drag.current.rx - dy * 0.3));
    applyAngles({ rx, rz: drag.current.rz - dx * 0.5 });
  }

  function handlePointerUp() {
    drag.current = null;
    setIsDragging(false);
  }

  // Data about each stop, shared by the city and the list
  const stops = phaseStats.map(({ phase, completed, total, percent }, index) => ({
    phase,
    completed,
    total,
    percent,
    index,
    isDone: total > 0 && completed === total,
    isCurrent: phase.id === currentPhaseId,
    color: `var(--color-phase-${phase.number})`,
  }));

  return (
    <div className={styles.wrapper}>
      {/* ── The 3D city (decorative) ── */}
      <div
        ref={sceneRef}
        className={`${styles.scene} ${isDragging ? styles.dragging : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => applyAngles(REST)}
        aria-hidden="true"
      >
        <span className={styles.hint}>{t.dashboard.dragHint}</span>
        <div className={styles.platform}>
          <div className={styles.platformEdgeSouth} />
          <div className={styles.platformEdgeEast} />
          <div className={styles.platformEdgeNorth} />
          <div className={styles.platformEdgeWest} />

          {/* Pipes between consecutive phases */}
          {stops.slice(0, -1).map((stop) => {
            const [c1, r1] = POSITIONS[stop.index];
            const [c2, r2] = POSITIONS[stop.index + 1];
            const horizontal = r1 === r2;
            return (
              <div
                key={`pipe-${stop.phase.id}`}
                className={`${styles.pipe} ${horizontal ? styles.pipeH : styles.pipeV} ${stop.isDone ? styles.pipeLit : ''}`}
                style={{
                  '--c': Math.min(c1, c2),
                  '--r': Math.min(r1, r2),
                  '--pipe-color': stop.color,
                  '--dir': c2 < c1 ? 'reverse' : 'normal', // packets flow right-to-left on the bottom row
                  '--delay': `${stop.index * -0.7}s`,
                }}
              >
                <span className={styles.packet} />
              </div>
            );
          })}

          {/* Buildings */}
          {stops.map((stop) => {
            const [col, row] = POSITIONS[stop.index];
            // Height grows with progress: 14px when empty, up to 64px when done
            const height = 14 + Math.round(stop.percent * 0.5);
            return (
              <div
                key={stop.phase.id}
                className={[
                  styles.building,
                  stop.completed > 0 ? styles.started : '',
                  stop.isDone ? styles.done : '',
                  stop.isCurrent ? styles.current : '',
                  highlighted === stop.phase.id ? styles.highlighted : '',
                ].join(' ')}
                style={{ '--c': col, '--r': row, '--h': `${height}px`, '--color': stop.color}}
                onPointerEnter={() => setHighlighted(stop.phase.id)}
                onPointerLeave={() => setHighlighted(null)}
              >
                <div className={`${styles.face} ${styles.top}`} />
                <div className={`${styles.face} ${styles.south}`} />
                <div className={`${styles.face} ${styles.east}`} />
                <div className={`${styles.face} ${styles.north}`} />
                <div className={`${styles.face} ${styles.west}`} />
                <div className={styles.billboard}>
                  <span className={styles.badge}>{PHASE_ICONS[stop.phase.number]}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── The list (accessible, clickable) ── */}
      <ol className={styles.legend}>
        {stops.map((stop) => (
          <li key={stop.phase.id}>
            <Link
              to={`/roadmap#${stop.phase.id}`}
              className={`${styles.legendItem} ${highlighted === stop.phase.id ? styles.legendActive : ''} ${stop.isCurrent ? styles.legendCurrent : ''}`}
              style={{ '--color': stop.color, '--fill': `${stop.percent}%` }}
              onPointerEnter={() => setHighlighted(stop.phase.id)}
              onPointerLeave={() => setHighlighted(null)}
              onFocus={() => setHighlighted(stop.phase.id)}
              onBlur={() => setHighlighted(null)}
            >
              <span className={styles.legendIcon} aria-hidden="true">{PHASE_ICONS[stop.phase.number]}</span>
              <span className={styles.legendText}>
                <span className={styles.legendLabel}>{t.common.phase(stop.phase.number)}</span>
                <span className={styles.legendName}>{stop.phase.title}</span>
              </span>
              <span className={styles.legendCount}>{stop.completed}/{stop.total}</span>
              <span className={styles.legendBar} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default JourneyMap;
