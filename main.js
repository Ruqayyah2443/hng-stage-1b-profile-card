const activeTime = document.querySelector('[data-testid="test-user-time"]');

    function updateTime() {
      activeTime.textContent = Date.now();
    }

    updateTime();
    setInterval(updateTime, 1000);