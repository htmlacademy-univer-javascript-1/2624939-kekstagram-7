import { renderPictures } from './pictures.js';
import { debounce, getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const buttons = filters.querySelectorAll('.img-filters__button');

const getRandomPhotos = (photos) => {
  const availablePhotos = photos.slice();
  const randomPhotos = [];

  while (randomPhotos.length < RANDOM_PHOTO_COUNT && availablePhotos.length > 0) {
    const index = getRandomInteger(0, availablePhotos.length - 1);
    randomPhotos.push(availablePhotos[index]);
    availablePhotos.splice(index, 1);
  }

  return randomPhotos;
};

const compareByComments = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const initFilters = (photos) => {
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);

  const updatePictures = debounce(() => {
    if (activeButton.id === 'filter-random') {
      renderPictures(getRandomPhotos(photos));
    } else if (activeButton.id === 'filter-discussed') {
      renderPictures(photos.slice().sort(compareByComments));
    } else {
      renderPictures(photos);
    }
  }, RERENDER_DELAY);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      activeButton.classList.remove(ACTIVE_CLASS);
      activeButton = button;
      activeButton.classList.add(ACTIVE_CLASS);
      updatePictures();
    });
  });

  filters.classList.remove('img-filters--inactive');
};

export { initFilters };
