export function initClock(timezone = 'Asia/Baghdad'): void {
  const update = () => {
    const el = document.getElementById('baghdad-clock');
    if (!el) return;
    try {
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      el.innerText = formatter.format(new Date());
    } catch {
      el.innerText = new Date().toTimeString().split(' ')[0];
    }
  };
  update();
  setInterval(update, 1000);
}
