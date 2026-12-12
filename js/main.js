import { getData } from './api.js';
import { initFilters } from './filters.js';
import { renderPictures } from './pictures.js';
import './upload-form.js';

const DATA_ERROR_MESSAGE = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать ещё раз.';

const picturesContainer = document.querySelector('.pictures');

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    const dataError = document.createElement('p');
    dataError.classList.add('data-error');
    dataError.setAttribute('role', 'alert');
    dataError.textContent = DATA_ERROR_MESSAGE;
    picturesContainer.before(dataError);
  });
