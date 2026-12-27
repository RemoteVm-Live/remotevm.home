// Local SVG icon paths; no external icon font required.
const iconPaths = {"video":"<rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/><path d=\"m16 10 6-4v12l-6-4\"/>","microphone":"<rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/><path d=\"M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8\"/>","microphone-slash":"<path d=\"M9 9v3a3 3 0 0 0 5 2M9 5a3 3 0 0 1 6 0v5M5 10v2a7 7 0 0 0 12 5m2-7v2M12 19v3m-4 0h8M2 2l20 20\"/>","comments":"<path d=\"M21 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 1 1 17-5Z\"/><path d=\"M8 10h8m-8 4h5\"/>","moon":"<path d=\"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>","bars":"<path d=\"M3 6h18M3 12h18M3 18h18\"/>","times":"<path d=\"m6 6 12 12M18 6 6 18\"/>","home":"<path d=\"m2 11 10-8 10 8M5 9v12h14V9M9 21v-8h6v8\"/>","book":"<path d=\"M4 4h13a3 3 0 0 1 3 3v14H7a3 3 0 0 1-3-3Zm0 14a3 3 0 0 1 3-2h13\"/>","book-open":"<path d=\"M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14\"/>","info-circle":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6m0-10v1\"/>","users-cog":"<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M2 19v-2a7 7 0 0 1 11-5\"/><circle cx=\"17\" cy=\"16\" r=\"4\"/><path d=\"M17 10v2m0 8v2m-6-6h2m8 0h2\"/>","eye":"<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eye-slash":"<path d=\"M3 3l18 18M10 5h2c6 0 10 7 10 7a18 18 0 0 1-4 4M6 7a18 18 0 0 0-4 5s4 7 10 7c1 0 2 0 3-1\"/>","chalkboard-teacher":"<path d=\"M8 3h14v13H11M12 7h7m-7 4h5\"/><circle cx=\"5\" cy=\"10\" r=\"2.5\"/><path d=\"M1 21v-3a4 4 0 0 1 8 0v3m0-5 4-4\"/>","sliders":"<path d=\"M3 6h18M3 12h18M3 18h18\"/><circle cx=\"8\" cy=\"6\" r=\"2\" fill=\"currentColor\"/><circle cx=\"16\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"10\" cy=\"18\" r=\"2\" fill=\"currentColor\"/>","box-open":"<path d=\"m3 8 9-5 9 5-9 5Zm0 0v9l9 5 9-5V8m-9 5v9M3 8l-2 4 8 5 3-4m9-5 2 4-8 5-3-4\"/>","play":"<path d=\"m7 4 14 8-14 8Z\" fill=\"currentColor\" stroke=\"none\"/>","expand":"<path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5\"/>","sync":"<path d=\"M20 8a9 9 0 0 0-15-2L2 9m0-6v6h6m-4 7a9 9 0 0 0 15 2l3-3m0 6v-6h-6\"/>","stop":"<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\" fill=\"currentColor\"/>","users":"<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M2 20v-2a7 7 0 0 1 14 0v2m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2\"/>","user-circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"9\" r=\"3\"/><path d=\"M5 19a7 7 0 0 1 14 0\"/>","volume-high":"<path d=\"M3 9h4l5-4v14l-5-4H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14\"/>","chevron-down":"<path d=\"m5 9 7 7 7-7\"/>","chevron-left":"<path d=\"m15 5-7 7 7 7\"/>","chevron-right":"<path d=\"m9 5 7 7-7 7\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3\"/>","arrow-left":"<path d=\"M21 12H3m8-8-8 8 8 8\"/>","graduation-cap":"<path d=\"m2 9 10-5 10 5-10 5Zm4 2v6c4 3 8 3 12 0v-6m4-2v8\"/>","phone":"<path d=\"M6 3 3 6c1 8 7 14 15 15l3-3-5-4-3 3c-3-1-5-3-6-6l3-3Z\"/>","camera":"<path d=\"M3 7h5l2-3h4l2 3h5v13H3Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>","lock":"<rect x=\"4\" y=\"10\" width=\"16\" height=\"12\" rx=\"2\"/><path d=\"M8 10V6a4 4 0 0 1 8 0v4m-4 5v3\"/>","mobile-alt":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M10 18h4\"/>","cloud":"<path d=\"M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11Z\"/>"};
function uiIcon(name, extra = '') {
    const path = iconPaths[name];
    if (!path) return '';
    return `<svg class="ui-icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

// Theme Toggle
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('themeToggle').innerHTML = uiIcon('sun');
}
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    document.getElementById('themeToggle').innerHTML = isLight ? uiIcon('sun') : uiIcon('moon');
});

// Mobile Menu - اصلاح شده و کاملاً ایمن
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const menuOverlay = document.getElementById('menuOverlay');

if (menuToggle && mobileMenu && closeMenuBtn && menuOverlay) {
    const openMenu = () => {
        mobileMenu.classList.add('active');
        menuOverlay.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'بستن منو');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'باز کردن منو');
        document.body.style.overflow = '';
    };

    // باز کردن منو
    menuToggle.addEventListener('click', openMenu);

    // بستن با دکمه X
    closeMenuBtn.addEventListener('click', closeMenu);

    // بستن با کلیک روی overlay
    menuOverlay.addEventListener('click', closeMenu);

    // بستن با ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    // بستن با کلیک روی لینک‌ها
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// Hide Overlay
document.getElementById('overlay')?.classList.add('hidden');

// Scroll Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
});
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

// Features
const features = [
    { icon: 'chalkboard-teacher', title: 'ساخت کلاس مجازی', desc: 'ساخت کلاس با چند کلیک.', url: 'https://class.remotevm.ir' },
    { icon: 'phone', title: 'تماس تصویری', desc: 'شروع تماس ویدیویی با چند کلیک.', url: 'https://call.remotevm.ir' },
    { icon: 'camera', title: 'انتقال تصویر دوربین موبایل', desc: 'دوربین موبایل را بدون نرم‌افزار به وب‌کم بی‌سیم تبدیل کنید.', url: 'https://webcam.remotevm.ir' },
    { icon: 'video', title: 'ویدیو با کیفیت بالا', desc: 'انتقال ویدیو با رزولوشن بالا بدون تاخیر.' },
    { icon: 'microphone', title: 'صدا استریو', desc: 'صدای شفاف و با کیفیت استریو.' },
    { icon: 'users', title: 'ویدیو کنفرانس', desc: 'جلسات گروهی با چندین شرکت‌کننده.' },
    { icon: 'lock', title: 'امنیت بالا', desc: 'رمزنگاری end-to-end برای حفظ حریم خصوصی.' },
    { icon: 'mobile-alt', title: 'سازگار با موبایل', desc: 'پشتیبانی کامل از دستگاه‌های موبایل.' },
    { icon: 'cloud', title: 'ارتباط P2P', desc: 'بدون نیاز به نصب نرم‌افزار.' }
];
const featuresContainer = document.getElementById('featuresContainer');
features.forEach((feature, index) => {
    const card = document.createElement('div');
    card.className = 'feature-card featured-card card-hover scroll-reveal cursor-custom animate-fade-in-up';
    card.style.animationDelay = `${index * 0.1}s`;
    let content = `
        ${uiIcon(feature.icon, 'feature-icon micro-animation')}
        <h3 class="feature-title text-xl font-semibold mb-2">${feature.title}</h3>
        <p class="feature-desc text-l-400">${feature.desc}</p>
    `;
    if (feature.url) {
        content += `<a href="${feature.url}" target="_blank" rel="noopener noreferrer" class="btn-modern mt-4 block w-full text-center">شروع کنید</a>`;
    }
    card.innerHTML = content;
    featuresContainer.appendChild(card);
});

// Toggle Animation
document.querySelectorAll('.toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', (e) => {
        const slider = e.target.nextElementSibling;
        if (slider) slider.style.transform = e.target.checked ? 'translateX(-2px)' : 'translateX(0)';
    });
});

// Micro Interactions
document.querySelectorAll('.micro-animation').forEach(el => {
    el.addEventListener('mouseenter', () => el.style.transform = 'rotate(5deg) scale(1.1)');
    el.addEventListener('mouseleave', () => el.style.transform = 'rotate(0deg) scale(1)');
});

// Call Logic
const VIDEO_SERVER_ORIGIN = 'https://server.online-exam.ir';
const VIDEO_SERVER_BASE_URL = `${VIDEO_SERVER_ORIGIN}/`;
const startCallBtn = document.getElementById('startCallBtn');
const stopCallBtn = document.getElementById('stopCallBtn');
const resetCallBtn = document.getElementById('resetCallBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const muteBtn = document.getElementById('muteBtn');
const qualitySelect = document.getElementById('qualitySelect');
const uiCheckbox = document.getElementById('uiCheckbox');
const stereoCheckbox = document.getElementById('stereoCheckbox');
const codecSelect = document.getElementById('codecSelect');
const bitrateRange = document.getElementById('bitrateRange');
const bitrateValue = document.getElementById('bitrateValue');
const conferenceCheckbox = document.getElementById('conferenceCheckbox');
const selfviewCheckbox = document.getElementById('selfviewCheckbox');
const vdoFrame = document.getElementById('vdoFrame');
const callContainer = document.getElementById('callContainer');
const obsSection = document.getElementById('obsSection');
const obsLink = document.getElementById('obsLink');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const copyMessage = document.getElementById('copyMessage');
const errorMessage = document.getElementById('errorMessage');
const inviteSection = document.getElementById('inviteSection');
const inviteLink = document.getElementById('inviteLink');
const copyInviteBtn = document.getElementById('copyInviteBtn');
const copyInviteMessage = document.getElementById('copyInviteMessage');
const errorInviteMessage = document.getElementById('errorInviteMessage');
const loadingOverlay = document.getElementById('loadingOverlay');
const statusIndicator = document.getElementById('statusIndicator');
const advancedSettingsToggle = document.getElementById('advancedSettingsToggle');
const advancedSettingsPanel = document.getElementById('advancedSettingsPanel');
const videoCallCard = document.getElementById('call');
const audioDeviceSelect = document.getElementById('audioDeviceSelect');
const videoDeviceSelect = document.getElementById('videoDeviceSelect');
bitrateValue.textContent = `${bitrateRange.value} kbps`;
advancedSettingsToggle.addEventListener('click', () => {
    advancedSettingsPanel.classList.toggle('hidden');
    const icon = advancedSettingsToggle.querySelector('.ui-icon');
    icon.style.transform = advancedSettingsPanel.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
});
bitrateRange.addEventListener('input', () => {
    bitrateValue.textContent = `${bitrateRange.value} kbps`;
});

// Device Enumeration
if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
    navigator.mediaDevices.enumerateDevices().then(devices => {
        const audioDevices = devices.filter(device => device.kind === 'audioinput');
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        audioDeviceSelect.innerHTML = '<option value="">دستگاه پیش‌فرض</option>';
        videoDeviceSelect.innerHTML = '<option value="">دوربین پیش‌فرض</option>';
        audioDevices.forEach((device, index) => {
            const option = document.createElement('option');
            option.value = device.deviceId;
            option.text = device.label || `میکروفون ${index + 1}`;
            audioDeviceSelect.appendChild(option);
        });
        videoDevices.forEach((device, index) => {
            const option = document.createElement('option');
            option.value = device.deviceId;
            option.text = device.label || `دوربین ${index + 1}`;
            videoDeviceSelect.appendChild(option);
        });
    }).catch(err => console.warn('مشکل در دسترسی به دستگاه‌های ورودی/خروجی:', err));
}

// Enable/Disable Selfview based on Conference mode
conferenceCheckbox.addEventListener('change', () => {
    selfviewCheckbox.disabled = !conferenceCheckbox.checked;
    if (!conferenceCheckbox.checked) {
        selfviewCheckbox.checked = false;
        const slider = selfviewCheckbox.nextElementSibling;
        if (slider) slider.style.transform = 'translateX(0)';
    }
});

function generateRandomString(length = 10) {
    return Math.random().toString(36).substring(2, length + 2);
}

function getParams(isViewer = false) {
    let params = [];
    if (!isViewer) {
        const quality = qualitySelect.value;
        if (quality) params.push(`quality=${quality}`);
        const audioDevice = audioDeviceSelect.value;
        if (audioDevice) params.push(`audioinput=${audioDevice}`);
        const videoDevice = videoDeviceSelect.value;
        if (videoDevice) params.push(`videoinput=${videoDevice}`);
    }
    const codec = codecSelect.value;
    if (codec) params.push(`codec=${codec}`);
    const bitrate = bitrateRange.value;
    if (bitrate) params.push(`vb=${bitrate}`);
    if (stereoCheckbox.checked) params.push('stereo=1');
    if (uiCheckbox.checked) params.push('cleanoutput=1');
    if (conferenceCheckbox.checked && selfviewCheckbox.checked) params.push('minipreview=1');
    return params.length ? `&${params.join('&')}` : '';
}

function updateUrlParams(baseUrl, newParams) {
    if (!baseUrl) return '';
    try {
        const url = new URL(baseUrl, VIDEO_SERVER_BASE_URL);
        const searchParams = new URLSearchParams(url.search);
        for (const key of Array.from(searchParams.keys())) {
            if (key !== 'room' && key !== 'push' && key !== 'view' && key !== 'scene') {
                searchParams.delete(key);
            }
        }
        if (newParams) {
            const newSearchParams = new URLSearchParams(newParams.replace(/^&/, ''));
            for (const [key, value] of newSearchParams) {
                searchParams.set(key, value);
            }
        }
        url.search = searchParams.toString();
        return url.toString();
    } catch (error) {
        console.error('خطا در بروزرسانی پارامترهای URL:', error);
        return baseUrl;
    }
}

let currentID = '';
let isConference = false;
let baseObsUrl = '';
let baseInviteUrl = '';
let baseIframeUrl = '';
let isIframeLoaded = false;
let isMuted = false;
let connectionState = {
    iframeLoaded: false,
    roomJoined: false,
    sessionReady: false,
    connectionFailed: false
};
let connectionTimers = { iframe: null, room: null };
let connectionAttempt = 0;
let iframeLoadHandler = null;
let iframeErrorHandler = null;
const connectedViewerPeers = new Set();
let viewerStatusTimer = null;

function setViewerConnectionStatus(state) {
    const status = document.getElementById('viewerConnectionStatus');
    const label = document.getElementById('viewerConnectionLabel');
    if (!status || !label) return;
    status.classList.remove('is-unknown', 'is-connected', 'is-disconnected');
    status.classList.add(`is-${state}`);
    const labels = {
        unknown: 'Checking connection…',
        connected: 'Connected',
        disconnected: 'No viewers connected'
    };
    label.textContent = labels[state] || labels.unknown;
}

function clearViewerStatusTimer() {
    if (viewerStatusTimer) clearTimeout(viewerStatusTimer);
    viewerStatusTimer = null;
}

function updateViewerConnectionStatus() {
    clearViewerStatusTimer();
    setViewerConnectionStatus(connectedViewerPeers.size > 0 ? 'connected' : 'disconnected');
}

function resetViewerConnectionStatus() {
    clearViewerStatusTimer();
    connectedViewerPeers.clear();
    setViewerConnectionStatus('unknown');
}

function markSessionReady(message) {
    if (connectionState.connectionFailed) return;
    connectionState.sessionReady = true;
    if (connectionTimers.room) clearTimeout(connectionTimers.room);
    connectionTimers.room = null;
    loadingOverlay.classList.add('hidden');
    errorMessage.classList.add('hidden');
    statusIndicator.classList.remove('status-inactive');
    statusIndicator.classList.add('status-active');
    setLoadingStatus(message);
    console.info('[RemoteVM call] SESSION_READY', connectionState);
}

function clearConnectionTimers() {
    Object.values(connectionTimers).forEach(timer => {
        if (timer) clearTimeout(timer);
    });
    connectionTimers = { iframe: null, room: null };
}

function setLoadingStatus(message) {
    const status = document.getElementById('loadingStatus');
    if (status) status.textContent = message;
}

function setConnectionFailure(code, message) {
    if (connectionState.connectionFailed) return;
    connectionState.connectionFailed = true;
    clearConnectionTimers();
    loadingOverlay.classList.add('hidden');
    statusIndicator.classList.remove('status-active');
    statusIndicator.classList.add('status-inactive');
    errorMessage.textContent = `${message} [${code}] برای تلاش مجدد «ریست اتصال» را انتخاب کنید.`;
    errorMessage.classList.remove('hidden');
    console.error('[RemoteVM call]', code, message, connectionState);
}


function injectMobileVdoStyles() {
    // VDO.Ninja's IFrame API supports the { style: CSS } postMessage command.
    // Keep the CSS media-query based so rotation and viewport changes are handled
    // inside the iframe without reloading the session.
    const mobileStyles = `
        @media (max-width: 768px) {
            html {
                zoom: 0.88 !important;
            }
        }

        @media (max-width: 768px) and (orientation: landscape) {
            html {
                zoom: 0.78 !important;
            }
        }
    `;

    try {
        if (vdoFrame.contentWindow) {
            vdoFrame.contentWindow.postMessage(
                { style: mobileStyles },
                VIDEO_SERVER_ORIGIN
            );
        }
    } catch (error) {
        // Styling is progressive enhancement; never interrupt call setup.
        console.warn('[RemoteVM call] Mobile iframe styling could not be applied:', error);
    }
}

function setupIframeLoadHandler() {
    const attempt = ++connectionAttempt;
    clearConnectionTimers();
    resetViewerConnectionStatus();
    connectionState = { iframeLoaded: false, roomJoined: false, sessionReady: false, connectionFailed: false };
    isIframeLoaded = false;
    loadingOverlay.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    setLoadingStatus('در حال بارگذاری سرویس تماس…');
    statusIndicator.classList.remove('status-active');
    statusIndicator.classList.add('status-inactive');

    // Use dedicated event listeners instead of the iframe onload/onerror
    // properties so another script cannot replace the lifecycle handlers.
    if (iframeLoadHandler) vdoFrame.removeEventListener('load', iframeLoadHandler);
    if (iframeErrorHandler) vdoFrame.removeEventListener('error', iframeErrorHandler);

    iframeLoadHandler = function () {
        if (attempt !== connectionAttempt) return;
        iframeLoadHandler = null;
        isIframeLoaded = true;
        connectionState.iframeLoaded = true;
        injectMobileVdoStyles();
        if (connectionTimers.iframe) clearTimeout(connectionTimers.iframe);
        connectionTimers.iframe = null;

        if (isConference) {
            setLoadingStatus('سرویس بارگذاری شد؛ در حال ورود به اتاق…');
            if (!connectionState.roomJoined) {
                connectionTimers.room = setTimeout(() => {
                    if (attempt === connectionAttempt && !connectionState.roomJoined) {
                        setConnectionFailure('ROOM_JOIN_TIMEOUT', 'ورود به اتاق در زمان مقرر تأیید نشد.');
                    }
                }, 30000);
            }
        } else {
            markSessionReady('استودیو بارگذاری شد؛ در انتظار اتصال بیننده…');
        }

        // Viewer presence is tracked separately and never gates iframe readiness.
        viewerStatusTimer = setTimeout(() => {
            if (attempt === connectionAttempt && connectedViewerPeers.size === 0) {
                setViewerConnectionStatus('disconnected');
            }
        }, 2500);
    };

    iframeErrorHandler = function () {
        if (attempt !== connectionAttempt) return;
        iframeErrorHandler = null;
        setViewerConnectionStatus('unknown');
        setConnectionFailure('IFRAME_LOAD_ERROR', 'بارگذاری سند استودیو با خطا مواجه شد.');
    };

    vdoFrame.addEventListener('load', iframeLoadHandler, { once: true });
    vdoFrame.addEventListener('error', iframeErrorHandler, { once: true });

    connectionTimers.iframe = setTimeout(() => {
        if (attempt === connectionAttempt && !connectionState.iframeLoaded) {
            setViewerConnectionStatus('unknown');
            setConnectionFailure('IFRAME_LOAD_TIMEOUT', 'بارگذاری iframe استودیو در مهلت تعیین‌شده تکمیل نشد.');
        }
    }, 20000);
}

function updateCallLinks(changedElement, isStart = false) {
    if (!currentID) return;
    const isConferenceChange = changedElement === conferenceCheckbox;
    const newIsConference = conferenceCheckbox.checked;
    if ((isConferenceChange && newIsConference !== isConference) || isStart) {
        isConference = newIsConference;
        if (isConference) {
            baseIframeUrl = `${VIDEO_SERVER_BASE_URL}?room=${currentID}`;
            baseObsUrl = `${VIDEO_SERVER_BASE_URL}?room=${currentID}&scene=0`;
            baseInviteUrl = `${VIDEO_SERVER_BASE_URL}?room=${currentID}`;
            inviteSection.classList.remove('hidden');
        } else {
            baseIframeUrl = `${VIDEO_SERVER_BASE_URL}?push=${currentID}`;
            baseObsUrl = `${VIDEO_SERVER_BASE_URL}?view=${currentID}`;
            baseInviteUrl = '';
            inviteSection.classList.add('hidden');
            selfviewCheckbox.checked = false;
            const slider = selfviewCheckbox.nextElementSibling;
            if (slider) slider.style.transform = 'translateX(0)';
        }
        loadingOverlay.classList.remove('hidden');
        setupIframeLoadHandler();
        vdoFrame.src = updateUrlParams(baseIframeUrl, getParams());
        isMuted = false;
        muteBtn.innerHTML = uiIcon('microphone') + ' بی‌صدا';
    }
    obsLink.value = updateUrlParams(baseObsUrl, getParams(true));
    if (isConference) {
        inviteLink.value = updateUrlParams(baseInviteUrl, getParams());
    }
}

startCallBtn.addEventListener('click', () => {
    try {
        currentID = generateRandomString();
        baseObsUrl = '';
        baseInviteUrl = '';
        baseIframeUrl = '';
        callContainer.classList.remove('hidden');
        loadingOverlay.classList.remove('hidden');
        obsSection.classList.remove('hidden');
        document.getElementById('viewerConnectionStatus')?.classList.remove('hidden');
        updateCallLinks(startCallBtn, true);
        startCallBtn.classList.add('hidden');
        stopCallBtn.classList.remove('hidden');
        resetCallBtn.classList.remove('hidden');
        fullscreenBtn.classList.remove('hidden');
        muteBtn.classList.remove('hidden');
        statusIndicator.classList.remove('status-active');
        statusIndicator.classList.add('status-inactive');
        errorMessage.classList.add('hidden');
        videoCallCard.classList.add('active');
    } catch (error) {
        console.error('خطا در شروع تماس:', error);
        errorMessage.textContent = 'خطا در شروع تماس. لطفاً دوباره تلاش کنید.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
    }
});

stopCallBtn.addEventListener('click', () => {
    try {
        clearConnectionTimers();
        clearViewerStatusTimer();
        connectedViewerPeers.clear();
        connectionAttempt++;
        if (iframeLoadHandler) vdoFrame.removeEventListener('load', iframeLoadHandler);
        if (iframeErrorHandler) vdoFrame.removeEventListener('error', iframeErrorHandler);
        iframeLoadHandler = null;
        iframeErrorHandler = null;
        vdoFrame.src = '';
        obsLink.value = '';
        inviteLink.value = '';
        loadingOverlay.classList.add('hidden');
        callContainer.classList.add('hidden');
        obsSection.classList.add('hidden');
        document.getElementById('viewerConnectionStatus')?.classList.add('hidden');
        setViewerConnectionStatus('unknown');
        inviteSection.classList.add('hidden');
        startCallBtn.classList.remove('hidden');
        stopCallBtn.classList.add('hidden');
        resetCallBtn.classList.add('hidden');
        fullscreenBtn.classList.add('hidden');
        muteBtn.classList.add('hidden');
        statusIndicator.classList.add('status-inactive');
        statusIndicator.classList.remove('status-active');
        videoCallCard.classList.remove('active');
        currentID = '';
        baseObsUrl = '';
        baseInviteUrl = '';
        baseIframeUrl = '';
        isIframeLoaded = false;
        connectionState = {
            iframeLoaded: false, roomJoined: false, sessionReady: false, connectionFailed: false
        };
        isMuted = false;
        selfviewCheckbox.checked = false;
        selfviewCheckbox.disabled = true;
        const slider = selfviewCheckbox.nextElementSibling;
        if (slider) slider.style.transform = 'translateX(0)';
    } catch (error) {
        console.error('خطا در توقف تماس:', error);
    }
});

resetCallBtn.addEventListener('click', () => {
    if (!currentID || !baseIframeUrl) return;
    try {
        loadingOverlay.classList.remove('hidden');
        isIframeLoaded = false;
        setupIframeLoadHandler();
        vdoFrame.src = updateUrlParams(baseIframeUrl, getParams());
        updateCallLinks(resetCallBtn);
        isMuted = false;
        muteBtn.innerHTML = uiIcon('microphone') + ' بی‌صدا';
    } catch (error) {
        console.error('خطا در بازنشانی تماس:', error);
        errorMessage.textContent = 'خطا در بازنشانی تماس. لطفاً دوباره تلاش کنید.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
    }
});

fullscreenBtn.addEventListener('click', () => {
    try {
        if (vdoFrame.requestFullscreen) {
            vdoFrame.requestFullscreen();
        } else if (vdoFrame.mozRequestFullScreen) {
            vdoFrame.mozRequestFullScreen();
        } else if (vdoFrame.webkitRequestFullscreen) {
            vdoFrame.webkitRequestFullscreen();
        } else if (vdoFrame.msRequestFullscreen) {
            vdoFrame.msRequestFullscreen();
        }
    } catch (error) {
        console.error('خطا در ورود به حالت تمام‌صفحه:', error);
        errorMessage.textContent = 'خطا در نمایش تمام‌صفحه.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
    }
});

muteBtn.addEventListener('click', () => {
    if (!connectionState.sessionReady) {
        errorMessage.textContent = 'تا زمان آماده شدن استودیو امکان تغییر میکروفون وجود ندارد.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
        return;
    }
    try {
        isMuted = !isMuted;
        muteBtn.innerHTML = isMuted ? uiIcon('microphone-slash') + ' باصدا' : uiIcon('microphone') + ' بی‌صدا';
        vdoFrame.contentWindow.postMessage({ mute: isMuted }, VIDEO_SERVER_ORIGIN);
    } catch (err) {
        console.error('خطا در تغییر وضعیت بی‌صدا:', err);
        errorMessage.textContent = 'خطا در تغییر وضعیت میکروفون.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
    }
});

copyLinkBtn.addEventListener('click', () => {
    if (!obsLink.value) return;
    try {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(obsLink.value).then(() => {
                copyMessage.textContent = 'لینک با موفقیت کپی شد!';
                copyMessage.classList.remove('hidden');
                setTimeout(() => copyMessage.classList.add('hidden'), 3000);
            }).catch(err => {
                console.error('خطا در کپی لینک:', err);
                obsLink.select();
                document.execCommand('copy');
                copyMessage.textContent = 'لینک کپی شد!';
                copyMessage.classList.remove('hidden');
                setTimeout(() => copyMessage.classList.add('hidden'), 3000);
            });
        } else {
            obsLink.select();
            document.execCommand('copy');
            copyMessage.textContent = 'لینک کپی شد!';
            copyMessage.classList.remove('hidden');
            setTimeout(() => copyMessage.classList.add('hidden'), 3000);
        }
    } catch (err) {
        console.error('خطا در کپی لینک:', err);
        errorMessage.textContent = 'خطا در کپی لینک.';
        errorMessage.classList.remove('hidden');
        setTimeout(() => errorMessage.classList.add('hidden'), 3000);
    }
});

copyInviteBtn.addEventListener('click', () => {
    if (!inviteLink.value) return;
    try {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(inviteLink.value).then(() => {
                copyInviteMessage.textContent = 'لینک دعوت با موفقیت کپی شد!';
                copyInviteMessage.classList.remove('hidden');
                setTimeout(() => copyInviteMessage.classList.add('hidden'), 3000);
            }).catch(err => {
                console.error('خطا در کپی لینک دعوت:', err);
                inviteLink.select();
                document.execCommand('copy');
                copyInviteMessage.textContent = 'لینک دعوت کپی شد!';
                copyInviteMessage.classList.remove('hidden');
                setTimeout(() => copyInviteMessage.classList.add('hidden'), 3000);
            });
        } else {
            inviteLink.select();
            document.execCommand('copy');
            copyInviteMessage.textContent = 'لینک دعوت کپی شد!';
            copyInviteMessage.classList.remove('hidden');
            setTimeout(() => copyInviteMessage.classList.add('hidden'), 3000);
        }
    } catch (err) {
        console.error('خطا در کپی لینک دعوت:', err);
        errorInviteMessage.textContent = 'خطا در کپی لینک دعوت.';
        errorInviteMessage.classList.remove('hidden');
        setTimeout(() => errorInviteMessage.classList.add('hidden'), 3000);
    }
});

[qualitySelect, codecSelect, bitrateRange, stereoCheckbox, uiCheckbox, conferenceCheckbox, selfviewCheckbox, audioDeviceSelect, videoDeviceSelect].forEach(element => {
    element.addEventListener('change', () => updateCallLinks(element));
});

window.addEventListener('message', (event) => {
    if (!vdoFrame || event.source !== vdoFrame.contentWindow) return;
    if (event.origin !== VIDEO_SERVER_ORIGIN) return;
    try {
        const data = event.data;
        if (!data || typeof data !== 'object') return;
        if (typeof data.action === 'string') {
            switch (data.action) {
                case 'joining-room':
                    setLoadingStatus('در حال ورود به اتاق…');
                    break;
                case 'guest-connected':
                case 'director-connected':
                    connectionState.roomJoined = true;
                    markSessionReady('ورود به اتاق تأیید شد؛ استودیو آماده است.');
                    break;
                case 'push-connection':
                    // The local iframe is the publisher (?push=...). Track
                    // its outgoing peer links to know whether a viewer is connected.
                    if (typeof data.value === 'boolean') {
                        const peerId = data.UUID || data.streamID || 'unknown-peer';
                        if (data.value) connectedViewerPeers.add(peerId);
                        else connectedViewerPeers.delete(peerId);
                        updateViewerConnectionStatus();
                    }
                    break;
            }
        }
        if (typeof data.isMuted === 'boolean') {
            isMuted = data.isMuted;
            muteBtn.innerHTML = isMuted
                ? uiIcon('microphone-slash') + ' باصدا'
                : uiIcon('microphone') + ' بی‌صدا';
        }
    } catch (error) {
        console.error('خطا در پردازش پیام از iframe:', error);
    }
});

// Initial status
statusIndicator.classList.add('status-inactive');

// Homepage product carousel controls: manual interaction only, with no autoplay.
(() => {
    const track = document.getElementById('homeProductsTrack');
    if (!track) return;
    const scrollTrack = (direction) => {
        const card = track.querySelector('.home-product-card');
        const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
        track.scrollBy({
            left: direction === 'next' ? -step : step,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    };
    const previous = document.querySelector('[data-home-products-prev]');
    const next = document.querySelector('[data-home-products-next]');
    if (previous) previous.addEventListener('click', () => scrollTrack('previous'));
    if (next) next.addEventListener('click', () => scrollTrack('next'));
})();
