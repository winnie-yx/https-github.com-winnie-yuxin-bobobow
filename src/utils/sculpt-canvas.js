export function setupSculptCanvas(canvas) {
  const context = canvas.getContext("2d");
  const sourceCanvas = document.createElement("canvas");
  const sourceContext = sourceCanvas.getContext("2d");
  const image = new Image();
  const grid = { columns: 28, rows: 30 };
  const state = {
    width: 0,
    height: 0,
    dpr: 1,
    points: [],
    pointerId: null,
    lastX: 0,
    lastY: 0,
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createPoints() {
    state.points = [];

    for (let row = 0; row <= grid.rows; row += 1) {
      for (let column = 0; column <= grid.columns; column += 1) {
        const baseX = (state.width * column) / grid.columns;
        const baseY = (state.height * row) / grid.rows;

        state.points.push({ baseX, baseY, offsetX: 0, offsetY: 0 });
      }
    }
  }

  function pointAt(column, row) {
    return state.points[row * (grid.columns + 1) + column];
  }

  function render() {
    if (!state.width || !state.height) {
      return;
    }

    context.clearRect(0, 0, state.width, state.height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    function drawTriangle(sourceA, sourceB, sourceC, targetA, targetB, targetC) {
      const denominator =
        sourceA.x * (sourceB.y - sourceC.y) +
        sourceB.x * (sourceC.y - sourceA.y) +
        sourceC.x * (sourceA.y - sourceB.y);

      if (Math.abs(denominator) < 0.0001) {
        return;
      }

      const a =
        (targetA.x * (sourceB.y - sourceC.y) +
          targetB.x * (sourceC.y - sourceA.y) +
          targetC.x * (sourceA.y - sourceB.y)) /
        denominator;
      const b =
        (targetA.x * (sourceC.x - sourceB.x) +
          targetB.x * (sourceA.x - sourceC.x) +
          targetC.x * (sourceB.x - sourceA.x)) /
        denominator;
      const c =
        (targetA.x * (sourceB.x * sourceC.y - sourceC.x * sourceB.y) +
          targetB.x * (sourceC.x * sourceA.y - sourceA.x * sourceC.y) +
          targetC.x * (sourceA.x * sourceB.y - sourceB.x * sourceA.y)) /
        denominator;
      const d =
        (targetA.y * (sourceB.y - sourceC.y) +
          targetB.y * (sourceC.y - sourceA.y) +
          targetC.y * (sourceA.y - sourceB.y)) /
        denominator;
      const e =
        (targetA.y * (sourceC.x - sourceB.x) +
          targetB.y * (sourceA.x - sourceC.x) +
          targetC.y * (sourceB.x - sourceA.x)) /
        denominator;
      const f =
        (targetA.y * (sourceB.x * sourceC.y - sourceC.x * sourceB.y) +
          targetB.y * (sourceC.x * sourceA.y - sourceA.x * sourceC.y) +
          targetC.y * (sourceA.x * sourceB.y - sourceB.x * sourceA.y)) /
        denominator;

      context.save();
      context.beginPath();
      context.moveTo(targetA.x, targetA.y);
      context.lineTo(targetB.x, targetB.y);
      context.lineTo(targetC.x, targetC.y);
      context.closePath();
      context.clip();
      context.transform(a, d, b, e, c, f);
      context.drawImage(sourceCanvas, 0, 0);
      context.restore();
    }

    function sourcePoint(point) {
      return { x: point.baseX, y: point.baseY };
    }

    function targetPoint(point) {
      return {
        x: point.baseX + point.offsetX,
        y: point.baseY + point.offsetY,
      };
    }

    for (let row = 0; row < grid.rows; row += 1) {
      for (let column = 0; column < grid.columns; column += 1) {
        const topLeft = pointAt(column, row);
        const topRight = pointAt(column + 1, row);
        const bottomLeft = pointAt(column, row + 1);
        const bottomRight = pointAt(column + 1, row + 1);

        drawTriangle(
          sourcePoint(topLeft),
          sourcePoint(topRight),
          sourcePoint(bottomLeft),
          targetPoint(topLeft),
          targetPoint(topRight),
          targetPoint(bottomLeft)
        );
        drawTriangle(
          sourcePoint(topRight),
          sourcePoint(bottomRight),
          sourcePoint(bottomLeft),
          targetPoint(topRight),
          targetPoint(bottomRight),
          targetPoint(bottomLeft)
        );
      }
    }
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(bounds.width * dpr));
    const height = Math.max(1, Math.round(bounds.height * dpr));

    if (state.width === width && state.height === height && state.dpr === dpr) {
      render();
      return;
    }

    state.width = width;
    state.height = height;
    state.dpr = dpr;
    canvas.width = width;
    canvas.height = height;
    sourceCanvas.width = width;
    sourceCanvas.height = height;
    sourceContext.clearRect(0, 0, width, height);
    sourceContext.imageSmoothingEnabled = true;
    sourceContext.imageSmoothingQuality = "high";
    sourceContext.drawImage(image, 0, 0, width, height);
    createPoints();
    render();
  }

  function localPoint(event) {
    const bounds = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - bounds.left) * state.dpr,
      y: (event.clientY - bounds.top) * state.dpr,
    };
  }

  function sculptAt(x, y, deltaX, deltaY) {
    const radius = 82 * state.dpr;
    const maxPull = 42 * state.dpr;

    state.points.forEach((point) => {
      const distance = Math.hypot(point.baseX - x, point.baseY - y);

      if (distance > radius) {
        return;
      }

      const influence = (1 - distance / radius) ** 2;
      point.offsetX = clamp(point.offsetX + deltaX * influence * 0.72, -maxPull, maxPull);
      point.offsetY = clamp(point.offsetY + deltaY * influence * 0.72, -maxPull, maxPull);
    });

    render();
  }

  function resetShape() {
    state.points.forEach((point) => {
      point.offsetX = 0;
      point.offsetY = 0;
    });

    render();
  }

  image.addEventListener("load", resizeCanvas, { once: true });
  image.src = canvas.dataset.sculptSrc || "";

  canvas.addEventListener("pointerdown", (event) => {
    if (!image.complete) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    resizeCanvas();

    const point = localPoint(event);
    state.pointerId = event.pointerId;
    state.lastX = point.x;
    state.lastY = point.y;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("is-sculpting");
  });

  canvas.addEventListener("pointermove", (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const point = localPoint(event);
    sculptAt(point.x, point.y, point.x - state.lastX, point.y - state.lastY);
    state.lastX = point.x;
    state.lastY = point.y;
  });

  const stopSculpting = (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    state.pointerId = null;
    canvas.classList.remove("is-sculpting");
  };

  canvas.addEventListener("pointerup", stopSculpting);
  canvas.addEventListener("pointercancel", stopSculpting);
  canvas.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });
  canvas.addEventListener("dblclick", (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetShape();
  });
  window.addEventListener("resize", resizeCanvas);
}
