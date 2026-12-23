// Illustrative routing sketch. Each bundle fans out into individual strands.
// The centre switches connect the same endpoints via a second path on failure.
const demo = document.querySelector('#demo');
const lanes = document.querySelector('#lanes');
const control = document.querySelector('#break');
const status = demo.querySelector('[role=status]');
const svgNS = 'http://www.w3.org/2000/svg';

function draw(tag, attrs) {
  const element = document.createElementNS(svgNS, tag);
  for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
  lanes.append(element);
}

function render(failed) {
  lanes.replaceChildren();
  const colors = ['#71b8ff', '#4d79ff', '#7d9bff', '#5ac8ec', '#97caff'];
  const slots = [41, 115, 190, 265, 339];
  const peers = [3, 4, 2, 0, 1];
  for (const group of [1, 3, 0, 4, 2]) {
    const focus = group === 2;
    const y = slots[group];
    const dest = slots[peers[group]];
    const middle = failed && focus ? 78 : dest;
    const ink = focus ? '#ffab78' : colors[group];
    for (let i = 0; i < 21; i++) {
      const t = (i - 10) / 10;
      const offset = t * 32;
      const bend = t * 143;
      const left = slots[4 - group] + offset;
      const right = slots[4 - peers[group]] - offset;
      // All strands converge at the two switches before fanning out again.
      const path = [
        'M -1 ' + left,
        'C 156 ' + (left - offset * 1.8) + ' ' + (208 + bend) + ' ' + y + ' 348 ' + y,
        'C ' + (510 - bend) + ' ' + y + ' ' + (527 + bend) + ' ' + (middle - offset) + ' 720 ' + (middle - offset),
        'S ' + (916 + bend) + ' ' + dest + ' 1092 ' + dest,
        'C ' + (1250 - bend) + ' ' + dest + ' 1300 ' + (right + offset * 1.7) + ' 1441 ' + right
      ].join(' ');
      draw('path', {d:path, stroke:ink, opacity:focus ? .84 : .62});
      if (i === 10) draw('path', {d:path, class:'stream', pathLength:240, 'stroke-dashoffset':group * 11});
    }
  }
  for (const x of [348,1092]) {
    slots.forEach((y,i)=> draw('circle',{cx:x, cy:y, r:6, stroke:'#091628', 'stroke-width':2, fill:i===2 ? '#ffab78' : '#f0f8ff'}));
  }
  if (failed) {
    draw('path',{d:'M350 190H698 M742 190H1090', stroke:'#ffab78', 'stroke-dasharray':'4 8'});
    draw('path',{d:'M710 180l20 20m0 -20l-20 20', stroke:'#ffab78', 'stroke-width':3});
  }
  demo.classList.toggle('failed', failed);
  status.textContent = failed
    ? 'In this sketch, traffic takes the upper path and training continues.'
    : 'The orange path connects two switches in this sketch.';
  control.textContent = failed ? 'Restore link' : 'Break a link';
}
render(false);
control.hidden = false;
control.addEventListener('click', () => render(!demo.classList.contains('failed')));
