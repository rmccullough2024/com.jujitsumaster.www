const photos = ["assets/prototype/sample-01.webp", "assets/prototype/sample-02.webp", "assets/prototype/sample-03.webp", "assets/prototype/sample-04.webp", "assets/prototype/sample-05.webp", "assets/prototype/sample-06.webp", "assets/prototype/sample-07.webp", "assets/prototype/sample-08.webp", "assets/prototype/sample-09.webp", "assets/prototype/sample-10.webp", "assets/prototype/sample-11.webp"];
const labels = [6, 5, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 6, 0, 0, 0, 10, 0, 10, 10, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 6, 5, 6, 1, 1, 0, 0, 10, 10, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 5, 6, 1, 1, 10, 9, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 1, 1, 10, 6, 3, 6, 6, 6, 5, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 6, 1, 0, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 1, 1, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 5, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 5, 6, 6, 6, 6, 6, 6, 3, 6, 6, 6, 0, 6, 6, 6, 3, 10, 6, 6, 3, 6, 6, 6, 3, 6, 6, 3, 6, 6, 6, 3, 6, 10, 0, 1, 0, 10, 6, 3, 6, 6, 6, 3, 6, 6, 3, 6, 6, 6, 3, 6, 6, 10, 1, 0, 10, 0, 3, 6, 6, 0, 3, 6, 6, 3, 6, 6, 6, 3, 6, 6, 6, 9, 10, 10, 10, 5, 6, 6, 6, 5, 6, 6, 6, 6, 6, 6, 3, 6, 6, 6, 3, 10, 10, 10, 9, 0, 6, 6, 5, 6, 6, 6, 1, 0, 1, 3, 6, 6, 6, 3, 6, 10, 10, 9, 10, 0, 6, 3, 10, 0, 0, 5, 10, 10, 5, 6, 6, 6, 3, 6, 6, 10, 9, 10, 10, 0, 3, 6, 10, 10, 9, 10, 10];
const cols = 20;
const rows = 25;
const stillSource = 'assets/prototype/mosaic-still.webp';
const rail = document.querySelector('.rail');
const portraitStop = document.querySelector('.portrait-stop');
const scene = document.querySelector('.scene');
const brand = document.querySelector('.brand');
const dojo = document.querySelector('.dojo');
const motionToggle = document.querySelector('.motion-toggle');
const beats = [...document.querySelectorAll('.beat')];
const nameplate = document.querySelector('.portrait-name');
const portraitFollow = document.getElementById('portrait-follow');
const progressBar = document.querySelector('.progress span');
const hint = document.querySelector('#hint');
const canvas = document.querySelector('#mosaic');
const ctx = canvas.getContext('2d');
const fallback = document.querySelector('.fallback');
const dialog = document.querySelector('dialog');
const detail = document.querySelector('#detail');
const photoCount = document.querySelector('#photo-count');
const prevPhoto = document.querySelector('#prev-photo');
const nextPhoto = document.querySelector('#next-photo');
let photoIndex;
const photoSearch = window.previewPhotoSearch;
const defaultPhotoOrder = photos.map((_, index) => index);
let galleryOrder = defaultPhotoOrder;
const selectablePhoto = index => photoSearch?.tileStyle(index) !== 'muted';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const professor = dojo.querySelector('.professor');
dojo.after(professor);
const dojoImage = new Image();
dojoImage.fetchPriority = "high";
dojoImage.src = 'assets/prototype/dojo-plate.webp';
dojo.style.backgroundImage = `url(${dojoImage.src})`;
const portraitImage = new Image();
portraitImage.src = 'assets/prototype/founder-portrait.webp';
const still = new Image();
still.src = stillSource;
document.querySelector('#still').src = portraitImage.src;
const thumbnails = new Array(photos.length);
let warmStarted = false;
function warmThumbnails() {
  if (warmStarted) return;
  warmStarted = true;
  photos.forEach((src, index) => {
    const image = new Image();
    image.decoding = "async";
    image.addEventListener("load", schedule, {once:true});
    thumbnails[index] = image;
    image.src = src;
  });
}
let width = 0;
let height = 0;
let current = 0;
const zoomStart = .666;
const zoomReady = .60;
let pan = {x:0,y:0};
let queued = false;
let frameDirty = true;
let lastDepth;
let mosaicWasVisible = false;
let layout;
let pointed;
let selected;
let drag;
let pinch;
let opener;
let photoScrollY;
let lastHint;
let idlePaused = false;
let idleTime;
let idlePhase = 0;

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a, b, t) => a + (b - a) * t;
function ease(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}
function scrollRange() {
  return Math.max(1, rail.offsetHeight - innerHeight);
}
function size() {
  width = scene.clientWidth;
  height = scene.clientHeight;
  if (!width || !height || !ctx) return;
  const density = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  ctx.setTransform(density, 0, 0, density, 0, 0);
  schedule();
}
function schedule(invalidate = true) {
  if (invalidate !== false) frameDirty = true;
  if (queued) return;
  queued = true;
  requestAnimationFrame(render);
}

