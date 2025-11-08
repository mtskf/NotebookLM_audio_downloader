chrome.action.onClicked.addListener(async (tab) => {
  // Helper function to wait for a selector (currently unused but kept for future robustness)
  async function waitForSelector(selector, timeout = 30000) {
    return new Promise((resolve, reject) => {
      const start = Date.now();
      function check() {
        const el = document.querySelector(selector);
        if (el) {
          resolve(el);
        } else if (Date.now() - start > timeout) {
          reject(new Error('Timeout waiting for ' + selector));
        } else {
          requestAnimationFrame(check);
        }
      }
      check();
    });
  }

  // Run script in the active tab
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: async () => {
      // const waitForAudioMenus = (targetCount = 3, interval = 3000, timeout = 600000) => {
      //   return new Promise((resolve, reject) => {
      //     const hasEnoughMenus = () => document.querySelectorAll('button[aria-label="もっと見る"]').length >= targetCount;

      //     if (hasEnoughMenus()) {
      //       resolve();
      //       return;
      //     }

      //     const intervalId = setInterval(() => {
      //       if (hasEnoughMenus()) {
      //         clearInterval(intervalId);
      //         clearTimeout(timeoutId);
      //         resolve();
      //       }
      //     }, interval);

      //     const timeoutId = setTimeout(() => {
      //       clearInterval(intervalId);
      //       reject(new Error('Timeout waiting for audio menus'));
      //     }, timeout);
      //   });
      // };

      // Click "ノートブックを新規作成"
      const newBtn = document.querySelector('mat-card.create-new-action-button');
      if (newBtn) newBtn.click();

      // Wait for source dialog and click YouTube
      await new Promise(r => setTimeout(r, 2000));
      const ytSpan = Array.from(document.querySelectorAll('span')).find(el => el.textContent.includes('YouTube'));
      ytSpan?.closest('mat-chip, button')?.click();

      // Paste URL from clipboard
      await new Promise(r => setTimeout(r, 2000));
      const input = document.querySelector('input[aria-required="true"]');
      const text = await navigator.clipboard.readText();
      if (input) {
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }

      // Confirm insert
      const insertBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('挿入'));
      insertBtn?.click();

      // Wait for notebook to load source
      await new Promise(r => setTimeout(r, 10000));

      // Generate Japanese audio summary
      const pencilIcons = document.querySelectorAll('button[data-edit-button-type="1"]');
      if (pencilIcons.length) pencilIcons[0].click();
      await new Promise(r => setTimeout(r, 500));

      // Open language dropdown and select Japanese
      const langSelect = document.querySelector('mat-select');
      langSelect?.click();
      await new Promise(r => setTimeout(r, 200));
      const japaneseOption = Array.from(document.querySelectorAll('mat-option')).find(o => o.textContent.trim() === '日本語');
      japaneseOption?.click();

      // Length: default is fine
      const textArea = document.querySelector('textarea[aria-label="テキスト領域"]');
      if (textArea) {
        textArea.value = 'Generate an educational podcast script optimised for an upper-intermediate (B2) English learner (native Japanese). Explain the source’s main ideas, define key vocabulary and difficult expressions, and highlight versatile expressions for professional and casual use.';
        textArea.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const genBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('生成'));
      genBtn?.click();

      // Wait for first generation
      await new Promise(r => setTimeout(r, 5000));

      // Generate English audio summary
      if (pencilIcons.length) pencilIcons[0].click();
      await new Promise(r => setTimeout(r, 500));

      // Open language dropdown and select English
      const langSelect2 = document.querySelector('mat-select');
      langSelect2?.click();
      await new Promise(r => setTimeout(r, 200));
      const englishOption = Array.from(document.querySelectorAll('mat-option')).find(o => o.textContent.trim() === 'English');
      englishOption?.click();

      // Select long length
      const longBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('長め'));
      longBtn?.click();
      // Input English prompt
      const textArea2 = document.querySelector('textarea[aria-label="テキスト領域"]');
      if (textArea2) {
        textArea2.value = 'Generate an educational English podcast script optimised for an upper-intermediate (B2) English learner. Explain the source’s main ideas in clear English, define key vocabulary and difficult expressions, and highlight versatile expressions for professional and casual use. Add short Japanese notes only when they clarify nuance, culture, polysemy, or false friends; otherwise use English only.';
        textArea2.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const genButtons = Array.from(document.querySelectorAll('button')).filter(el => el.textContent.includes('生成'));
      const genBtn2 = genButtons.at(-1);
      genBtn2?.click();

      // // Wait until both audio menus appear (poll every 1s, timeout after 5 min)
      // try {
      //   await waitForAudioMenus();
      // } catch (err) {
      //   console.error(err);
      //   return;
      // }

      // // Download both audio summaries via the "more" menu if available
      // const moreMenus = Array.from(document.querySelectorAll('button[aria-label="もっと見る"]')).slice(1, 3);
      // moreMenus.forEach(menuBtn => {
      //   menuBtn.click();
      //   setTimeout(() => {
      //     document.body.click(); // Close menu first to avoid overlap
      //     const downloadItem = Array.from(document.querySelectorAll('span')).find(el => el.textContent.includes('ダウンロード'));
      //     downloadItem?.click();
      //   }, 500);
      // });
    }
  });
});
