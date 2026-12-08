const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = () => fetch(`${SERVER_URL}/data`)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось загрузить фотографии');
    }

    return response.json();
  });

const sendData = (body) => fetch(SERVER_URL, {
  method: 'POST',
  body
})
  .then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось отправить фотографию');
    }
  });

export { getData, sendData };