function paintDojo(depth, now) {
  const walking = ease(depth / .505);
  const handoff = ease((depth - .505) / .09);
  const idleWeight = 1 - ease(depth / .075);
  const idle = .042 * (.5 - .5 * Math.cos(idlePhase));
  const plateAspect = dojoImage.naturalWidth / dojoImage.naturalHeight || 16 / 9;
  const viewportAspect = width / height;
  const coverX = Math.max(1, plateAspect / viewportAspect);
  const coverY = Math.max(1, viewportAspect / plateAspect);
  // Position the cutout in the covered plate's image coordinates.
  const figureAnchorX = (833 / 1672 - .5) * width * coverX;
  const figureAnchorY = (704 / 941 - .5) * height * coverY;
  const figureBaseHeight = 301 / 941 * height * coverY;
  const target = mosaicLayout(.61, {x:0,y:0});
  // In the trimmed 931 x 1535 cutout the approved portrait was composited
  // 334 px wide at (265, -29). Register that same crop on screen.
  const cutoutScale = (301 / 941 * height * coverY) / 1535;
  const portraitEye = target.top + target.unit * rows * .345;
  const finalZoom = target.unit * cols / (334 * cutoutScale);
  const travel = walking * (1 - 1 / finalZoom) + idle * idleWeight;
  const zoom = 1 / (1 - travel);
  const eyeOffsetX = (833 / 1672 - .5) * width * coverX + (265 + 334 / 2 - 931 / 2) * cutoutScale;
  const eyeOffsetY = (704 / 941 - .5) * height * coverY + (-1535 - 29 + 417 * .345) * cutoutScale;
  const subjectX = 2 * eyeOffsetX / width * zoom;
  const subjectY = -2 * eyeOffsetY / height * zoom;
  const focusX = (target.left + target.unit * cols / 2) / width * 2 - 1;
  const focusY = 1 - portraitEye / height * 2;
  const shiftX = (focusX - subjectX) * walking;
  const shiftY = (focusY - subjectY) * walking;
  // Move the entire photograph together so the architecture and figure keep their proportions.
  dojo.style.opacity = String(1 - .93 * handoff);
  const figureHeight = figureBaseHeight * zoom;
  const figureWidth = figureHeight * 931 / 1535;
  professor.style.height = figureHeight + 'px';
  professor.style.width = figureWidth + 'px';
  professor.style.left = (width / 2 + figureAnchorX * zoom + shiftX * width / 2 - figureWidth / 2) + 'px';
  professor.style.top = (height / 2 + figureAnchorY * zoom - shiftY * height / 2 - figureHeight) + 'px';
  // Keep a clean foreground until the portrait is ready; avoid dissolving it twice with the plate.
  professor.style.opacity = String(1 - (still.complete && still.naturalWidth ? ease((depth - .573) / .013) : 0));
  // Use the same camera crop inside a viewport-sized layer. Scaling the
  // entire layer by the portrait zoom leaves a large off-screen surface.
  const plateWidth = width * coverX * zoom;
  const plateHeight = height * coverY * zoom;
  const plateLeft = (width - plateWidth + shiftX * width) / 2;
  const plateTop = (height - plateHeight - shiftY * height) / 2;
  dojo.style.backgroundSize = `${plateWidth}px ${plateHeight}px`;
  dojo.style.backgroundPosition = `${plateLeft}px ${plateTop}px`;

  if (!idlePaused && idleWeight > 0 && !document.hidden) {
    if (idleTime !== undefined) idlePhase += Math.min(now - idleTime, 50) * (2 * Math.PI / 7100);
    idleTime = now;
    schedule(false);
  } else {
    idleTime = undefined;
  }
}

