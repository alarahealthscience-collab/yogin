(function festivalDecoratorBootstrap() {
  var scriptTag = document.currentScript;
  if (!scriptTag) return;

  var settings = {
    enabled: scriptTag.dataset.festivalEnabled === 'true',
    theme: scriptTag.dataset.festivalTheme || 'valentine',
    lowPerformanceMode: scriptTag.dataset.festivalLowPerformance === 'true',
    announcementText: scriptTag.dataset.festivalAnnouncement || '',
    accentColor: scriptTag.dataset.festivalAccentColor || '',
    scheduleStart: scriptTag.dataset.festivalScheduleStart || '',
    scheduleEnd: scriptTag.dataset.festivalScheduleEnd || '',
    showBanner: scriptTag.dataset.festivalShowBanner === 'true',
    showOverlay: scriptTag.dataset.festivalShowOverlay === 'true'
  };

  if (!settings.enabled) return;
  if (!isWithinSchedule(settings.scheduleStart, settings.scheduleEnd)) return;

  var root = document.documentElement;
  var body = document.body;
  if (!body) return;

  root.classList.add('festival-decorator-active', 'festival-theme-' + normalizeTheme(settings.theme));
  if (settings.lowPerformanceMode) {
    root.classList.add('festival-low-performance');
  }

  applyAccentColor(root, settings.accentColor);

  if (settings.showBanner) {
    mountBanner(body, settings.theme, settings.announcementText);
  }

  if (settings.showOverlay && !settings.lowPerformanceMode) {
    mountOverlay(body, settings.theme);
  }

  function isWithinSchedule(startRaw, endRaw) {
    var now = new Date();
    var hasStart = !!startRaw;
    var hasEnd = !!endRaw;

    if (!hasStart && !hasEnd) return true;

    if (hasStart) {
      var startDate = new Date(startRaw);
      if (!isValidDate(startDate)) return true;
      if (now < startDate) return false;
    }

    if (hasEnd) {
      var endDate = new Date(endRaw);
      if (!isValidDate(endDate)) return true;
      if (now > endDate) return false;
    }

    return true;
  }

  function isValidDate(date) {
    return date instanceof Date && !Number.isNaN(date.getTime());
  }

  function normalizeTheme(theme) {
    var allowed = ['valentine', 'holi', 'diwali', 'christmas', 'new_year', 'independence_india'];
    return allowed.indexOf(theme) > -1 ? theme : 'valentine';
  }

  function applyAccentColor(target, color) {
    if (!color) return;
    target.style.setProperty('--festival-accent', color);
  }

  function mountBanner(target, theme, message) {
    if (document.querySelector('.festival-banner')) return;

    var banner = document.createElement('aside');
    banner.className = 'festival-banner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');

    var fallbackMessages = {
      valentine: 'Happy Valentine\'s Day',
      holi: 'Happy Holi',
      diwali: 'Happy Diwali',
      christmas: 'Merry Christmas',
      new_year: 'Happy New Year',
      independence_india: 'Happy Independence Day'
    };

    var emojiMap = {
      valentine: '💝',
      holi: '🎨',
      diwali: '🪔',
      christmas: '❄️',
      new_year: '🎉',
      independence_india: '🇮🇳'
    };

    var safeTheme = normalizeTheme(theme);
    var text = (message || fallbackMessages[safeTheme]).trim();
    banner.textContent = emojiMap[safeTheme] + ' ' + text;
    target.prepend(banner);
  }

  function mountOverlay(target, theme) {
    if (document.querySelector('.festival-overlay')) return;

    var overlay = document.createElement('div');
    overlay.className = 'festival-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    var safeTheme = normalizeTheme(theme);
    var particleCount = safeTheme === 'holi' ? 10 : 14;

    for (var i = 0; i < particleCount; i++) {
      var particle = document.createElement('span');
      particle.className = 'festival-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 5 + 's';
      particle.style.animationDuration = 4 + Math.random() * 5 + 's';
      particle.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
      overlay.appendChild(particle);
    }

    target.appendChild(overlay);
  }
})();
