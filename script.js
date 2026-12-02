const validators = {
  string: (val) => typeof val === 'string' && val.trim().length > 0,
  number: (val) => /^\d+$/.test(val)
};

const params = {
  "placeName": "string",
  "placeId": "number",
  "universeId": "number"
};

const okView = `
  <div class="center">
    <h1>Redirecting you to <span id="target-name"></span></h1>
    <p class="subtext">If nothing shows up, <a id="fallback-link" href="#">click this</a></p>
  </div>`;

function isMobileDevice() {
  if (navigator.userAgentData?.mobile) {
    return true;
  }

  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  if (mobileRegex.test(navigator.userAgent)) {
    return true;
  }

  if (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) {
    return true;
  }

  return false;
}

if (isMobileDevice()) {
  window.location.replace("/unsupported");
} else {
  const urlParams = new URLSearchParams(window.location.search);

  if (!Object.entries(params).every(([key, type]) => {
    const value = urlParams.get(key);
    return validators[type](value);
  })) {
    window.location.replace("/400");
  } else {
    const placeName = urlParams.get('placeName');
    const placeId = urlParams.get('placeId');
    const universeId = urlParams.get('universeId');

    const deepLink = `roblox-studio:1+launchmode:edit+task:EditPlace+placeId:${placeId}+universeId:${universeId}`;

    document.body.innerHTML = okView;
    document.getElementById('target-name').textContent = placeName;
    document.getElementById('fallback-link').href = deepLink;

    window.location.replace(deepLink);
  }
}