function paintText(depth) {
  const marks = [0, .166, .304, .438];
  beats.forEach((beat, i) => {
    const t = depth - marks[i];
    const arrival = i === 0 ? 1 : ease((t + .135) / .105);
    const exit = ease((t - .032) / .088);
    const scale = t < 0 ? mix(.16, 1, clamp((t + .135) / .135)) : 1 + 5.6 * exit ** 1.65;
    const side = i === 0 && window.matchMedia("(min-width:900px)").matches ? 1 : i % 2 === 0 ? -1 : 1;
    const forward = exit * side * width * .58;
    const approach = (1 - arrival) * side * -width * .31;
    const opacity = arrival * (1 - exit ** 1.5);
    beat.style.opacity = String(opacity);
    // Don't retain enlarged composited text after it has left the scene.
    beat.style.transform = opacity === 0 ? 'none' : `translate(${forward + approach}px,-50%) scale(${scale})`;
  });
}

function cropPhoto(image, left, top, size) {
  const edge = Math.min(image.naturalWidth, image.naturalHeight);
  ctx.drawImage(image, (image.naturalWidth - edge) / 2, (image.naturalHeight - edge) / 2,
    edge, edge, left, top, size, size);
}
function mosaicLayout(depth, offset = pan) {
  const entering = ease((depth - .565) / .014);
  const zoomDepth = ease((depth - zoomStart) / (1 - zoomStart));
  const split = ease((depth - .755) / .245);
  const mobile = width <= 680;
  const base = Math.min(width * (mobile ? .86 : .48), height * (mobile ? .58 : .72) * cols / rows);
  const unit = base / cols * mix(1, Math.max(8, 88 / (base / cols)), zoomDepth);
  const step = unit * mix(1, 1.27, split);
  // Express pan against the extra span created by zoom, which vanishes at portrait scale.
  const panStep = step - base / cols;
  const centerX = width * mix(mobile ? .5 : .57, .5, zoomDepth);
  const centerY = height * mix(mobile ? .43 : .49, .48, zoomDepth);
  return {
    left:centerX - cols * (.5 * step + offset.x * panStep),
    top:centerY - rows * (.5 * step + offset.y * panStep),
    unit, step, panStep, entering, split, active:depth >= .795
  };
}

