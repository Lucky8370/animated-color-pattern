const container = document.getElementById('container');
const colors = [
  '#FF0000', '#FF1100', '#FF2200', '#FF3300', '#FF4400', '#FF5500', '#FF6600', '#FF7700', '#FF8800', '#FF9900',
  '#FFAA00', '#FFBB00', '#FFCC00', '#FFDD00', '#FFEE00', '#FFFF00', '#EEFF00', '#DDFF00', '#CCFF00', '#BBFF00',
  '#AAFF00', '#99FF00', '#88FF00', '#77FF00', '#66FF00', '#55FF00', '#44FF00', '#33FF00', '#22FF00', '#11FF00',
  '#00FF00', '#00FF11', '#00FF22', '#00FF33', '#00FF44', '#00FF55', '#00FF66', '#00FF77', '#00FF88', '#00FF99',
  '#00FFAA', '#00FFBB', '#00FFCC', '#00FFDD', '#00FFEE', '#00FFFF', '#00EEFF', '#00DDFF', '#00CCFF', '#00BBFF',
  '#00AAFF', '#0099FF', '#0088FF', '#0077FF', '#0066FF', '#0055FF', '#0044FF', '#0033FF', '#0022FF', '#0011FF',
  '#0000FF', '#1100FF', '#2200FF', '#3300FF', '#4400FF', '#5500FF', '#6600FF', '#7700FF', '#8800FF', '#9900FF',
  '#AA00FF', '#BB00FF', '#CC00FF', '#DD00FF', '#EE00FF', '#FF00FF', '#FF00EE', '#FF00DD', '#FF00CC', '#FF00BB',
  '#FF00AA', '#FF0099', '#FF0088', '#FF0077', '#FF0066', '#FF0055', '#FF0044', '#FF0033', '#FF0022', '#FF0011',
  '#FF0000', '#FF1100', '#FF2200', '#FF3300', '#FF4400', '#FF5500', '#FF6600', '#FF7700', '#FF8800', '#FF9900'
];

const squareSize = 4;
const gap = 1.5;
const totalSize = squareSize + gap;
const cols = Math.ceil(window.innerWidth / totalSize);
const rows = Math.ceil(window.innerHeight / totalSize);
const totalSquares = cols * rows;

container.style.display = 'grid';
container.style.gridTemplateColumns = `repeat(${cols}, ${squareSize}px)`;
container.style.gridAutoRows = `${squareSize}px`;
container.style.width = '100vw';
container.style.height = '100vh';
container.style.margin = '0';
container.style.padding = '0';
container.style.gap = `${gap}px`;

for (let i = 0; i < totalSquares; i++) {
  const div = document.createElement('div');
  div.className = 'abcd';
  div.style.width = `${squareSize}px`;
  div.style.height = `${squareSize}px`;
  div.style.backgroundColor = colors[i % colors.length];
  container.appendChild(div);
}

const divs = document.querySelectorAll('.abcd');

let colorIndex = 0;

function updateColors() {
  divs.forEach((div, index) => {
    const starSize = 50; // size of star pattern
    const posInStar = index % starSize;
    const rotationPhase = Math.floor(colorIndex / 5) % 3; // rotate every 5 color changes

    if (posInStar === rotationPhase || posInStar === (rotationPhase + 1) % 3 || posInStar === (rotationPhase + 2) % 3) {
      const starColors = ['#000000', '#FFFFFF', colors[colors.length - 1]];
      div.style.backgroundColor = starColors[colorIndex % starColors.length];
    } else {
      const colorPos = (colorIndex + index) % colors.length;
      div.style.backgroundColor = colors[colorPos];
    }
  });
  colorIndex = (colorIndex + 1) % colors.length;
}

function setBlackWithFade(index) {
  const fadeIndices = [index];
  // Add side divs indices (left, right, top, bottom)
  if (index % cols !== 0) fadeIndices.push(index - 1); // left
  if ((index + 1) % cols !== 0) fadeIndices.push(index + 1); // right
  if (index - cols >= 0) fadeIndices.push(index - cols); // top
  if (index + cols < divs.length) fadeIndices.push(index + cols); // bottom

  fadeIndices.forEach((i, pos) => {
    if (divs[i]) {
      divs[i].style.transition = 'background-color 0.5s ease';
      divs[i].style.backgroundColor = `rgba(0, 0, 0, ${1 - pos * 0.3})`; // fade effect
    }
  });
}

function resetColors() {
  divs.forEach((div, index) => {
    const starSize = 50; // size of star pattern
    const posInStar = index % starSize;
    const rotationPhase = Math.floor(colorIndex / 5) % 3;

    if (posInStar === rotationPhase || posInStar === (rotationPhase + 1) % 3 || posInStar === (rotationPhase + 2) % 3) {
      const starColors = ['#000000', '#FFFFFF', colors[colors.length - 1]];
      div.style.backgroundColor = starColors[colorIndex % starColors.length];
    } else {
      const colorPos = (colorIndex + index) % colors.length;
      div.style.backgroundColor = colors[colorPos];
    }
  });
}

divs.forEach((div, index) => {
  div.addEventListener('mouseenter', () => {
    setBlackWithFade(index);
  });
  div.addEventListener('mouseleave', () => {
    resetColors();
  });
});

setInterval(updateColors, 200);
