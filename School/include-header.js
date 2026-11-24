(async function() {
  const includeScriptUrl = document.currentScript.src;
  const headerPlaceholder = document.querySelector('[data-header-include]');

  if (!headerPlaceholder) {
    console.error('Header include placeholder was not found.');
    return;
  }

  try {
    const response = await fetch(new URL('header.html', includeScriptUrl));
    if (!response.ok) {
      throw new Error(`Header request failed with status ${response.status}`);
    }

    headerPlaceholder.outerHTML = await response.text();

    const mainScript = document.createElement('script');
    mainScript.src = new URL('../assets/js/main.js', includeScriptUrl);
    mainScript.addEventListener('error', () => {
      console.error('Failed to load the main JavaScript file.');
    });
    document.body.append(mainScript);
  } catch (error) {
    console.error('Failed to load the shared header:', error);
    headerPlaceholder.textContent = 'Unable to load site navigation.';
  }
})();