// Fade the perimeter in image coordinates so it follows the portrait during zoom and pan.
function blendPortraitEdges(view) {
  const {left, top, step, unit, split} = view;
  const reveal = ease(split / .34);
  if (reveal >= 1) return;
  const w = (cols - 1) * step + unit;
  const h = (rows - 1) * step + unit;
  const horizontal = ctx.createLinearGradient(left, 0, left + w, 0);
  const vertical = ctx.createLinearGradient(0, top, 0, top + h);
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  for (const gradient of [horizontal, vertical]) {
    for (const [position, opacity] of [[0,0],[.035,.045],[.09,.32],[.16,.77],[.22,1]]) {
      const color = `rgba(0,0,0,${mix(opacity, 1, reveal)})`;
      gradient.addColorStop(position, color);
      gradient.addColorStop(1 - position, color);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(left, top, w, h);
  }
  ctx.restore();
}

function paintMosaic(depth) {
  layout = mosaicLayout(depth);
  const {left, top, unit, step, entering, split, active} = layout;
  canvas.classList.toggle('zoomable', depth >= zoomReady);
  canvas.style.opacity = String(entering);
  canvas.classList.toggle('inspect', active);
  if (!active && document.activeElement === canvas) canvas.blur();
  canvas.tabIndex = active ? 0 : -1;
  nameplate.style.opacity = String(ease((depth - .545) / .06) * (1 - ease((depth - .64) / .108)));
  if (entering === 0) {
    if (mosaicWasVisible) ctx.clearRect(0, 0, width, height);
    mosaicWasVisible = false;
    return;
  }
  ctx.clearRect(0, 0, width, height);
  mosaicWasVisible = true;
  if (!still.naturalWidth) return;
  if (split === 0) {
    ctx.imageSmoothingEnabled = true;
    const blend = portraitImage.naturalWidth ? ease((depth - .666) / .085) : 1;
    if (blend < 1) ctx.drawImage(portraitImage, left, top, cols * unit, rows * unit);
    if (blend > 0) {
      ctx.globalAlpha = blend;
      ctx.drawImage(still, left, top, cols * unit, rows * unit);
      ctx.globalAlpha = 1;
    }
    blendPortraitEdges(layout);
    return;
  }
  const cellWidth = still.naturalWidth / cols;
  const cellHeight = still.naturalHeight / rows;
  const firstX = Math.max(0, Math.floor(-left / step));
  const firstY = Math.max(0, Math.floor(-top / step));
  const lastX = Math.min(cols - 1, Math.ceil((width - left) / step));
  const lastY = Math.min(rows - 1, Math.ceil((height - top) / step));
  const hover = pointed ? tileAt(pointed.x, pointed.y) : undefined;
  const focus = hover ?? selected;
  ctx.imageSmoothingEnabled = true;
  for (let row = firstY; row <= lastY; row++) {
    for (let col = firstX; col <= lastX; col++) {
      const x = left + col * step;
      const y = top + row * step;
      const index = labels[row * cols + col];
      const image = thumbnails[index];
      const searchStyle = active ? photoSearch?.tileStyle(index) : null;
      const highlighted = active && searchStyle !== 'muted' && focus?.col === col && focus?.row === row;
      ctx.drawImage(still, col * cellWidth, row * cellHeight, cellWidth, cellHeight, x, y, unit, unit);
      if (image?.naturalWidth) {
        ctx.globalAlpha = highlighted || searchStyle === 'match' ? 1 : ease(split);
        cropPhoto(image, x, y, unit);
        ctx.globalAlpha = 1;
      }
      if (searchStyle === 'muted') {
        ctx.fillStyle = '#110b08b8';
        ctx.fillRect(x, y, unit, unit);
      }
      if (highlighted || searchStyle === 'match') {
        ctx.lineWidth = highlighted && searchStyle === 'match' ? 3 : 2;
        ctx.strokeStyle = searchStyle === 'match' ? '#f29158' : '#f7c691';
        const inset = searchStyle === 'match' ? 1.5 : 1;
        ctx.strokeRect(x + inset, y + inset, unit - 2 * inset, unit - 2 * inset);
        ctx.lineWidth = 1;
      }
    }
  }
  blendPortraitEdges(layout);
}
function render(now) {
  queued = false;
  if (reduce.matches || !ctx || !width) return;
  current = clamp(window.scrollY / scrollRange());
  if (current <= zoomStart) pan = {x:0,y:0};
  brand.toggleAttribute('data-mosaic-nav', current >= .765);
  photoSearch?.setLocation(current >= .795 && window.scrollY <= scrollRange() + 1, false);
  const redraw = frameDirty || current !== lastDepth;
  frameDirty = false;
  lastDepth = current;
  paintDojo(current,now);
  if (!redraw) return;
  if (current >= .52) warmThumbnails();
  motionToggle.hidden = current >= .075;
  if (portraitFollow) {
    const followOpacity = ease((current - .557) / .033) * (1 - ease((current - .663) / .052));
    portraitFollow.hidden = followOpacity < .025;
    portraitFollow.style.opacity = String(followOpacity);
  }
  paintText(current);
  paintMosaic(current);
  progressBar.style.transform = `scaleX(${current})`;
  const message = current < .48 ? 'Scroll to enter' : current < .69 ? 'Scroll over the portrait or pinch to zoom in' :
    current < .795 ? 'The portrait is made of photographs' : 'Drag to explore · Select a photo · Scroll or pinch to zoom';
  if (lastHint !== message) {
    hint.textContent = message;
    lastHint = message;
  }
}

function overMosaic(point, view) {
  return point.x >= Math.max(0, view.left) && point.x < Math.min(width, view.left + cols * view.step) &&
    point.y >= Math.max(0, view.top) && point.y < Math.min(height, view.top + rows * view.step);
}

function zoomToward(depth, from, to = from) {
  const range = scrollRange();
  const beforeDepth = clamp(window.scrollY / range);
  const before = mosaicLayout(beforeDepth);
  const worldX = (from.x - before.left) / before.step;
  const worldY = (from.y - before.top) / before.step;
  window.scrollTo(0, range * depth);
  const actualDepth = clamp(window.scrollY / range);
  if (actualDepth >= beforeDepth && actualDepth > zoomStart) {
    const after = mosaicLayout(actualDepth);
    pan.x += (after.left + worldX * after.step - to.x) / (cols * after.panStep);
    pan.y += (after.top + worldY * after.step - to.y) / (rows * after.panStep);
    pan.x = clamp(pan.x, -1, 1);
    pan.y = clamp(pan.y, -1, 1);
  }
  selected = undefined;
  schedule();
}

canvas.addEventListener('wheel', event => {
  const range = scrollRange();
  const depth = window.scrollY / range;
  const point = {x:event.clientX,y:event.clientY};
  if (event.defaultPrevented || !event.cancelable || event.ctrlKey || depth < zoomReady ||
      depth > 1 || !overMosaic(point, mosaicLayout(depth))) return;
  const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
  if (!pixels || (pixels > 0 && window.scrollY >= Math.floor(range)) ||
      (pixels < 0 && depth <= zoomStart)) return;
  const next = clamp(Math.max(depth, zoomStart) + pixels / range, zoomStart, 1);
  event.preventDefault();
  pointed = point;
  zoomToward(next, point);
}, {passive:false});

function pinchGeometry(touches) {
  const a = touches[0];
  const b = touches[1];
  return {x:(a.clientX + b.clientX) / 2, y:(a.clientY + b.clientY) / 2,
    distance:Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)};
}

