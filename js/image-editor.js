const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const ORIGINAL_EFFECT = 'none';

const effectSettings = {
  chrome: { filter: 'grayscale', minimum: 0, maximum: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', minimum: 0, maximum: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', minimum: 0, maximum: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', minimum: 0, maximum: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', minimum: 1, maximum: 3, step: 0.1, unit: '' }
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

let currentEffect = ORIGINAL_EFFECT;

const setScale = (scale) => {
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

const setEffect = (effectName) => {
  currentEffect = effectName;
  if (currentEffect === ORIGINAL_EFFECT) {
    effectLevel.classList.add('hidden');
    effectLevelInput.value = '';
    preview.style.filter = '';
    return;
  }

  const effect = effectSettings[currentEffect];
  effectLevel.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.minimum, max: effect.maximum },
    step: effect.step,
    start: effect.maximum
  });
};

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  setEffect(ORIGINAL_EFFECT);
};

noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

sliderElement.noUiSlider.on('update', () => {
  if (currentEffect === ORIGINAL_EFFECT) {
    return;
  }

  const effect = effectSettings[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());
  effectLevelInput.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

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
