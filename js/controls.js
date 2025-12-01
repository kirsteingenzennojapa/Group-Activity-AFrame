// === Scroll Zoom Component ===
AFRAME.registerComponent('scroll-zoom', {
  schema: {
    speed: {type: 'number', default: 0.5},
    min: {type: 'number', default: 4},
    max: {type: 'number', default: 20}
  },
  init: function () {
    this.onWheel = this.onWheel.bind(this);
    window.addEventListener('wheel', this.onWheel, {passive: false});
  },
  remove: function () {
    window.removeEventListener('wheel', this.onWheel);
  },
  onWheel: function (event) {
    event.preventDefault();
    const data = this.data;
    const el = this.el;
    const pos = el.getAttribute('position');
    let z = pos.z + (event.deltaY > 0 ? data.speed : -data.speed);
    z = Math.min(data.max, Math.max(data.min, z));
    el.setAttribute('position', {x: pos.x, y: pos.y, z: z});
  }
});

// === Shift + Drag Panning Component ===
AFRAME.registerComponent('shift-pan', {
  schema: {
    speed: {type: 'number', default: 0.01}
  },
  init: function () {
    this.mouseDown = false;
    this.lastX = 0;
    this.lastY = 0;
    this.isShift = false;
    this.onMouseDown = this.onMouseDown.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);

    window.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  },
  remove: function () {
    window.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
  },
  onMouseDown: function (e) {
    if (e.button === 0) this.mouseDown = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  },
  onMouseUp: function () {
    this.mouseDown = false;
  },
  onKeyDown: function (e) {
    if (e.key === 'Shift') this.isShift = true;
  },
  onKeyUp: function (e) {
    if (e.key === 'Shift') this.isShift = false;
  },
  onMouseMove: function (e) {
    if (this.mouseDown && this.isShift) {
      const el = this.el;
      const pos = el.getAttribute('position');
      const dx = (e.clientX - this.lastX) * this.data.speed;
      const dy = (e.clientY - this.lastY) * this.data.speed;

      el.setAttribute('position', {
        x: pos.x - dx,
        y: pos.y + dy,
        z: pos.z
      });

      this.lastX = e.clientX;
      this.lastY = e.clientY;
    }
  }
});
