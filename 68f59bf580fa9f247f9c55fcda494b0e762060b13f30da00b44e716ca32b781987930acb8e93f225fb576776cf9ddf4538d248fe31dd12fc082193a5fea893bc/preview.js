const details = document.querySelector('#details');
const feedback = document.querySelector('#feedback');

document.querySelector('#open-details').addEventListener('click', () => {
  feedback.textContent = '';
  details.showModal();
});

document.querySelector('#close-details').addEventListener('click', () => details.close());

document.querySelector('#apply').addEventListener('click', () => {
  feedback.textContent = 'デモの操作が完了しました。申し込みは送信されていません。';
});
