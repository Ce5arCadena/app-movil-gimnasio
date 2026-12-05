import { useEffect, useState, type ComponentRef } from 'react';
import { PanResponder, type View } from 'react-native';

import { tabIndexAt } from '../lib';

// Desplazamiento horizontal mínimo para que el toque pase a ser un arrastre y no un toque simple.
const DRAG_SLOP = 8;

type TabDragOptions = {
  itemCount: number;
  itemWidth: number;
  // Posición horizontal del dedo dentro de la fila, para que el indicador lo siga.
  onDragMove: (x: number) => void;
  // Índice bajo el dedo al soltar, o null si el sistema canceló el gesto.
  onDragEnd: (index: number | null) => void;
};

// Estado del gesto fuera del render: los manejadores se crean una sola vez y leen siempre lo último.
class DragTracker {
  options: TabDragOptions;
  // Dónde empieza la fila en la ventana; null hasta que la medición del gesto actual responde.
  rowLeft: number | null = null;
  // Última posición del dedo en la ventana.
  pageX = 0;
  isDragging = false;
  private row: ComponentRef<typeof View> | null = null;

  constructor(options: TabDragOptions) {
    this.options = options;
  }

  update(options: TabDragOptions) {
    this.options = options;
  }

  attachRow(node: ComponentRef<typeof View> | null) {
    this.row = node;
  }

  // La medición es asíncrona: si el dedo ya se soltó cuando responde, se descarta.
  start(pageX: number, onMeasured: () => void) {
    this.isDragging = true;
    this.pageX = pageX;
    this.rowLeft = null;
    this.row?.measureInWindow((x) => {
      if (!this.isDragging) {
        return;
      }
      this.rowLeft = x;
      onMeasured();
    });
  }

  stop() {
    this.isDragging = false;
    this.rowLeft = null;
  }
}

// Posición del dedo dentro de la fila a partir de su posición en la ventana.
function fingerXInRow(pageX: number, rowLeft: number) {
  return pageX - rowLeft;
}

// Deja mantener el dedo sobre la barra y deslizar de una pestaña a otra. El toque simple lo siguen
// atendiendo los botones de cada pestaña: el arrastre solo toma el control al moverse en horizontal.
export function useTabDrag(options: TabDragOptions) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [drag] = useState(() => new DragTracker(options));

  useEffect(() => {
    drag.update(options);
  });

  // Mueve el indicador al dedo; sin medida de la fila todavía no se sabe dónde está.
  function followFinger() {
    if (drag.rowLeft === null) {
      return;
    }
    const { itemCount, itemWidth, onDragMove } = drag.options;
    const x = fingerXInRow(drag.pageX, drag.rowLeft);
    const maxLeft = itemWidth * (itemCount - 1);
    onDragMove(Math.min(Math.max(x - itemWidth / 2, 0), maxLeft));
    setDragIndex(tabIndexAt(x, itemWidth, itemCount));
  }

  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_event, gesture) =>
        Math.abs(gesture.dx) > DRAG_SLOP && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (_event, gesture) => drag.start(gesture.moveX, followFinger),
      onPanResponderMove: (_event, gesture) => {
        drag.pageX = gesture.moveX;
        followFinger();
      },
      onPanResponderRelease: (_event, gesture) => {
        const { itemCount, itemWidth, onDragEnd } = drag.options;
        const rowLeft = drag.rowLeft;
        drag.stop();
        setDragIndex(null);
        if (rowLeft === null) {
          onDragEnd(null);
          return;
        }
        onDragEnd(tabIndexAt(fingerXInRow(gesture.moveX, rowLeft), itemWidth, itemCount));
      },
      onPanResponderTerminate: () => {
        drag.stop();
        setDragIndex(null);
        drag.options.onDragEnd(null);
      },
    }),
  );

  return { setRow: drag.attachRow.bind(drag), panHandlers: panResponder.panHandlers, dragIndex };
}
