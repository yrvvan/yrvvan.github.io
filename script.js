const runButton = document.querySelector('#run-demo');
const status = document.querySelector('#run-status');
const steps = [...document.querySelectorAll('.pipeline li')];
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
document.querySelector('#year').textContent = new Date().getFullYear();
runButton.addEventListener('click', async () => {
  runButton.disabled = true;
  runButton.textContent = 'Running…';
  steps.forEach(step => {
    step.classList.add('pending');
    step.querySelector('.step-icon').textContent = '·';
  });
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    step.classList.remove('pending');
    step.classList.add('running');
    step.querySelector('.step-icon').textContent = '↻';
    status.textContent = `Demo step ${i + 1} of 3…`;
    await wait(650);
    step.classList.remove('running');
    step.querySelector('.step-icon').textContent = '✓';
  }
  status.textContent = 'Demo complete. Every step connected.';
  runButton.textContent = 'Run again ↻';
  runButton.disabled = false;
});