function depthForStep(step) {
  let near = zoomStart;
  let far = 1;
  if (step <= mosaicLayout(near).step) return near;
  if (step >= mosaicLayout(far).step) return far;
  for (let i = 0; i < 15; i++) {
    const middle = (near + far) / 2;
    if (mosaicLayout(middle).step < step) near = middle;
    else far = middle;
  }
  return (near + far) / 2;
}

canvas.addEventListener('touchstart', event => {
  if (event.touches.length !== 2 || !event.cancelable) return;
  const point = pinchGeometry(event.touches);
  const depth = window.scrollY / scrollRange();
  const view = mosaicLayout(depth);
  if (depth < zoomReady || depth > 1 || !point.distance || !overMosaic(point, view)) return;
  event.preventDefault();
  drag = undefined;
  pointed = undefined;
  pinch = {point, startDistance:point.distance, startStep:view.step};
}, {passive:false});

canvas.addEventListener('touchmove', event => {
  if (!pinch || event.touches.length !== 2 || !event.cancelable) return;
  event.preventDefault();
  const point = pinchGeometry(event.touches);
  const step = pinch.startStep * point.distance / pinch.startDistance;
  zoomToward(depthForStep(step), pinch.point, point);
  pinch.point = point;
}, {passive:false});

function endPinch(event) {
  if (event.touches.length < 2) pinch = undefined;
}
canvas.addEventListener('touchend', endPinch);
canvas.addEventListener('touchcancel', endPinch);

