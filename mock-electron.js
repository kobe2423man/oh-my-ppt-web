(function () {
  const now = Date.now();
  const ok = (value) => Promise.resolve(value);
  const styles = {
    categories: {
      '内置风格': [
        { id: 'minimal-white', label: '极简白', description: '清爽通用的白色汇报风格', source: 'builtin' },
        { id: 'cyber-neon', label: '赛博霓虹', description: '深色科技感演示风格', source: 'builtin' }
      ]
    },
    defaultStyle: 'minimal-white'
  };
  const modelConfigs = [
    { id: 'demo-openai', name: 'Demo OpenAI Compatible', provider: 'openai', model: 'gpt-5.5', apiKey: 'demo', baseUrl: 'http://127.0.0.1:8080/v1', active: true, createdAt: now, updatedAt: now }
  ];
  const invoke = (channel, payload) => {
    console.log('[mock-electron invoke]', channel, payload || '');
    switch (channel) {
      case 'settings:get': return ok({ storagePath: '', language: 'zh', modelTimeouts: {} });
      case 'settings:listModelConfigs': return ok(modelConfigs);
      case 'settings:validateUploadPrerequisites': return ok({ ready: true, missing: [] });
      case 'settings:save': return ok({ success: true });
      case 'settings:upsertModelConfig': return ok({ success: true, id: payload && payload.id || 'demo-openai' });
      case 'settings:setActiveModelConfig': return ok({ success: true });
      case 'settings:deleteModelConfig': return ok({ success: true });
      case 'settings:verifyApiKey': return ok({ valid: true, message: 'Web demo mock: not verified against real API.' });
      case 'settings:chooseStoragePath': return ok({ path: null });
      case 'session:list': return ok([]);
      case 'session:create': return ok({ sessionId: 'web-demo-session' });
      case 'session:get': return ok({ session: null, messages: [], generatedPages: [] });
      case 'styles:get': return ok(styles);
      case 'styles:list': return ok({ items: styles.categories['内置风格'].map((x) => ({ ...x, category: '内置风格' })) });
      case 'styles:getDetail': return ok({ id: payload || 'minimal-white', label: '极简白', description: 'Web demo mock', aliases: [], styleSkill: 'mock', source: 'builtin', category: '内置风格' });
      case 'preview:load':
      case 'preview:loadPage': return ok('<!doctype html><html><body><section style="font-family:sans-serif;padding:48px"><h1>Oh My PPT Web Demo</h1><p>Renderer deployed; Electron IPC is mocked.</p></section></body></html>');
      default:
        if (String(channel).startsWith('generate:')) return ok({ success: false, error: 'Web demo only: generation requires Electron main process.' });
        return ok(null);
    }
  };
  window.electron = {
    ipcRenderer: { invoke, on: () => {}, once: () => {}, removeListener: () => {}, send: () => {} },
    process: { platform: 'linux' },
    getPathForFile: () => ''
  };
})();
