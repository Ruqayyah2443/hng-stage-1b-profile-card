// const activeTime = document.querySelector('[data-testid="test-user-time"]');

//     function updateTime() {
//       activeTime.textContent = Date.now();
//     }

//     updateTime();
//     setInterval(updateTime, 1000);

document.addEventListener("DOMContentLoaded", () => {
  const activeTime = document.querySelector('[data-testid="test-user-time"]');

  function updateTime() {
    if (activeTime) {
      activeTime.textContent = Date.now();
    }
  }

  updateTime();
  setInterval(updateTime, 1000);
});