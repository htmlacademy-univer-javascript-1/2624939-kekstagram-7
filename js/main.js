import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import './upload-form.js';

const dataError = document.querySelector('.data-error');

getData()
  .then(renderPictures)
  .catch(() => {
    dataError.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать ещё раз.';
    dataError.classList.remove('hidden');
  });