function tileAt(x, y) {
  if (!layout?.active) return;
  const offX = x - layout.left;
  const offY = y - layout.top;
  const col = Math.floor(offX / layout.step);
  const row = Math.floor(offY / layout.step);
  if (col < 0 || col >= cols || row < 0 || row >= rows) return;
  if (offX - col * layout.step >= layout.unit || offY - row * layout.step >= layout.unit) return;
  return {col,row};
}
function showPhoto(position) {
  const index = galleryOrder[position];
  if (index === undefined || position === photoIndex) return;
  photoIndex = position;
  detail.src = photos[index];
  photoCount.textContent = `${String(position + 1).padStart(2, '0')} / ${galleryOrder.length}`;
  prevPhoto.setAttribute('aria-disabled', String(position === 0));
  nextPhoto.setAttribute('aria-disabled', String(position === galleryOrder.length - 1));
}
function openPhoto(index, trigger) {
  if (dialog.open || !photos[index] || !selectablePhoto(index)) return;
  const matches = photoSearch?.galleryOrder();
  galleryOrder = matches ?? defaultPhotoOrder;
  opener = trigger;
  photoScrollY = window.scrollY;
  photoIndex = undefined;
  showPhoto(galleryOrder.indexOf(index));
  document.body.classList.add('photo-open');
  dialog.showModal();
}
document.querySelector('#close-photo').addEventListener('click', () => dialog.close());
prevPhoto.addEventListener('click', () => showPhoto(photoIndex - 1));
nextPhoto.addEventListener('click', () => showPhoto(photoIndex + 1));
dialog.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('photo-open');
  opener?.focus({preventScroll:true});
  if (window.scrollY !== photoScrollY) window.scrollTo(0, photoScrollY);
  opener = undefined;
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
canvas.addEventListener('pointerdown', event => {
  if (!layout?.active || event.button !== 0 || drag || pinch) return;
  drag = {id:event.pointerId, x:event.clientX, y:event.clientY, startX:event.clientX, startY:event.clientY, moved:false};
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointermove', event => {
  pointed = event.pointerType === 'mouse' ? {x:event.clientX,y:event.clientY} : undefined;
  if (drag?.id === event.pointerId) {
    drag.moved ||= Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6;
    if (drag.moved) {
      pan.x = clamp(pan.x - (event.clientX - drag.x) / (cols * layout.panStep), -.48 * layout.step / layout.panStep, .48 * layout.step / layout.panStep);
      pan.y = clamp(pan.y - (event.clientY - drag.y) / (rows * layout.panStep), -.48 * layout.step / layout.panStep, .48 * layout.step / layout.panStep);
      selected = undefined;
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
  }
  schedule();
});
canvas.addEventListener('pointerleave', () => { pointed = undefined; schedule(); });
canvas.addEventListener('pointerup', event => {
  if (drag?.id !== event.pointerId) return;
  const tile = !drag.moved && tileAt(event.clientX, event.clientY);
  drag = undefined;
  if (tile) openPhoto(labels[tile.row * cols + tile.col], canvas);
});
canvas.addEventListener('pointercancel', () => {drag = undefined;});
function selectCenterTile() {
  selected ??= {col:clamp(Math.floor(cols * (.5 + pan.x * layout.panStep / layout.step)), 0, cols - 1),
    row:clamp(Math.floor(rows * (.5 + pan.y * layout.panStep / layout.step)), 0, rows - 1)};
}
canvas.addEventListener('focus', () => {
  selectCenterTile();
  schedule();
});
canvas.addEventListener('blur', () => {selected = undefined; schedule();});
canvas.addEventListener('keydown', event => {
  if (!layout?.active) return;
  const offsets = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const offset = offsets[event.key];
  if (event.key !== 'Enter' && !offset) return;
  selectCenterTile();
  if (event.key === 'Enter') {
    event.preventDefault();
    openPhoto(labels[selected.row * cols + selected.col], canvas);
    return;
  }
  event.preventDefault();
  let col = selected.col + offset[0];
  let row = selected.row + offset[1];
  while (col >= 0 && col < cols && row >= 0 && row < rows && !selectablePhoto(labels[row * cols + col])) {
    col += offset[0];
    row += offset[1];
  }
  if (col < 0 || col >= cols || row < 0 || row >= rows) {
    if (photoSearch?.tileStyle(labels[selected.row * cols + selected.col])) return;
    col = clamp(col, 0, cols - 1);
    row = clamp(row, 0, rows - 1);
  }
  selected = {col,row};
  pan = {x:((selected.col + .5) / cols - .5) * layout.step / layout.panStep,
    y:((selected.row + .5) / rows - .5) * layout.step / layout.panStep};
  pointed = undefined;
  schedule();
});
for (const [index] of photos.entries()) {
  const button = document.createElement('button');
  button.textContent = `Sample photo ${index + 1}`;
  button.addEventListener('click', () => openPhoto(index, button));
  fallback.querySelector('.gallery').append(button);
}
photoSearch?.connect(photos, openPhoto, schedule);
function motionPreference() {
  const plain = reduce.matches || !ctx;
  photoSearch?.setLocation(false, plain);
  fallback.hidden = !plain;
  portraitStop.id = plain ? '' : 'about';
  fallback.id = plain ? 'about' : '';
  document.querySelector('.archive-jump').setAttribute('href', plain ? '#sample-gallery' : '#explore-tiles');
  document.querySelector('.about-link').setAttribute('href', '#about');
  rail.hidden = scene.hidden = plain;
  if (plain) brand.removeAttribute('data-mosaic-nav');
  size();
}
dojoImage.addEventListener('load', schedule);
motionToggle.addEventListener('click', () => {
  idlePaused = !idlePaused;
  idleTime = undefined;
  motionToggle.textContent = idlePaused ? 'Play loop' : 'Pause loop';
  schedule();
});
document.addEventListener('visibilitychange',() => {idleTime = undefined; schedule();});
portraitImage.addEventListener('load',schedule);
window.addEventListener('scroll', schedule, {passive:true});
window.addEventListener('resize', size);
reduce.addEventListener('change', motionPreference);
still.addEventListener('load', schedule);

motionPreference();
