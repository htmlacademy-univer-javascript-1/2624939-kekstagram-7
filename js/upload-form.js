import { resetImageEditor } from './image-editor.js';
import { sendData } from './api.js';
import { showUploadMessage } from './upload-message.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const preview = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultPreview = preview.getAttribute('src');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error'
}, false);

let previewUrl;

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

pristine.addValidator(
  hashtagsInput,
  (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag)),
  'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр после решётки',
  3,
  true
);

pristine.addValidator(
  hashtagsInput,
  (value) => getHashtags(value).length <= MAX_HASHTAG_COUNT,
  'Можно указать не больше пяти хэш-тегов',
  2,
  true
);

pristine.addValidator(
  hashtagsInput,
  (value) => {
    const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
    return new Set(hashtags).size === hashtags.length;
  },
  'Хэш-теги не должны повторяться',
  1,
  true
);

pristine.addValidator(
  descriptionInput,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий не должен быть длиннее 140 символов'
);

const resetPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;
  }

  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
};

const closeUploadForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  resetImageEditor();
  resetPreview();
  pristine.reset();
};

function onDocumentKeydown(evt) {
  if (evt.key !== 'Escape' || evt.defaultPrevented || submitButton.disabled || document.querySelector('.error')) {
    return;
  }

  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  evt.preventDefault();
  uploadForm.reset();
}

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    previewUrl = URL.createObjectURL(fileInput.files[0]);
    preview.src = previewUrl;
    effectPreviews.forEach((effectPreview) => {
      effectPreview.style.backgroundImage = `url(${previewUrl})`;
    });

    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
});

uploadForm.addEventListener('reset', closeUploadForm);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || document.querySelector('.error') || !pristine.validate()) {
    return;
  }

  submitButton.disabled = true;
  cancelButton.disabled = true;

  sendData(new FormData(uploadForm))
    .then(() => {
      uploadForm.reset();
      showUploadMessage('success');
    })
    .catch(() => {
      showUploadMessage('error');
    })
    .finally(() => {
      submitButton.disabled = false;
      cancelButton.disabled = false;
    });
});
