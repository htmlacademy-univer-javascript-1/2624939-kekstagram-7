const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const uploadForm = document.querySelector('.img-upload__form');
const preview = uploadForm.querySelector('.img-upload__preview img');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const scaleSmaller = uploadForm.querySelector('.scale__control--smaller');
const scaleBigger = uploadForm.querySelector('.scale__control--bigger');
const effectsList = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = effectLevel.querySelector('.effect-level__value');
const sliderElement = effectLevel.querySelector('.effect-level__slider');

let currentEffect = 'none';

const setScale = (scale) => {
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

sliderElement.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());
  effectLevelInput.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const setEffect = (effectName) => {
  currentEffect = effectName;
  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    effectLevelInput.value = '';
    preview.style.filter = '';
    return;
  }

  const effect = EFFECTS[currentEffect];
  effectLevel.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max
  });
};

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  setEffect('none');
};

scaleSmaller.addEventListener('click', () => {
  const scale = parseInt(scaleInput.value, 10);
  if (scale > MIN_SCALE) {
    setScale(scale - SCALE_STEP);
  }
});

scaleBigger.addEventListener('click', () => {
  const scale = parseInt(scaleInput.value, 10);
  if (scale < MAX_SCALE) {
    setScale(scale + SCALE_STEP);
  }
});

effectsList.addEventListener('change', (evt) => {
  setEffect(evt.target.value);
});

export { resetImageEditor };
