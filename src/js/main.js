import Cartesian from './cartesian.js';

(() => {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const cartesian = new Cartesian(ctx, canvas.width, canvas.height);

  // State
  let isDragging = false;
  let lastMouseOffsetX = 0;
  let lastMouseOffsetY = 0;

  canvas.addEventListener('mousedown', onMouseDown, false);
  canvas.addEventListener('mouseup', onMouseUp, false);
  canvas.addEventListener('mousemove', onMouseMove, false);
  canvas.addEventListener('mouseleave', onMouseLeave, false);


  // Resize the canvas to fill browser window dynamically
  window.addEventListener('resize', redrawCanvas, false);

  function redrawCanvas() {
    // Double the canvas size to account for high DPI displays
    canvas.width = window.innerWidth * 2;
    canvas.height = window.innerHeight * 2;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    cartesian.width = canvas.width;
    cartesian.height = canvas.height;

    draw();
  }

  redrawCanvas();

  function draw() {
    clearCanvas();
    cartesian.draw();
  }

  function calcOffsetAndMove(e) {
    let offsetX = e.offsetX - lastMouseOffsetX;
    let offsetY = e.offsetY - lastMouseOffsetY;

    cartesian.move(offsetX * 2, offsetY * 2);
    lastMouseOffsetX = e.offsetX;
    lastMouseOffsetY = e.offsetY;
    draw();
  }

  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function onMouseDown(e) {
    isDragging = true;
    lastMouseOffsetX = e.offsetX;
    lastMouseOffsetY = e.offsetY;
  }

  function onMouseUp(e) {
    isDragging = false;
    calcOffsetAndMove(e);
  }

  function onMouseMove(e) {
    if (isDragging) {
      calcOffsetAndMove(e);
    }
  }

  function onMouseLeave(e) {
    isDragging = false;
  }
})();
