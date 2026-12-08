const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  });

  document.body.append(message);
  document.addEventListener('keydown', onMessageKeydown);
  button.focus();
};

export { showUploadMessage };
