const button = document.getElementById('infoButton');
const info = document.getElementById('info');

button.addEventListener('click', () => {
  info.textContent = [
    `User agent: ${navigator.userAgent}`,
    `Language: ${navigator.language}`,
    `Online: ${navigator.onLine}`
  ].join('\n');
});
