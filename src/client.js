window.__ModuleLoader__.load({
  id: 'dsh-claude-code-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const CSS = __CSS__;
    const TOKEN_OVERRIDES = __TOKEN_OVERRIDES__;
    const DEV_DIAGNOSTICS = __DEV_DIAGNOSTICS__;
    const CLAUDE_SPARK = __CLAUDE_SPARK__;
    const PROFILE_NAME = __CLAUDE_PROFILE_NAME__;
    const SKIN_NS = 'claude-code-skin';
    const SKIN_LOCALE = {
      zh: {
        'panel.search': '搜索',
        'panel.projects': '项目',
        'panel.library': '您的资料库',
        'panel.explore': '探索',
        'newSession.label': '新建会话',
        'newSession.chatLabel': '新建',
        'topbar.newSession': '新建会话',
        'sidebar.pinned': '已置顶',
        'sidebar.recent': '最近使用',
        'sidebar.recentSearch': '搜索最近使用的会话',
        'sidebar.recentEmpty': '还没有最近使用的会话',
        'sidebar.viewAll': '查看全部',
        'greeting.weekday.0': '周日快乐',
        'greeting.weekday.1': '周一快乐',
        'greeting.weekday.2': '周二快乐',
        'greeting.weekday.3': '周三快乐',
        'greeting.weekday.4': '周四快乐',
        'greeting.weekday.5': '周五快乐',
        'greeting.weekday.6': '周六快乐',
        'greeting.night': '您好，夜猫子',
        'greeting.earlyMorning': '早安',
        'greeting.noon': '中午好',
        'greeting.afternoon': '下午好',
        'greeting.evening': '晚上好',
        'greeting.code.lateNight': '凌晨还在写代码，注意休息',
        'greeting.code.earlyMorning': '早安，开始今天的构建',
        'greeting.code.morning': '上午好，今天交付什么功能',
        'greeting.code.weekend': '周末愉快，写点有趣的代码',
        'greeting.code.noon': '中午好，午间来点新灵感',
        'greeting.code.afternoon': '下午好，继续推进代码',
        'greeting.code.evening': '晚上好，今晚交付点什么',
        'greeting.code.night': '夜深了，专注编码',
        'greeting.workspace.lateNight': '凌晨了，还在打磨 {workspace}',
        'greeting.workspace.earlyMorning': '早安，开启 {workspace} 的新一天',
        'greeting.workspace.morning': '上午好，推进 {workspace} 的构建',
        'greeting.workspace.noon': '中午好，给 {workspace} 加点灵感',
        'greeting.workspace.afternoon': '下午好，继续完善 {workspace}',
        'greeting.workspace.evening': '晚上好，今晚打磨 {workspace}',
        'greeting.workspace.night': '夜深了，专注构建 {workspace}',
        'clawd.label': 'Clawd',
        'clawd.action': '单击跳跃 · 双击切动作/拿笔记本 · 拖高跳伞',
        'clawd.state.idle': '空闲',
        'clawd.state.walking': '散步中',
        'clawd.state.thinking': '思考中',
        'clawd.state.working': '拿笔记本工作中',
        'clawd.state.waiting': '等待确认',
        'clawd.state.asleep': '睡着了',
        'clawd.state.error': '出错了',
        'clawd.state.interact': '开心跳起',
        'clawd.state.dragging': '被拎起来了',
        'clawd.state.falling': '下落中',
        'clawd.state.parachute': '降落伞滑翔中',
        'clawd.state.laptop': '拿笔记本敲代码',
        'clawd.state.desktop': '复古电脑办公',
        'clawd.state.hula': '转呼啦圈',
        'clawd.state.wave': '招手打招呼',
        'clawd.state.dance': '开心跳舞',
        'placeholder.hero': '今天我能为您做些什么？',
        'placeholder.code': '描述要构建的功能、修复的问题或重构的思路…',
        'search.title': '搜索',
        'search.placeholder': '搜索您的会话…',
        'search.empty': '没有找到匹配的会话',
        'projects.title': '项目',
        'projects.empty': '还没有项目',
        'projects.sessions': '{count} 个会话',
        'library.title': '您的资料库',
        'library.pinned': '已置顶',
        'library.recent': '最近使用',
        'library.empty': '还没有会话',
        'explore.title': '探索',
        'explore.subtitle': '发现 DSH 的能力',
        'explore.empty': '暂无可发现的 DSH 面板',
        'explore.default': '打开 DSH 面板',
        'explore.plugins': '安装和管理 DSH 插件',
        'explore.schedules': '按计划运行的自动化任务',
        'explore.context': '查看会话的上下文洞察',
        'explore.code': '查看改动并进行代码评审',
        'topbar.menu': '打开导航菜单',
        'topbar.sidebar': '切换侧边栏',
        'topbar.back': '后退',
        'topbar.forward': '前进',
        'topbar.chat': '对话',
        'topbar.search': '搜索',
        'topbar.code': '代码',
        'topbar.panels': '导航面板',
        'topbar.empty': '暂无导航面板',
      },
      en: {
        'panel.search': 'Search',
        'panel.projects': 'Projects',
        'panel.library': 'Library',
        'panel.explore': 'Explore',
        'newSession.label': 'New conversation',
        'newSession.chatLabel': 'New chat',
        'topbar.newSession': 'New session',
        'sidebar.pinned': 'Pinned',
        'sidebar.recent': 'Recent',
        'sidebar.recentSearch': 'Search recent sessions',
        'sidebar.recentEmpty': 'No recent sessions yet',
        'sidebar.viewAll': 'View all',
        'greeting.weekday.0': 'Happy Sunday',
        'greeting.weekday.1': 'Happy Monday',
        'greeting.weekday.2': 'Happy Tuesday',
        'greeting.weekday.3': 'Happy Wednesday',
        'greeting.weekday.4': 'Happy Thursday',
        'greeting.weekday.5': 'Happy Friday',
        'greeting.weekday.6': 'Happy Saturday',
        'greeting.night': 'Hello, night owl',
        'greeting.earlyMorning': 'Good morning',
        'greeting.noon': 'Good midday',
        'greeting.afternoon': 'Good afternoon',
        'greeting.evening': 'Good evening',
        'greeting.code.lateNight': 'Burning the midnight oil',
        'greeting.code.earlyMorning': 'Good morning — ready to build',
        'greeting.code.morning': 'What are we shipping today',
        'greeting.code.weekend': 'Happy weekend — ready to build',
        'greeting.code.noon': 'Midday coding flow',
        'greeting.code.afternoon': 'Back in the flow',
        'greeting.code.evening': 'Shipping tonight',
        'greeting.code.night': 'Late-night coding',
        'greeting.workspace.lateNight': 'Midnight work on {workspace}',
        'greeting.workspace.earlyMorning': 'Morning — building {workspace}',
        'greeting.workspace.morning': 'Shipping {workspace} this morning',
        'greeting.workspace.noon': 'Midday flow on {workspace}',
        'greeting.workspace.afternoon': 'Afternoon sprint on {workspace}',
        'greeting.workspace.evening': 'Evening polish on {workspace}',
        'greeting.workspace.night': 'Late-night coding on {workspace}',
        'clawd.label': 'Clawd',
        'clawd.action': 'Click jump · Double-click action/laptop · Drag high to parachute',
        'clawd.state.idle': 'Idle',
        'clawd.state.walking': 'Strolling',
        'clawd.state.thinking': 'Thinking',
        'clawd.state.working': 'Coding on laptop',
        'clawd.state.waiting': 'Waiting',
        'clawd.state.asleep': 'Sleeping',
        'clawd.state.error': 'Error',
        'clawd.state.interact': 'Jumping',
        'clawd.state.dragging': 'Picked up',
        'clawd.state.falling': 'Dropping',
        'clawd.state.parachute': 'Parachuting',
        'clawd.state.laptop': 'Laptop mode',
        'clawd.state.desktop': 'Retro desktop',
        'clawd.state.hula': 'Hula dance',
        'clawd.state.wave': 'Waving',
        'clawd.state.dance': 'Happy dance',
        'placeholder.hero': 'What can I help you with today?',
        'placeholder.code': 'Describe a feature to build, a bug to fix, or code to refactor…',
        'search.title': 'Search',
        'search.placeholder': 'Search your sessions…',
        'search.empty': 'No matching sessions',
        'projects.title': 'Projects',
        'projects.empty': 'No projects yet',
        'projects.sessions': '{count} sessions',
        'library.title': 'Your library',
        'library.pinned': 'Pinned',
        'library.recent': 'Recents',
        'library.empty': 'No sessions yet',
        'explore.title': 'Explore',
        'explore.subtitle': 'Discover what DSH can do',
        'explore.empty': 'No DSH panels to discover',
        'explore.default': 'Open DSH panel',
        'explore.plugins': 'Install and manage DSH plugins',
        'explore.schedules': 'Scheduled automation tasks',
        'explore.context': 'Insights about your session context',
        'explore.code': 'Review changes and code',
        'topbar.menu': 'Open navigation menu',
        'topbar.sidebar': 'Toggle sidebar',
        'topbar.back': 'Go back',
        'topbar.forward': 'Go forward',
        'topbar.chat': 'Chat',
        'topbar.search': 'Search',
        'topbar.code': 'Code',
        'topbar.panels': 'Navigation panels',
        'topbar.empty': 'No navigation panels',
      },
    };

    function TopBarIcon({ children, size = 16, marker }) {
      const props = {
        width: size,
        height: size,
        viewBox: '0 0 20 20',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      };
      if (marker) props['data-claude-panel-icon'] = marker;
      return h('svg', props, children);
    }

    function IconMenu() {
      return h(TopBarIcon, null,
        h('path', { d: 'M3 5h14' }),
        h('path', { d: 'M3 10h14' }),
        h('path', { d: 'M3 15h8' }),
      );
    }

    function IconPanelLeft() {
      return h(TopBarIcon, null,
        h('rect', { x: 2.5, y: 3.5, width: 15, height: 13, rx: 2 }),
        h('path', { d: 'M8 3.5v13' }),
      );
    }

    function IconBack({ size = 16 }) {
      return h(TopBarIcon, { size }, h('path', { d: 'M12.5 4.5 7 10l5.5 5.5' }));
    }

    function IconForward({ size = 16 }) {
      return h(TopBarIcon, { size }, h('path', { d: 'M7.5 4.5 13 10l-5.5 5.5' }));
    }

    function IconPlus({ size = 16 }) {
      return h(TopBarIcon, { size },
        h('path', { d: 'M10 4v12' }),
        h('path', { d: 'M4 10h12' }),
      );
    }

    function ClaudeSpark({ size = 30 }) {
      return h('svg', {
        className: 'claude-code-spark',
        width: size,
        height: size,
        viewBox: CLAUDE_SPARK.viewBox,
        fill: 'currentColor',
        'aria-hidden': 'true',
        focusable: 'false',
      }, h('path', { d: CLAUDE_SPARK.path }));
    }

    const SCENE_STORAGE_KEY = 'dsh-claude-code-skin:scene';
    const CHAT_ONLY_PANELS = new Set(['claude-search', 'claude-projects', 'claude-library', 'claude-explore']);

    function normalizeScene(value) {
      return value === 'chat' ? 'chat' : 'code';
    }

    function detectDesktopPlatform(doc) {
      const root = doc?.documentElement;
      if (!root) return null;
      if (root.hasAttribute('data-windows-titlebar')) return 'win32';
      if (root.getAttribute('data-platform') === 'darwin') return 'darwin';
      return null;
    }

    function useDefaultScene() {
      return 'code';
    }

    const GREETING_SLOTS = [
      { until: 5, period: 'lateNight', key: 'greeting.night', name: false },
      { until: 9, period: 'earlyMorning', key: 'greeting.earlyMorning', name: true },
      { until: 12, period: 'morning', weekday: true, name: true },
      { until: 14, period: 'noon', key: 'greeting.noon', name: true },
      { until: 18, period: 'afternoon', key: 'greeting.afternoon', name: true },
      { until: 22, period: 'evening', key: 'greeting.evening', name: true },
      { until: 24, period: 'night', key: 'greeting.night', name: false },
    ];

    const CODE_GREETING_SLOTS = [
      { until: 5, period: 'lateNight', key: 'greeting.code.lateNight', name: false },
      { until: 9, period: 'earlyMorning', key: 'greeting.code.earlyMorning', weekendKey: 'greeting.code.weekend', name: true },
      { until: 12, period: 'morning', key: 'greeting.code.morning', weekendKey: 'greeting.code.weekend', name: true },
      { until: 14, period: 'noon', key: 'greeting.code.noon', name: true },
      { until: 18, period: 'afternoon', key: 'greeting.code.afternoon', name: true },
      { until: 22, period: 'evening', key: 'greeting.code.evening', name: true },
      { until: 24, period: 'night', key: 'greeting.code.night', name: false },
    ];

    function resolveTimePeriod(now) {
      const hour = now.getHours();
      const slot = GREETING_SLOTS.find(entry => hour < entry.until) || GREETING_SLOTS[GREETING_SLOTS.length - 1];
      return slot.period;
    }

    function resolveGreeting(t, scene, now, context = {}) {
      const workspaceName = typeof context?.workspaceName === 'string' ? context.workspaceName.trim() : '';
      const effectiveScene = scene === 'workspace' && !workspaceName ? 'code' : scene;
      if (effectiveScene === 'workspace') {
        const period = resolveTimePeriod(now);
        return t(`greeting.workspace.${period}`, { workspace: workspaceName });
      }
      let slots = null;
      if (effectiveScene === 'home' || effectiveScene === 'chat') slots = GREETING_SLOTS;
      else if (effectiveScene === 'code') slots = CODE_GREETING_SLOTS;
      else return '';
      const slot = slots.find(entry => now.getHours() < entry.until) || slots[slots.length - 1];
      const day = now.getDay();
      const isWeekend = day === 0 || day === 6;
      let text;
      if (slot.weekday) text = t(`greeting.weekday.${day}`);
      else if (isWeekend && slot.weekendKey) text = t(slot.weekendKey);
      else text = t(slot.key);
      if (!slot.name || !PROFILE_NAME) return text;
      const chinese = typeof document !== 'undefined'
        && /^zh/i.test(document.documentElement.lang || '');
      return `${text}${chinese ? '，' : ', '}${PROFILE_NAME}`;
    }

    function HeroBrandMark({ t, useScene, useSessions, useWorkspaces, sessionId }) {
      const readScene = typeof useScene === 'function' ? useScene : useDefaultScene;
      const scene = normalizeScene(readScene(value => value));
      const readSessions = typeof useSessions === 'function' ? useSessions : useClawdSessionFallback;
      const readWorkspaces = typeof useWorkspaces === 'function' ? useWorkspaces : useClawdSessionFallback;
      const sessionList = readSessions(CLAWD_SELECT_SESSIONS);
      const workspaces = readWorkspaces(CLAWD_SELECT_SESSIONS);
      const [now, setNow] = React.useState(() => new Date());
      React.useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 30000);
        return () => clearInterval(timer);
      }, []);
      const workspaceName = React.useMemo(() => {
        const byId = sessionList?.byId;
        if (!byId) return '';
        const row = (sessionId && byId[sessionId])
          || Object.values(byId).find(candidate => (candidate.retainedBy?.mainView ?? 0) > 0);
        const items = workspaces?.items || [];
        const cwd = typeof row?.cwd === 'string' ? row.cwd.trim() : '';
        if (cwd) {
          const norm = cwd.replace(/[\\/]+$/, '').toLowerCase();
          const matched = items.find(item => item && typeof item.path === 'string'
            && item.path.replace(/[\\/]+$/, '').toLowerCase() === norm);
          if (matched?.title) return matched.title;
          return cwd.split(/[\\/]+/).filter(Boolean).pop() || '';
        }
        if (row?.id) {
          const bySession = items.find(item => Array.isArray(item?.sessionIds)
            && item.sessionIds.includes(row.id));
          if (bySession?.title) return bySession.title;
        }
        return '';
      }, [sessionList, workspaces, sessionId]);
      const greetingScene = scene === 'code' && workspaceName ? 'workspace' : scene;
      const period = resolveTimePeriod(now);
      const greeting = resolveGreeting(t, greetingScene, now, { workspaceName });
      return h('span', {
        className: 'claude-code-hero-headline',
        'data-claude-greeting': '',
        'data-claude-greeting-scene': greetingScene,
        'data-claude-greeting-period': period,
      },
        h(ClaudeSpark, { size: 30 }),
        h('span', { className: 'claude-code-hero-greeting' }, greeting),
      );
    }

    function ClaudePlaceholder({ t, useScene }) {
      const readScene = typeof useScene === 'function' ? useScene : useDefaultScene;
      const scene = normalizeScene(readScene(value => value));
      return h('span', null, t(scene === 'code' ? 'placeholder.code' : 'placeholder.hero'));
    }

    const CLAWD_PIXEL = 3;
    const CLAWD_COLS = 24;
    const CLAWD_ROWS = 16;
    const CLAWD_WIDTH = CLAWD_COLS * CLAWD_PIXEL;
    const CLAWD_HEIGHT = CLAWD_ROWS * CLAWD_PIXEL;
    const CLAWD_CHUTE_ROWS = 11;
    const CLAWD_CHUTE_HEIGHT = CLAWD_CHUTE_ROWS * CLAWD_PIXEL;
    const CLAWD_SLEEP_MS = 120000;
    const CLAWD_INTERACT_MS = 460;
    const CLAWD_ERROR_MS = 1500;
    const CLAWD_DBLCLICK_MS = 320;
    const CLAWD_PARACHUTE_HEIGHT = 90;
    const CLAWD_PARACHUTE_SPEED = 74;
    const CLAWD_ACTIONS = ['LAPTOP', 'DESKTOP', 'HULA', 'WAVE', 'DANCE'];
    const CLAWD_THINKING_FRAMES = ['·', '✢', '✳', '∗', '✻', '✽', '✻', '∗', '✳', '✢'];
    const CLAWD_ERROR_OFFSETS = [-2, 2, -2, 2, 0];

    function parseClawdGrid(rows) {
      return rows.map(line => line.split(''));
    }

    // Authentic chunky 13x8 Clawd silhouette grounded on row 15 inside a 24x16 canvas:
    // 9px head, solid dark #141413 eyes, 2x2 side arms, and 4 stubby 2px-tall legs.
    const CLAWD_BASE_MATRIX = parseClawdGrid([
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '.......CCCCCCCCC........',
      '.......CECCCCCEC........',
      '.....CCCCCCCCCCCCC......',
      '.....CCCCCCCCCCCCC......',
      '.......CCCCCCCCC........',
      '.......CCCCCCCCC........',
      '.......C.C...C.C........',
      '.......C.C...C.C........',
    ]);

    const CLAWD_SQUASH_MATRIX = parseClawdGrid([
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '.......CCCCCCCCC........',
      '.......CECCCCCEC........',
      '.....CCCCCCCCCCCCC......',
      '.....CCCCCCCCCCCCC......',
      '.......CCCCCCCCC........',
      '.......CCCCCCCCC........',
      '.......C.C...C.C........',
    ]);

    const CLAWD_JUMP_AIR_MATRIX = parseClawdGrid([
      '........................',
      '........................',
      '........................',
      '.......CC.....CC........',
      '.......CC.....CC........',
      '.......CCCCCCCCC........',
      '.......CECCCCCEC........',
      '.......CCCCCCCCC........',
      '.......CCCCCCCCC........',
      '.......CCCCCCCCC........',
      '.......CCCCCCCCC........',
      '.......C.C...C.C........',
      '.......C.C...C.C........',
      '........................',
      '........................',
      '........................',
    ]);

    const CLAWD_WALK_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......SSCCCCCCC........',
        '.......SSCCECCEC........',
        '.....SSCCCCCCCCCCC......',
        '.....SSCCCCCCCCCCC......',
        '.......SSCCCCCCC........',
        '.......SSCCCCCCC........',
        '......S..C...C..C.......',
        '......S..C...C..C.......',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......SSCCCCCCC........',
        '.......SSCCECCEC........',
        '.....SSCCCCCCCCCCC......',
        '.....SSCCCCCCCCCCC......',
        '.......SSCCCCCCC........',
        '.......S.C...C.C........',
        '.......S.....C..........',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......SSCCCCCCC........',
        '.......SSCCECCEC........',
        '.....SSCCCCCCCCCCC......',
        '.....SSCCCCCCCCCCC......',
        '.......SSCCCCCCC........',
        '.......SSCCCCCCC........',
        '.......S.C...C.C........',
        '........S.C.C.C.........',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......SSCCCCCCC........',
        '.......SSCCECCEC........',
        '.....SSCCCCCCCCCCC......',
        '.....SSCCCCCCCCCCC......',
        '.......SSCCCCCCC........',
        '.......S.C...C.C........',
        '.........C.....C........',
      ]),
    ];

    const CLAWD_LAPTOP_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '....SSCCCCCCC.........L.',
        '....SSCCECCCE........AL.',
        '....SSCCCCCCCCC.....GAL.',
        '....SSCCCCCCCCCC...AGAL.',
        '....SSCCCCCCCCCCC..AAAL.',
        '....SSCCCCCCCCC...KKKLL.',
        '....S.C...C.C..KKKKKKKK.',
        '....S.C...C.C..LLLLLLLL.',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '....SSCCCCCCC.........L.',
        '....SSCCECCCE........GL.',
        '....SSCCCCCCCCC.....AAL.',
        '....SSCCCCCCCCCCC..AGAL.',
        '....SSCCCCCCCCCC...GAAL.',
        '....SSCCCCCCCCC...KKKLL.',
        '....S.C...C.C..KKKKKKKK.',
        '....S.C...C.C..LLLLLLLL.',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '....SSCCCCCCC.........L.',
        '....SSCCECCCE........AL.',
        '....SSCCCCCCCCC.....AAL.',
        '....SSCCCCCCCCCC...GAAL.',
        '....SSCCCCCCCCCCC..AGAL.',
        '....SSCCCCCCCCC...KKKLL.',
        '....S.C...C.C..KKKKKKKK.',
        '....S.C...C.C..LLLLLLLL.',
      ]),
    ];

    const CLAWD_DESKTOP_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '..SSCCCCCCC....TTTTTTT..',
        '..SSCCECCCE...TBBBBBBT..',
        '..SSCCCCCCC...TBGGGBBT..',
        '..SSCCCCCCCC..TBBGGBBT..',
        '..SSCCCCCCCCC.TBBBBBBT..',
        '..SSCCCCCCCCC..DDDDDD...',
        '..S.C..C..C.CKKKKKKKK...',
        '..S.C..C..C..TTTTTTTT...',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '..SSCCCCCCC....TTTTTTT..',
        '..SSCCECCCE...TBBBBBBT..',
        '..SSCCCCCCC...TBBGGBBT..',
        '..SSCCCCCCCCC.TBGBGGBT..',
        '..SSCCCCCCCC..TBBBBBBT..',
        '..SSCCCCCCCC...DDDDDD...',
        '..S.C..C..C..KKKKKKKK...',
        '..S.C..C..C..TTTTTTTT...',
      ]),
    ];

    const CLAWD_HULA_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '......CCCCCCCCC.........',
        '......CECCCCCEC.........',
        '....CCCCCCCCCCCCC.......',
        '....CCCCCCCCCCCCC.......',
        '......VVUVVVUVV.........',
        '.....VVUVVVUVVV.........',
        '......C.C...C.C.........',
        '......C.C...C.C.........',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........CCCCCCCCC.......',
        '........CECCCCCEC.......',
        '......CCCCCCCCCCCCC.....',
        '......CCCCCCCCCCCCC.....',
        '........VVUVVVUVV.......',
        '........VVVUVVVUV.......',
        '........C.C...C.C.......',
        '........C.C...C.C.......',
      ]),
    ];

    const CLAWD_WAVE_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '................CC......',
        '................CC......',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.....CCCCCCCCCCC........',
        '.....CCCCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......C.C...C.C........',
        '.......C.C...C.C........',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.................CC.....',
        '................CC......',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.....CCCCCCCCCCC........',
        '.....CCCCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......C.C...C.C........',
        '.......C.C...C.C........',
      ]),
    ];

    const CLAWD_DANCE_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.....CC.................',
        '.....CCCCCCCCCCC........',
        '.......CECCCCCEC........',
        '.......CCCCCCCCCCC......',
        '.......CCCCCCCCCCC......',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '......C..C...C..C.......',
        '......C..C...C..C.......',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.................CC.....',
        '.......CCCCCCCCCCC......',
        '.......CECCCCCEC........',
        '.....CCCCCCCCCCC........',
        '.....CCCCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '........C.C.C.C.........',
        '........C.C.C.C.........',
        '........................',
      ]),
    ];

    const CLAWD_DRAG_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.....CCCCCCCCCCCCC......',
        '.....CCCCCCCCCCCCC......',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '......C..C...C..C.......',
        '.....C....C.C....C......',
        '........................',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.....CCCCCCCCCCCCC......',
        '.....CCCCCCCCCCCCC......',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......C.C...C.C........',
        '........C.C.C.C.........',
        '........................',
      ]),
    ];

    const CLAWD_PARACHUTE_BODY_FRAMES = [
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......CC.....CC........',
        '.......CC.....CC........',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '......C..C...C..C.......',
        '......C..C...C..C.......',
        '........................',
      ]),
      parseClawdGrid([
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.......CC.....CC........',
        '.......CC.....CC........',
        '.......CCCCCCCCC........',
        '.......CECCCCCEC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......CCCCCCCCC........',
        '.......C.C...C.C........',
        '........C.C.C.C.........',
        '........................',
      ]),
    ];

    const CLAWD_PARACHUTE_CANOPY = parseClawdGrid([
      '......CCWWCCCCWWCC......',
      '....CCWWWWCCCCWWWWCC....',
      '...CCCWWWWCCCCWWWWCCC...',
      '..CCCCWWWWCCCCWWWWCCCC..',
      '..CCCCWWWWCCCCWWWWCCCC..',
      '..CCCCWWWWCCCCWWWWCCCC..',
      '...R.....R....R.....R...',
      '....R....R....R....R....',
      '.....R...R....R...R.....',
      '......R..R....R..R......',
      '.......RR.....RR........',
    ]);

    const CLAWD_ASLEEP_MATRIX = parseClawdGrid([
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '.......CCCCCCCCC........',
      '.......CSCCCCCSC........',
      '.....CCCCCCCCCCCCC......',
      '.....CCCCCCCCCCCCC......',
      '.......CCCCCCCCC........',
      '.......C.C...C.C........',
    ]);

    const CLAWD_PALETTE = {
      C: 'currentColor',
      S: 'var(--clawd-shadow, #be684d)',
      H: 'var(--clawd-highlight, #eb9678)',
      E: '#141413',
      L: '#c8ccd2',
      K: '#6e737b',
      G: '#f5c058',
      A: '#79c8ff',
      T: '#4aa387',
      D: '#2c6655',
      B: '#192723',
      V: '#5ca63c',
      U: '#3d7427',
      W: 'var(--clawd-canopy, #f4f0e6)',
      R: 'var(--clawd-cord, #9e978d)',
    };

    const CLAWD_STATE_KEYS = {
      IDLE: 'clawd.state.idle',
      WALKING: 'clawd.state.walking',
      THINKING: 'clawd.state.thinking',
      WORKING: 'clawd.state.working',
      WAITING: 'clawd.state.waiting',
      ASLEEP: 'clawd.state.asleep',
      ERROR: 'clawd.state.error',
      INTERACT_JUMP: 'clawd.state.interact',
      DRAGGING: 'clawd.state.dragging',
      FALLING: 'clawd.state.falling',
      PARACHUTE: 'clawd.state.parachute',
      LAPTOP: 'clawd.state.laptop',
      DESKTOP: 'clawd.state.desktop',
      HULA: 'clawd.state.hula',
      WAVE: 'clawd.state.wave',
      DANCE: 'clawd.state.dance',
    };
    const CLAWD_SELECT_SESSIONS = state => state;
    const CLAWD_SELECT_STATUS = state => state;

    function useClawdSessionFallback() {
      return null;
    }

    function useClawdReducedMotion() {
      const [reduced, setReduced] = React.useState(() => typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      React.useEffect(() => {
        if (typeof window.matchMedia !== 'function') return undefined;
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handler = () => setReduced(query.matches);
        if (typeof query.addEventListener === 'function') query.addEventListener('change', handler);
        else if (typeof query.addListener === 'function') query.addListener(handler);
        return () => {
          if (typeof query.removeEventListener === 'function') query.removeEventListener('change', handler);
          else if (typeof query.removeListener === 'function') query.removeListener(handler);
        };
      }, []);
      return reduced;
    }

    function cloneClawdMatrix(matrix) {
      return matrix.map(row => [...row]);
    }

    function nextClawdAction(current) {
      if (!current) return CLAWD_ACTIONS[0];
      const idx = CLAWD_ACTIONS.indexOf(current);
      if (idx < 0 || idx === CLAWD_ACTIONS.length - 1) return null;
      return CLAWD_ACTIONS[idx + 1];
    }

    function classifyClawdDrop(dropHeight) {
      if (dropHeight >= CLAWD_PARACHUTE_HEIGHT) return 'parachuting';
      if (dropHeight > 10) return 'falling';
      return 'perched';
    }

    function generateClawdFrame(state, tick, isBlinking) {
      let source = CLAWD_BASE_MATRIX;
      if (state === 'ASLEEP') {
        source = CLAWD_ASLEEP_MATRIX;
      } else if (state === 'PARACHUTE') {
        source = CLAWD_PARACHUTE_BODY_FRAMES[Math.abs(tick) % CLAWD_PARACHUTE_BODY_FRAMES.length];
      } else if (state === 'DRAGGING' || state === 'FALLING') {
        source = CLAWD_DRAG_FRAMES[Math.abs(tick) % CLAWD_DRAG_FRAMES.length];
      } else if (state === 'INTERACT_JUMP') {
        const phase = Math.min(3, Math.max(0, tick));
        if (phase === 0 || phase === 3) source = CLAWD_SQUASH_MATRIX;
        else source = CLAWD_JUMP_AIR_MATRIX;
      } else if (state === 'LAPTOP' || state === 'WORKING') {
        source = CLAWD_LAPTOP_FRAMES[Math.abs(tick) % CLAWD_LAPTOP_FRAMES.length];
      } else if (state === 'DESKTOP') {
        source = CLAWD_DESKTOP_FRAMES[Math.abs(tick) % CLAWD_DESKTOP_FRAMES.length];
      } else if (state === 'HULA') {
        source = CLAWD_HULA_FRAMES[Math.abs(tick) % CLAWD_HULA_FRAMES.length];
      } else if (state === 'WAVE' || state === 'WAITING') {
        source = CLAWD_WAVE_FRAMES[Math.abs(tick) % CLAWD_WAVE_FRAMES.length];
      } else if (state === 'DANCE') {
        source = CLAWD_DANCE_FRAMES[Math.abs(tick) % CLAWD_DANCE_FRAMES.length];
      } else if (state === 'WALKING') {
        source = CLAWD_WALK_FRAMES[Math.abs(tick) % CLAWD_WALK_FRAMES.length];
      } else if ((state === 'IDLE' || state === 'THINKING') && tick % 2 === 1) {
        source = CLAWD_SQUASH_MATRIX;
      }

      const frame = cloneClawdMatrix(source);
      if (isBlinking && state !== 'ASLEEP') {
        for (let y = 0; y < frame.length; y += 1) {
          for (let x = 0; x < frame[y].length; x += 1) {
            if (frame[y][x] === 'E') frame[y][x] = 'S';
          }
        }
      }
      return frame;
    }

    function clawdMotionFor(state) {
      if (state === 'IDLE' || state === 'WALKING') return { allowed: true, min: 26, max: 46 };
      return { allowed: false, min: 0, max: 0 };
    }

    function ClawdCompanion({ t, useSessions, useSessionStatus }) {
      const petRef = React.useRef(null);
      const hintRef = React.useRef(null);
      const stateRef = React.useRef('IDLE');
      const reducedMotion = useClawdReducedMotion();
      const reducedMotionRef = React.useRef(reducedMotion);
      reducedMotionRef.current = reducedMotion;
      const readSessions = typeof useSessions === 'function' ? useSessions : useClawdSessionFallback;
      const readStatus = typeof useSessionStatus === 'function' ? useSessionStatus : useClawdSessionFallback;
      const sessionList = readSessions(CLAWD_SELECT_SESSIONS);
      const statusMap = readStatus(CLAWD_SELECT_STATUS);
      const [frameNow, setFrameNow] = React.useState(() => performance.now());
      const [blinking, setBlinking] = React.useState(false);
      const [asleep, setAsleep] = React.useState(false);
      const [jumpAt, setJumpAt] = React.useState(0);
      const [errorFlash, setErrorFlash] = React.useState(null);
      const [pinnedAction, setPinnedAction] = React.useState(null);
      const [physicsMode, setPhysicsMode] = React.useState('perched');
      const [walking, setWalking] = React.useState(false);
      const [facing, setFacing] = React.useState(1);
      const lastErrorRef = React.useRef({ sessionId: null, loaded: false, seq: 0 });
      const animationStartRef = React.useRef(performance.now());
      const previousStateRef = React.useRef('');
      const physicsModeRef = React.useRef('perched');
      physicsModeRef.current = physicsMode;

      const view = React.useMemo(() => {
        const byId = sessionList?.byId;
        if (!byId) return null;
        const rows = Object.values(byId);
        let row = rows.find(candidate => (candidate.retainedBy?.mainView ?? 0) > 0);
        if (!row) row = rows.find(candidate => candidate.running === true);
        if (!row) return null;
        const full = sessionList.projectionsBySession?.[row.id]?.values;
        const summary = row.projectionValues;
        const projection = (full && full.clawdActivity) || (summary && summary.clawdActivity) || null;
        return { id: row.id, row, projection };
      }, [sessionList]);

      const status = view?.id && statusMap && typeof statusMap.get === 'function'
        ? statusMap.get(view.id)
        : undefined;
      const running = status?.running === true || view?.row?.running === true;
      const waiting = status?.pendingInteraction != null;
      const projection = view?.projection;
      const phase = projection?.phase === 'working' || projection?.phase === 'thinking'
        ? projection.phase
        : 'idle';
      const activeTool = typeof projection?.tool === 'string' && projection.tool
        ? projection.tool
        : null;
      const projectionErrorSeq = Number.isInteger(projection?.errorSeq) ? projection.errorSeq : 0;
      const projectionErrorTool = typeof projection?.errorTool === 'string' && projection.errorTool
        ? projection.errorTool
        : null;
      const activeNow = Boolean(waiting || running || phase === 'working' || phase === 'thinking' || pinnedAction);

      React.useEffect(() => {
        if (activeNow) {
          setAsleep(false);
          return undefined;
        }
        setAsleep(false);
        const timer = setTimeout(() => setAsleep(true), CLAWD_SLEEP_MS);
        return () => clearTimeout(timer);
      }, [activeNow, view?.id]);

      React.useEffect(() => {
        const id = view?.id || null;
        const loaded = Boolean(projection);
        const seq = loaded ? projectionErrorSeq : 0;
        const previous = lastErrorRef.current;
        if (previous.sessionId !== id) {
          lastErrorRef.current = { sessionId: id, loaded, seq };
          return;
        }
        if (!previous.loaded) {
          lastErrorRef.current = { sessionId: id, loaded, seq };
          return;
        }
        lastErrorRef.current = { sessionId: id, loaded, seq };
        if (loaded && seq > 0 && seq !== previous.seq) {
          setErrorFlash({ tool: projectionErrorTool, until: performance.now() + CLAWD_ERROR_MS });
        }
      }, [view?.id, projection, projectionErrorSeq, projectionErrorTool]);

      React.useEffect(() => {
        if (!errorFlash) return undefined;
        const timer = setTimeout(
          () => setErrorFlash(null),
          Math.max(0, errorFlash.until - performance.now()),
        );
        return () => clearTimeout(timer);
      }, [errorFlash]);

      const triggerJump = React.useCallback(() => {
        setJumpAt(performance.now());
      }, []);

      const cancelJump = React.useCallback(() => {
        setJumpAt(0);
      }, []);

      const cycleAction = React.useCallback(() => {
        setJumpAt(0);
        setPinnedAction(current => nextClawdAction(current));
      }, []);

      React.useEffect(() => {
        if (!jumpAt) return undefined;
        const timer = setTimeout(() => setJumpAt(0), CLAWD_INTERACT_MS);
        return () => clearTimeout(timer);
      }, [jumpAt]);

      let effectiveState = 'IDLE';
      if (physicsMode === 'parachuting') effectiveState = 'PARACHUTE';
      else if (physicsMode === 'dragging') effectiveState = 'DRAGGING';
      else if (physicsMode === 'falling') effectiveState = 'FALLING';
      else if (jumpAt) effectiveState = 'INTERACT_JUMP';
      else if (errorFlash) effectiveState = 'ERROR';
      else if (waiting) effectiveState = 'WAITING';
      else if (pinnedAction) effectiveState = pinnedAction;
      else if (phase === 'working') effectiveState = 'WORKING';
      else if (phase === 'thinking' || running) effectiveState = 'THINKING';
      else if (asleep) effectiveState = 'ASLEEP';
      else if (walking) effectiveState = 'WALKING';
      stateRef.current = effectiveState;

      React.useEffect(() => {
        if (reducedMotion) return undefined;
        const period = effectiveState === 'THINKING' ? 120
          : effectiveState === 'WALKING' ? 150
            : effectiveState === 'LAPTOP' || effectiveState === 'WORKING' ? 190
              : effectiveState === 'DESKTOP' ? 280
                : effectiveState === 'HULA' || effectiveState === 'DANCE' ? 220
                  : effectiveState === 'WAVE' || effectiveState === 'WAITING' ? 240
                    : effectiveState === 'DRAGGING' || effectiveState === 'FALLING' ? 130
                      : effectiveState === 'PARACHUTE' ? 260
                        : effectiveState === 'ERROR' ? 75
                          : effectiveState === 'INTERACT_JUMP' ? 115
                            : effectiveState === 'ASLEEP' ? 900
                              : effectiveState === 'IDLE' ? 700
                                : 0;
        if (!period) return undefined;
        const timer = setInterval(() => setFrameNow(performance.now()), period);
        return () => clearInterval(timer);
      }, [effectiveState, reducedMotion]);

      React.useEffect(() => {
        if (reducedMotion || (effectiveState !== 'IDLE' && effectiveState !== 'WAITING' && effectiveState !== 'THINKING')) {
          setBlinking(false);
          return undefined;
        }
        let cancelled = false;
        let blinkTimer = 0;
        let clearTimer = 0;
        const schedule = () => {
          blinkTimer = setTimeout(() => {
            if (cancelled) return;
            setBlinking(true);
            clearTimer = setTimeout(() => {
              if (cancelled) return;
              setBlinking(false);
              schedule();
            }, 130);
          }, 2800 + Math.random() * 2400);
        };
        schedule();
        return () => {
          cancelled = true;
          clearTimeout(blinkTimer);
          clearTimeout(clearTimer);
        };
      }, [effectiveState, reducedMotion]);

      if (previousStateRef.current !== effectiveState) {
        previousStateRef.current = effectiveState;
        animationStartRef.current = performance.now();
      }
      const elapsed = reducedMotion ? 0 : Math.max(0, frameNow - animationStartRef.current);
      let tick = 0;
      let isBlinking = false;
      let spinnerIndex = 0;
      let sleepChar = 'z';
      let shakeOffset = 0;
      if (effectiveState === 'IDLE') {
        tick = Math.floor(elapsed / 700);
        isBlinking = blinking && !reducedMotion;
      } else if (effectiveState === 'WALKING') {
        tick = Math.floor(elapsed / 150);
      } else if (effectiveState === 'THINKING') {
        tick = Math.floor(elapsed / 700);
        isBlinking = blinking && !reducedMotion;
        spinnerIndex = Math.floor(elapsed / 120) % CLAWD_THINKING_FRAMES.length;
      } else if (effectiveState === 'WORKING' || effectiveState === 'LAPTOP') {
        tick = Math.floor(elapsed / 190);
      } else if (effectiveState === 'DESKTOP') {
        tick = Math.floor(elapsed / 280);
      } else if (effectiveState === 'HULA' || effectiveState === 'DANCE') {
        tick = Math.floor(elapsed / 220);
      } else if (effectiveState === 'WAVE' || effectiveState === 'WAITING') {
        tick = Math.floor(elapsed / 240);
        isBlinking = blinking && !reducedMotion;
      } else if (effectiveState === 'DRAGGING' || effectiveState === 'FALLING') {
        tick = Math.floor(elapsed / 130);
      } else if (effectiveState === 'PARACHUTE') {
        tick = Math.floor(elapsed / 260);
      } else if (effectiveState === 'ASLEEP') {
        sleepChar = Math.floor(elapsed / 900) % 2 === 0 ? 'z' : 'Z';
      } else if (effectiveState === 'ERROR') {
        shakeOffset = CLAWD_ERROR_OFFSETS[Math.min(4, Math.floor(elapsed / 75))];
      } else if (effectiveState === 'INTERACT_JUMP') {
        tick = Math.min(3, Math.floor(elapsed / 115));
      }

      const matrix = generateClawdFrame(effectiveState, tick, isBlinking);
      const stateLabel = t(CLAWD_STATE_KEYS[effectiveState] || CLAWD_STATE_KEYS.IDLE);
      let toolLabel = '';
      if (effectiveState === 'WORKING' && activeTool) toolLabel = activeTool;
      else if (effectiveState === 'ERROR' && errorFlash?.tool) toolLabel = errorFlash.tool;
      const stateLine = toolLabel ? `${stateLabel} · ${toolLabel}` : stateLabel;
      const actionHint = t('clawd.action');
      const ariaLabel = `${t('clawd.label')} — ${stateLine}. ${actionHint}`;
      const shouldMirror = effectiveState === 'WALKING' && facing < 0;
      const svgStyle = shakeOffset ? { transform: `translateX(${shakeOffset}px)` } : undefined;

      React.useEffect(() => {
        const pet = petRef.current;
        const hint = hintRef.current;
        if (!pet || !hint) return undefined;

        let raf = 0;
        let lastTime = performance.now();
        let x = 0;
        let y = 0;
        let vy = 0;
        let tilt = 0;
        let chuteTime = 0;
        let perchRatio = 0.92;
        let targetX = null;
        let nextMoveAt = lastTime + 2200;
        let speed = 34;
        let hovered = false;
        let focused = false;
        let dragging = false;
        let dragMoved = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragOffsetX = 0;
        let dragOffsetY = 0;
        let lastDragX = 0;
        let lastDragTime = 0;
        let lastClickAt = 0;
        let mode = 'perched';
        let isWalkingNow = false;
        let facingDir = 1;
        const hintSize = { width: 0, height: 0 };
        let hintObserver = null;

        function setMode(next) {
          if (mode === next) return;
          mode = next;
          physicsModeRef.current = next;
          setPhysicsMode(next);
        }

        function setWalkingState(next) {
          if (isWalkingNow === next) return;
          isWalkingNow = next;
          setWalking(next);
        }

        function setFacingState(next) {
          if (facingDir === next) return;
          facingDir = next;
          setFacing(next);
        }

        function measurePerch() {
          const topSafe = detectDesktopPlatform(document) ? 46 : 8;
          const card = document.querySelector('[data-composer-card]') || document.querySelector('.GRgSLq_card');
          if (card) {
            const rect = card.getBoundingClientRect();
            if (rect.width >= 160 && rect.height >= 40 && rect.bottom > topSafe && rect.top < window.innerHeight + 20) {
              const minX = Math.max(8, rect.left + 12);
              const maxX = Math.max(minX, Math.min(window.innerWidth - CLAWD_WIDTH - 8, rect.right - CLAWD_WIDTH - 12));
              const perchY = Math.max(topSafe, Math.min(window.innerHeight - CLAWD_HEIGHT - 4, rect.top - CLAWD_HEIGHT + 1));
              return { minX, maxX, perchY, topSafe, anchored: true };
            }
          }
          const minX = 12;
          const maxX = Math.max(minX, window.innerWidth - CLAWD_WIDTH - 18);
          const perchY = Math.max(topSafe, window.innerHeight - CLAWD_HEIGHT - 12);
          return { minX, maxX, perchY, topSafe, anchored: false };
        }

        function updateRatio(perch) {
          const span = Math.max(1, perch.maxX - perch.minX);
          perchRatio = Math.min(1, Math.max(0, (x - perch.minX) / span));
        }

        function measureHint() {
          hintSize.width = hint.offsetWidth;
          hintSize.height = hint.offsetHeight;
        }

        function positionHint() {
          if (hint.dataset.mode === 'hidden') return;
          if (!hintSize.width || !hintSize.height) measureHint();
          if (!hintSize.width || !hintSize.height) return;
          const minTop = (detectDesktopPlatform(document) ? 48 : 4) + 4;
          let left = x + CLAWD_WIDTH / 2 - hintSize.width / 2;
          let top = y + 14 - hintSize.height;
          if (top < minTop) {
            top = y + CLAWD_HEIGHT + 8;
            if (top + hintSize.height > window.innerHeight - 4) {
              top = Math.max(minTop, window.innerHeight - hintSize.height - 4);
            }
          }
          left = Math.min(Math.max(left, 4), Math.max(4, window.innerWidth - hintSize.width - 4));
          top = Math.min(Math.max(top, minTop), Math.max(minTop, window.innerHeight - hintSize.height - 4));
          hint.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        }

        function refreshHint() {
          const visible = mode === 'perched' && !dragging && (hovered || focused) ? 'visible' : 'hidden';
          if (hint.dataset.mode !== visible) hint.dataset.mode = visible;
          if (visible === 'visible') {
            measureHint();
            positionHint();
          }
        }

        function applyPosition() {
          const rot = Math.abs(tilt) > 0.1 ? ` rotate(${tilt.toFixed(1)}deg)` : '';
          pet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)${rot}`;
          if (hint.dataset.mode !== 'hidden') positionHint();
        }

        function onPointerEnter() {
          hovered = true;
          refreshHint();
        }

        function onPointerLeave() {
          hovered = false;
          refreshHint();
        }

        function onPointerDown(event) {
          if (event.button !== 0) return;
          dragging = true;
          dragMoved = false;
          hovered = true;
          dragStartX = event.clientX;
          dragStartY = event.clientY;
          lastDragX = event.clientX;
          lastDragTime = performance.now();
          const rect = pet.getBoundingClientRect();
          dragOffsetX = event.clientX - rect.left;
          dragOffsetY = event.clientY - rect.top;
          targetX = null;
          setWalkingState(false);
          nextMoveAt = performance.now() + 900;
          pet.classList.add('is-dragging');
          try {
            pet.setPointerCapture(event.pointerId);
          } catch {
            // Pointer capture is best-effort; dragging still works inside the window.
          }
          refreshHint();
          event.preventDefault();
        }

        function onPointerMove(event) {
          if (!dragging) return;
          if (!dragMoved) {
            if (Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY) <= 4) return;
            dragMoved = true;
            setMode('dragging');
            refreshHint();
          }
          const now = performance.now();
          const dtDrag = Math.max(8, now - lastDragTime);
          const vxDrag = ((event.clientX - lastDragX) / dtDrag) * 1000;
          lastDragX = event.clientX;
          lastDragTime = now;
          tilt = Math.max(-14, Math.min(14, vxDrag * 0.015));
          const topSafe = detectDesktopPlatform(document) ? 44 : 6;
          x = Math.min(Math.max(event.clientX - dragOffsetX, 4), Math.max(4, window.innerWidth - CLAWD_WIDTH - 4));
          y = Math.min(Math.max(event.clientY - dragOffsetY, topSafe), Math.max(topSafe, window.innerHeight - CLAWD_HEIGHT - 4));
          applyPosition();
        }

        function endDrag(event, allowClick) {
          if (!dragging) return;
          dragging = false;
          try {
            pet.releasePointerCapture(event.pointerId);
          } catch {
            // The browser may already have released the capture.
          }
          pet.classList.remove('is-dragging');
          const hitTarget = pet.querySelector('.claude-code-clawd__hit') || pet;
          const rect = hitTarget.getBoundingClientRect();
          hovered = Number.isFinite(event.clientX) && Number.isFinite(event.clientY)
            ? event.clientX >= rect.left && event.clientX <= rect.right
              && event.clientY >= rect.top && event.clientY <= rect.bottom
            : false;
          targetX = null;
          nextMoveAt = performance.now() + 1800 + Math.random() * 2000;

          if (!dragMoved && allowClick) {
            const now = performance.now();
            if (now - lastClickAt <= CLAWD_DBLCLICK_MS) {
              lastClickAt = 0;
              cancelJump();
              cycleAction();
            } else {
              lastClickAt = now;
              triggerJump();
            }
          } else if (dragMoved) {
            const perch = measurePerch();
            const dropHeight = perch.perchY - y;
            const nextMode = reducedMotionRef.current ? 'perched' : classifyClawdDrop(dropHeight);
            if (nextMode === 'parachuting') {
              vy = 22;
              chuteTime = 0;
              setMode('parachuting');
            } else if (nextMode === 'falling') {
              vy = 40;
              tilt = 0;
              setMode('falling');
            } else {
              x = Math.min(Math.max(x, perch.minX), perch.maxX);
              y = perch.perchY;
              tilt = 0;
              updateRatio(perch);
              setMode('perched');
              applyPosition();
            }
          }
          refreshHint();
        }

        function onPointerUp(event) {
          endDrag(event, true);
        }

        function onPointerCancel(event) {
          endDrag(event, false);
        }

        function onFocus() {
          focused = true;
          refreshHint();
        }

        function onBlur() {
          focused = false;
          if (dragging) {
            dragging = false;
            pet.classList.remove('is-dragging');
            const perch = measurePerch();
            x = Math.min(Math.max(x, perch.minX), perch.maxX);
            y = perch.perchY;
            tilt = 0;
            updateRatio(perch);
            setMode('perched');
            applyPosition();
          }
          refreshHint();
        }

        function onKeyDown(event) {
          if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
          if (event.code === 'KeyA' || (event.shiftKey && event.code === 'Enter')) {
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) cycleAction();
            return;
          }
          if (event.code !== 'Enter' && event.code !== 'Space') return;
          event.preventDefault();
          event.stopPropagation();
          if (!event.repeat) triggerJump();
        }

        function onResize() {
          const perch = measurePerch();
          if (mode === 'perched') {
            x = perch.minX + perchRatio * Math.max(0, perch.maxX - perch.minX);
            y = perch.perchY;
            targetX = null;
          } else {
            x = Math.min(Math.max(x, 4), Math.max(4, window.innerWidth - CLAWD_WIDTH - 4));
            y = Math.min(Math.max(y, perch.topSafe), Math.max(perch.topSafe, window.innerHeight - CLAWD_HEIGHT - 4));
          }
          if (hint.dataset.mode === 'visible') {
            measureHint();
            positionHint();
          }
          applyPosition();
        }

        function frame(now) {
          const dtMs = Math.min(now - lastTime, 64);
          const dt = dtMs / 1000;
          lastTime = now;
          const perch = measurePerch();

          if (mode === 'dragging') {
            tilt *= Math.pow(0.05, dt);
            applyPosition();
          } else if (mode === 'parachuting') {
            chuteTime += dt;
            vy = Math.min(CLAWD_PARACHUTE_SPEED, vy + 220 * dt);
            const swayVx = Math.sin(chuteTime * 3.1) * 34;
            let steerVx = 0;
            if (x < perch.minX) steerVx = Math.min(90, (perch.minX - x) * 1.8);
            else if (x > perch.maxX) steerVx = -Math.min(90, (x - perch.maxX) * 1.8);
            x += (swayVx + steerVx) * dt;
            x = Math.min(Math.max(x, 4), Math.max(4, window.innerWidth - CLAWD_WIDTH - 4));
            y += vy * dt;
            tilt = Math.sin(chuteTime * 3.1) * 11;
            if (y >= perch.perchY) {
              y = perch.perchY;
              x = Math.min(Math.max(x, perch.minX), perch.maxX);
              vy = 0;
              tilt = 0;
              updateRatio(perch);
              setMode('perched');
              nextMoveAt = now + 1800 + Math.random() * 1800;
              refreshHint();
            }
            applyPosition();
          } else if (mode === 'falling') {
            vy += 1200 * dt;
            y += vy * dt;
            if (x < perch.minX) x = Math.min(perch.minX, x + 220 * dt);
            else if (x > perch.maxX) x = Math.max(perch.maxX, x - 220 * dt);
            tilt = 0;
            if (y >= perch.perchY) {
              y = perch.perchY;
              x = Math.min(Math.max(x, perch.minX), perch.maxX);
              vy = 0;
              updateRatio(perch);
              setMode('perched');
              nextMoveAt = now + 1400 + Math.random() * 1800;
              refreshHint();
            }
            applyPosition();
          } else {
            // Perched on top of the composer card (or floor fallback).
            const clampedX = Math.min(Math.max(x, perch.minX), perch.maxX);
            if (Math.abs(clampedX - x) > 0.5) x = clampedX;
            const dyPerch = perch.perchY - y;
            if (!reducedMotionRef.current && dyPerch >= CLAWD_PARACHUTE_HEIGHT) {
              // Composer jumped downward (e.g. Hero -> bottom docked chat): parachute down!
              vy = 20;
              chuteTime = 0;
              targetX = null;
              setWalkingState(false);
              setMode('parachuting');
              applyPosition();
              raf = requestAnimationFrame(frame);
              return;
            }
            if (Math.abs(dyPerch) > 0.5) {
              y += Math.abs(dyPerch) < 2 || reducedMotionRef.current ? dyPerch : dyPerch * Math.min(1, dt * 16);
            }
            tilt = 0;

            const motion = clawdMotionFor(stateRef.current);
            if (!motion.allowed || reducedMotionRef.current || hovered || focused) {
              targetX = null;
              setWalkingState(false);
              if (!motion.allowed) nextMoveAt = now + 1000;
            } else {
              const span = perch.maxX - perch.minX;
              if (targetX === null && now >= nextMoveAt && span > 40) {
                const candidate = perch.minX + Math.random() * span;
                if (Math.abs(candidate - x) >= 24) {
                  targetX = candidate;
                  speed = motion.min + Math.random() * (motion.max - motion.min);
                  setFacingState(targetX >= x ? 1 : -1);
                  setWalkingState(true);
                } else {
                  nextMoveAt = now + 1400;
                }
              }
              if (targetX !== null) {
                const dx = targetX - x;
                const step = speed * dt;
                if (Math.abs(dx) <= step + 0.5) {
                  x = targetX;
                  targetX = null;
                  setWalkingState(false);
                  nextMoveAt = now + 2200 + Math.random() * 3000;
                } else {
                  x += Math.sign(dx) * step;
                }
              }
            }
            updateRatio(perch);
            applyPosition();
          }

          raf = requestAnimationFrame(frame);
        }

        window.addEventListener('resize', onResize);
        pet.addEventListener('pointerenter', onPointerEnter);
        pet.addEventListener('pointerleave', onPointerLeave);
        pet.addEventListener('pointerdown', onPointerDown);
        pet.addEventListener('pointermove', onPointerMove);
        pet.addEventListener('pointerup', onPointerUp);
        pet.addEventListener('pointercancel', onPointerCancel);
        pet.addEventListener('focus', onFocus);
        pet.addEventListener('blur', onBlur);
        pet.addEventListener('keydown', onKeyDown);
        if (typeof ResizeObserver === 'function') {
          hintObserver = new ResizeObserver(() => {
            if (hint.dataset.mode === 'hidden') return;
            measureHint();
            positionHint();
          });
          hintObserver.observe(hint);
        }

        const initialPerch = measurePerch();
        x = initialPerch.minX + perchRatio * Math.max(0, initialPerch.maxX - initialPerch.minX);
        y = initialPerch.perchY;
        pet.dataset.ready = 'true';
        applyPosition();
        refreshHint();
        lastTime = performance.now();
        raf = requestAnimationFrame(frame);

        return () => {
          cancelAnimationFrame(raf);
          window.removeEventListener('resize', onResize);
          pet.removeEventListener('pointerenter', onPointerEnter);
          pet.removeEventListener('pointerleave', onPointerLeave);
          pet.removeEventListener('pointerdown', onPointerDown);
          pet.removeEventListener('pointermove', onPointerMove);
          pet.removeEventListener('pointerup', onPointerUp);
          pet.removeEventListener('pointercancel', onPointerCancel);
          pet.removeEventListener('focus', onFocus);
          pet.removeEventListener('blur', onBlur);
          pet.removeEventListener('keydown', onKeyDown);
          if (hintObserver) hintObserver.disconnect();
        };
      }, [triggerJump, cancelJump, cycleAction]);

      const pixels = [];
      for (let py = 0; py < matrix.length; py += 1) {
        for (let px = 0; px < matrix[py].length; px += 1) {
          const code = matrix[py][px];
          if (code !== '.') {
            pixels.push(h('rect', {
              key: `${py}-${px}`,
              x: px * CLAWD_PIXEL,
              y: py * CLAWD_PIXEL,
              width: CLAWD_PIXEL,
              height: CLAWD_PIXEL,
              fill: CLAWD_PALETTE[code] || 'currentColor',
            }));
          }
        }
      }

      const chutePixels = effectiveState === 'PARACHUTE'
        ? CLAWD_PARACHUTE_CANOPY.flatMap((row, py) =>
            row.map((code, px) => (code === '.' ? null : h('rect', {
              key: `c-${py}-${px}`,
              x: px * CLAWD_PIXEL,
              y: py * CLAWD_PIXEL,
              width: CLAWD_PIXEL,
              height: CLAWD_PIXEL,
              fill: CLAWD_PALETTE[code] || 'currentColor',
            }))).filter(Boolean))
        : null;

      return h('div', {
        className: 'claude-code-clawd-layer',
        'data-claude-clawd': '',
      },
        h('button', {
          type: 'button',
          className: 'claude-code-clawd',
          ref: petRef,
          'data-state': effectiveState,
          'data-physics': physicsMode,
          tabIndex: 0,
          'aria-label': ariaLabel,
        },
          h('span', { className: 'claude-code-clawd__hit', 'aria-hidden': 'true' }),
          chutePixels
            ? h('svg', {
                className: 'claude-code-clawd__chute',
                width: CLAWD_WIDTH,
                height: CLAWD_CHUTE_HEIGHT,
                viewBox: `0 0 ${CLAWD_WIDTH} ${CLAWD_CHUTE_HEIGHT}`,
                shapeRendering: 'crispEdges',
                'aria-hidden': 'true',
                focusable: 'false',
              }, chutePixels)
            : null,
          h('svg', {
            className: 'claude-code-clawd__svg',
            width: CLAWD_WIDTH,
            height: CLAWD_HEIGHT,
            viewBox: `0 0 ${CLAWD_WIDTH} ${CLAWD_HEIGHT}`,
            shapeRendering: 'crispEdges',
            style: svgStyle,
            'aria-hidden': 'true',
            focusable: 'false',
          }, shouldMirror
            ? h('g', { transform: `translate(${CLAWD_WIDTH} 0) scale(-1 1)` }, pixels)
            : pixels),
          effectiveState === 'THINKING'
            ? h('span', {
                className: 'claude-code-clawd__spinner',
                'aria-hidden': 'true',
              }, CLAWD_THINKING_FRAMES[spinnerIndex])
            : null,
          effectiveState === 'ASLEEP'
            ? h('span', {
                className: 'claude-code-clawd__sleep',
                'aria-hidden': 'true',
              }, sleepChar)
            : null,
        ),
        h('div', {
          className: 'claude-code-clawd__hint',
          ref: hintRef,
          'data-mode': 'hidden',
          'aria-hidden': 'true',
        },
          h('span', { className: 'claude-code-clawd__hint-state' }, stateLine),
          h('span', { className: 'claude-code-clawd__hint-action' }, actionHint),
        ),
      );
    }

    function IconSearch({ size = 16, marker }) {
      return h(TopBarIcon, { size, marker },
        h('circle', { cx: 9, cy: 9, r: 5.5 }),
        h('path', { d: 'M13.5 13.5 17 17' }),
      );
    }

    function IconFolder({ size = 16, marker }) {
      return h(TopBarIcon, { size, marker },
        h('path', { d: 'M2.5 5.5A1.5 1.5 0 0 1 4 4h3l1.5 2h7A1.5 1.5 0 0 1 17 7.5v7A1.5 1.5 0 0 1 15.5 16h-11A1.5 1.5 0 0 1 3 14.5v-9Z' }),
      );
    }

    function IconLibrary({ size = 16, marker }) {
      return h(TopBarIcon, { size, marker },
        h('rect', { x: 3.5, y: 3.5, width: 4, height: 13, rx: 0.6 }),
        h('rect', { x: 9, y: 3.5, width: 4, height: 13, rx: 0.6 }),
        h('path', { d: 'M14.4 3.9l1.8 12.2' }),
        h('path', { d: 'M3.5 7.5h4M9 7.5h4' }),
      );
    }

    function IconSparkle({ size = 16, marker }) {
      return h(TopBarIcon, { size, marker },
        h('path', { d: 'M10 2.5l1.6 4.9 4.9 1.6-4.9 1.6L10 15.5l-1.6-4.9L3.5 9l4.9-1.6L10 2.5Z' }),
      );
    }

    function IconChat({ size = 16 }) {
      return h(TopBarIcon, { size },
        h('path', { d: 'M10 3.25c3.85 0 6.75 2.65 6.75 6.1 0 3.45-2.9 6.1-6.75 6.1-.88 0-1.72-.14-2.5-.4l-3.25 1.2.95-2.72c-1.2-1.08-1.95-2.55-1.95-4.18 0-3.45 2.9-6.1 6.75-6.1Z' }),
        h('path', { d: 'M7.5 9.35h5' }),
        h('path', { d: 'M7.5 7.1h3' }),
      );
    }

    function IconChevronDown({ size = 12, collapsed = false }) {
      return h('svg', {
        className: `claude-code-chevron${collapsed ? ' claude-code-chevron--collapsed' : ''}`,
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, h('path', { d: 'M4.5 6.25 8 9.75l3.5-3.5' }));
    }

    function IconFilter({ size = 14 }) {
      return h(TopBarIcon, { size },
        h('path', { d: 'M3.5 5.5h13' }),
        h('path', { d: 'M6 10h8' }),
        h('path', { d: 'M8.5 14.5h3' }),
      );
    }

    function IconCode({ size = 16 }) {
      return h(TopBarIcon, { size },
        h('path', { d: 'M7.5 5.5 3 10l4.5 4.5' }),
        h('path', { d: 'M12.5 5.5 17 10l-4.5 4.5' }),
      );
    }

    function SidebarSearchIcon({ size = 16 }) {
      return h(IconSearch, { size, marker: 'search' });
    }

    function SidebarProjectsIcon({ size = 16 }) {
      return h(IconFolder, { size, marker: 'projects' });
    }

    function SidebarLibraryIcon({ size = 16 }) {
      return h(IconLibrary, { size, marker: 'library' });
    }

    function SidebarExploreIcon({ size = 16 }) {
      return h(IconSparkle, { size, marker: 'explore' });
    }

    function TopBar({ usePanels, usePanelInfo, useScene, setScene, toggleSidebar, selectPanel, startSession, t }) {
      const [open, setOpen] = React.useState(false);
      const barRef = React.useRef(null);
      const panels = usePanels(list => list);
      const readScene = typeof useScene === 'function' ? useScene : useDefaultScene;
      const scene = normalizeScene(readScene(value => value));
      const codePanel = panels.find(panel =>
        /code.?review|代码评审/i.test(panel.label)
        || /forge|code.?review/i.test(panel.id));
      const platform = typeof document !== 'undefined' ? detectDesktopPlatform(document) : null;
      const activePanel = usePanelInfo(info => info.activePanelId);
      const chatActive = scene === 'chat';
      const codeActive = scene === 'code';
      const historyRef = React.useRef([activePanel]);
      const historyIndexRef = React.useRef(0);
      const pendingPanelRef = React.useRef(undefined);
      const [, setHistoryTick] = React.useState(0);

      React.useEffect(() => {
        if (activePanel === historyRef.current[historyIndexRef.current]) {
          pendingPanelRef.current = undefined;
          return;
        }
        if (pendingPanelRef.current !== undefined && activePanel === pendingPanelRef.current) {
          pendingPanelRef.current = undefined;
          setHistoryTick(value => value + 1);
          return;
        }
        pendingPanelRef.current = undefined;
        historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
        historyRef.current.push(activePanel);
        historyIndexRef.current = historyRef.current.length - 1;
        setHistoryTick(value => value + 1);
      }, [activePanel]);

      const navigateHistory = (delta) => {
        const nextIndex = historyIndexRef.current + delta;
        if (nextIndex < 0 || nextIndex >= historyRef.current.length) return;
        const previousIndex = historyIndexRef.current;
        historyIndexRef.current = nextIndex;
        pendingPanelRef.current = historyRef.current[nextIndex];
        try {
          selectPanel(historyRef.current[nextIndex]);
        } catch {
          historyIndexRef.current = previousIndex;
          pendingPanelRef.current = undefined;
        }
        setHistoryTick(value => value + 1);
      };

      const switchScene = (nextScene) => {
        setOpen(false);
        if (typeof setScene === 'function') setScene(nextScene);
        if (nextScene === 'code' && activePanel && CHAT_ONLY_PANELS.has(activePanel)) {
          selectPanel(null);
        } else if (nextScene === 'chat' && activePanel && (activePanel === 'schedules' || activePanel === codePanel?.id)) {
          selectPanel(null);
        }
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const closeOnPointerDown = (event) => {
          if (barRef.current && !barRef.current.contains(event.target)) setOpen(false);
        };
        const closeOnKeyDown = (event) => {
          if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', closeOnPointerDown, true);
        document.addEventListener('keydown', closeOnKeyDown);
        return () => {
          document.removeEventListener('pointerdown', closeOnPointerDown, true);
          document.removeEventListener('keydown', closeOnKeyDown);
        };
      }, [open]);

      if (!platform) return null;

      return h('div', {
        className: `claude-code-topbar${platform === 'darwin' ? ' claude-code-topbar--darwin' : ''}`,
        'data-claude-code-topbar': '',
        'data-claude-platform': platform,
        ref: barRef,
      },
        h('button', {
          type: 'button',
          className: 'claude-code-topbar__button claude-code-topbar__menuButton',
          'aria-label': t('topbar.menu'),
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          onClick: () => setOpen(value => !value),
        }, h(IconMenu)),
        h('button', {
          type: 'button',
          className: 'claude-code-topbar__button',
          'aria-label': t('topbar.sidebar'),
          onClick: toggleSidebar,
        }, h(IconPanelLeft)),
        h('button', {
          type: 'button',
          className: 'claude-code-topbar__button',
          'aria-label': t('topbar.back'),
          disabled: historyIndexRef.current <= 0,
          onClick: () => navigateHistory(-1),
        }, h(IconBack)),
        h('button', {
          type: 'button',
          className: 'claude-code-topbar__button',
          'aria-label': t('topbar.forward'),
          disabled: historyIndexRef.current >= historyRef.current.length - 1,
          onClick: () => navigateHistory(1),
        }, h(IconForward)),
        h('div', { className: 'claude-code-topbar__tools', role: 'group', 'aria-label': `${t('topbar.chat')} / ${t('topbar.code')}` },
          h('button', {
            type: 'button',
            className: `claude-code-topbar__button claude-code-topbar__chat${chatActive ? ' claude-code-topbar__button--active' : ''}`,
            'aria-label': t('topbar.chat'),
            title: t('topbar.chat'),
            'aria-pressed': chatActive,
            onClick: () => switchScene('chat'),
          }, h(IconChat)),
          h('button', {
            type: 'button',
            className: `claude-code-topbar__button claude-code-topbar__code${codeActive ? ' claude-code-topbar__button--active' : ''}`,
            'aria-label': t('topbar.code'),
            title: t('topbar.code'),
            'aria-pressed': codeActive,
            onClick: () => switchScene('code'),
          }, h(IconCode)),
        ),
        open && h('div', {
          className: 'claude-code-topbar__menu',
          role: 'menu',
          'aria-label': t('topbar.panels'),
        },
          h('button', {
            type: 'button',
            role: 'menuitem',
            className: 'claude-code-topbar__item claude-code-topbar__item--action',
            onClick: () => {
              setOpen(false);
              startSession();
            },
          }, h(IconPlus, { size: 14 }), h('span', null, t('topbar.newSession'))),
          h('div', { className: 'claude-code-topbar__divider', role: 'separator' }),
          panels.length === 0
            ? h('div', { className: 'claude-code-topbar__empty' }, t('topbar.empty'))
            : panels.map(panel => h('button', {
                key: panel.id,
                type: 'button',
                role: 'menuitem',
                className: `claude-code-topbar__item${panel.id === activePanel ? ' claude-code-topbar__item--active' : ''}`,
                onClick: () => {
                  setOpen(false);
                  selectPanel(panel.id);
                },
              }, panel.label)),
        ),
      );
    }

    function NewSessionAction({ wide, useScene, useSessions, usePanelInfo, startSession, t }) {
      const readScene = typeof useScene === 'function' ? useScene : useDefaultScene;
      const scene = normalizeScene(readScene(value => value));
      const readSessions = typeof useSessions === 'function' ? useSessions : useClawdSessionFallback;
      const list = readSessions(CLAWD_SELECT_SESSIONS);
      const panelActive = typeof usePanelInfo === 'function'
        ? usePanelInfo(info => info.activePanelId !== null)
        : false;
      const onBlankConversation = React.useMemo(() => {
        if (panelActive) return false;
        const mainRow = Object.values(list?.byId || {})
          .find(row => (row.retainedBy?.mainView ?? 0) > 0);
        return Boolean(mainRow?.blank);
      }, [list, panelActive]);
      const label = scene === 'chat' ? t('newSession.chatLabel') : t('newSession.label');
      const active = scene === 'chat' && onBlankConversation;
      return h('button', {
        type: 'button',
        className: `wtg9ga_newSession claude-code-new-session${wide ? '' : ' claude-code-new-session--rail'}${active ? ' claude-code-new-session--active' : ''}`,
        'aria-label': label,
        title: label,
        onClick: () => startSession(),
      },
        h('span', { className: 'claude-code-new-session__content' },
          h(IconPlus, { size: 14 }),
          wide ? h('span', { className: 'claude-code-new-session__label' }, label) : null,
        ),
      );
    }

    function RecentSessionsBrowser({
      wide,
      useSectionScroller,
      useScene,
      useSessions,
      useWorkspaces,
      usePanelInfo,
      openSession,
      selectPanel,
      t,
    }) {
      const readScene = typeof useScene === 'function' ? useScene : useDefaultScene;
      const scene = normalizeScene(readScene(value => value));
      const list = useSessions(state => state);
      const workspaces = useWorkspaces(state => state);
      const panelActive = usePanelInfo(info => info.activePanelId !== null);
      const scroller = useSectionScroller ? useSectionScroller() : { bindScrollerRef: undefined };
      const [pinnedOpen, setPinnedOpen] = React.useState(true);
      const [recentOpen, setRecentOpen] = React.useState(true);

      const { pinnedRows, recentRows } = React.useMemo(() => {
        const archived = new Set(workspaces?.archivedSessionIds || []);
        const pinnedIds = workspaces?.pinnedSessionIds || [];
        const pinnedSet = new Set(pinnedIds);
        const visible = session => session
          && !session.blank
          && !archived.has(session.id)
          && session.origin !== 'subagent'
          && session.origin !== 'side';
        const pinned = pinnedIds
          .map(id => list?.byId?.[id])
          .filter(visible);
        const allRecent = (list?.ids || [])
          .map(id => list.byId?.[id])
          .filter(visible)
          .sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0));
        const recent = scene === 'chat'
          ? allRecent.filter(session => !pinnedSet.has(session.id)).slice(0, 60)
          : allRecent.slice(0, 80);
        return { pinnedRows: pinned, recentRows: recent };
      }, [list, workspaces, scene]);

      const currentId = React.useMemo(() => {
        if (panelActive) return undefined;
        return Object.values(list?.byId || {})
          .find(row => (row.retainedBy?.mainView ?? 0) > 0)?.id;
      }, [list, panelActive]);

      if (!wide) return null;

      if (scene === 'chat') {
        return h('div', { className: 'claude-code-recent claude-code-recent--chat', 'data-claude-recent': '', 'data-claude-recent-scene': 'chat' },
          h('div', {
            ref: scroller.bindScrollerRef,
            className: 'claude-code-recent__list',
            'data-sidebar-list-area': '',
          },
            pinnedRows.length > 0
              ? h('section', { className: 'claude-code-recent__section' },
                  h('div', { className: 'claude-code-recent__header claude-code-recent__header--chat' },
                    h('button', {
                      type: 'button',
                      className: 'claude-code-recent__sectionToggle',
                      'aria-expanded': pinnedOpen,
                      onClick: () => setPinnedOpen(value => !value),
                    },
                      h('span', null, t('sidebar.pinned')),
                      h(IconChevronDown, { size: 12, collapsed: !pinnedOpen }),
                    ),
                  ),
                  pinnedOpen && pinnedRows.map(session => h('button', {
                    key: session.id,
                    type: 'button',
                    className: `claude-code-recent__row claude-code-recent__row--chat${session.id === currentId ? ' claude-code-recent__row--current' : ''}`,
                    'data-claude-recent-key': session.id,
                    title: session.displayTitle || session.title || session.id,
                    'aria-current': session.id === currentId ? 'true' : undefined,
                    onClick: () => openSession(session.id),
                  },
                    h('span', { className: 'claude-code-recent__label' },
                      session.displayTitle || session.title || session.id),
                  )),
                )
              : null,
            h('section', { className: 'claude-code-recent__section' },
              h('div', { className: 'claude-code-recent__header claude-code-recent__header--chat' },
                h('button', {
                  type: 'button',
                  className: 'claude-code-recent__sectionToggle',
                  'aria-expanded': recentOpen,
                  onClick: () => setRecentOpen(value => !value),
                },
                  h('span', null, t('sidebar.recent')),
                  h(IconChevronDown, { size: 12, collapsed: !recentOpen }),
                ),
                h('button', {
                  type: 'button',
                  className: 'claude-code-recent__search',
                  'aria-label': t('sidebar.recentSearch'),
                  title: t('sidebar.recentSearch'),
                  onClick: () => selectPanel('claude-search'),
                }, h(IconFilter, { size: 14 })),
              ),
              recentOpen && (recentRows.length === 0
                ? h('div', { className: 'claude-code-recent__empty' }, t('sidebar.recentEmpty'))
                : recentRows.map(session => h('button', {
                    key: session.id,
                    type: 'button',
                    className: `claude-code-recent__row claude-code-recent__row--chat${session.id === currentId ? ' claude-code-recent__row--current' : ''}`,
                    'data-claude-recent-key': session.id,
                    title: session.displayTitle || session.title || session.id,
                    'aria-current': session.id === currentId ? 'true' : undefined,
                    onClick: () => openSession(session.id),
                  },
                    h('span', { className: 'claude-code-recent__label' },
                      session.displayTitle || session.title || session.id),
                  ))),
              recentOpen && recentRows.length > 0
                ? h('button', {
                    type: 'button',
                    className: 'claude-code-recent__viewAll',
                    onClick: () => selectPanel('claude-library'),
                  }, t('sidebar.viewAll'))
                : null,
            ),
          ),
        );
      }

      return h('div', { className: 'claude-code-recent', 'data-claude-recent': '', 'data-claude-recent-scene': 'code' },
        h('div', { className: 'claude-code-recent__header' },
          h('span', { className: 'claude-code-recent__title' }, t('sidebar.recent')),
          h('button', {
            type: 'button',
            className: 'claude-code-recent__search',
            'aria-label': t('sidebar.recentSearch'),
            title: t('sidebar.recentSearch'),
            onClick: () => selectPanel('claude-search'),
          }, h(IconSearch, { size: 14 })),
        ),
        h('div', {
          ref: scroller.bindScrollerRef,
          className: 'claude-code-recent__list',
          'data-sidebar-list-area': '',
        },
          recentRows.length === 0
            ? h('div', { className: 'claude-code-recent__empty' }, t('sidebar.recentEmpty'))
            : recentRows.map(session => h('button', {
                key: session.id,
                type: 'button',
                className: `claude-code-recent__row${session.id === currentId ? ' claude-code-recent__row--current' : ''}`,
                'data-claude-recent-key': session.id,
                title: session.displayTitle || session.title || session.id,
                'aria-current': session.id === currentId ? 'true' : undefined,
                onClick: () => openSession(session.id),
              },
                h('span', {
                  className: `claude-code-recent__dot${session.running ? ' claude-code-recent__dot--running' : ''}`,
                  'aria-hidden': 'true',
                }),
                h('span', { className: 'claude-code-recent__label' },
                  session.displayTitle || session.title || session.id),
              )),
        ),
      );
    }

    function SearchPanel({ useSessions, openSession, t }) {
      const [query, setQuery] = React.useState('');
      const sessions = useSessions(snapshot => snapshot);
      const inputRef = React.useRef(null);

      React.useEffect(() => {
        inputRef.current?.focus();
      }, []);

      const rows = React.useMemo(() => {
        const ids = sessions?.ids || [];
        const byId = sessions?.byId || {};
        const needle = query.trim().toLowerCase();
        return ids
          .map(id => byId[id])
          .filter(Boolean)
          .filter(session => !session.blank)
          .filter(session => {
            if (!needle) return true;
            return (session.displayTitle || session.title || '').toLowerCase().includes(needle)
              || (session.cwd || '').toLowerCase().includes(needle);
          })
          .sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0))
          .slice(0, 100);
      }, [sessions, query]);

      return h('div', { className: 'claude-code-page' },
        h('div', { className: 'claude-code-page__inner' },
          h('h1', { className: 'claude-code-page__title' }, t('search.title')),
          h('div', { className: 'claude-code-search' },
            h(IconSearch, { size: 16 }),
            h('input', {
              ref: inputRef,
              type: 'search',
              className: 'claude-code-search__input',
              placeholder: t('search.placeholder'),
              'aria-label': t('search.placeholder'),
              value: query,
              onChange: event => setQuery(event.target.value),
            }),
          ),
          rows.length === 0
            ? h('div', { className: 'claude-code-empty' }, t('search.empty'))
            : h('div', { className: 'claude-code-results' },
                rows.map(session => h('button', {
                  key: session.id,
                  type: 'button',
                  className: 'claude-code-result',
                  onClick: () => openSession(session.id),
                },
                  h('span', { className: 'claude-code-result__title' }, session.displayTitle || session.title || session.id),
                  session.cwd
                    ? h('span', { className: 'claude-code-result__meta' }, session.cwd)
                    : null,
                )),
              ),
        ),
      );
    }

    function ProjectsPanel({ useWorkspaces, startSession, t }) {
      const workspaces = useWorkspaces(snapshot => snapshot);
      const items = workspaces?.items || [];

      return h('div', { className: 'claude-code-page' },
        h('div', { className: 'claude-code-page__inner' },
          h('h1', { className: 'claude-code-page__title' }, t('projects.title')),
          items.length === 0
            ? h('div', { className: 'claude-code-empty' }, t('projects.empty'))
            : h('div', { className: 'claude-code-projects' },
                items.map(workspace => h('button', {
                  key: workspace.workspaceId,
                  type: 'button',
                  className: 'claude-code-project',
                  onClick: () => startSession(workspace.workspaceId),
                },
                  h('span', { className: 'claude-code-project__icon' }, h(IconFolder, { size: 20 })),
                  h('span', { className: 'claude-code-project__body' },
                    h('span', { className: 'claude-code-project__title' }, workspace.title),
                    h('span', { className: 'claude-code-project__meta' }, workspace.path),
                  ),
                  h('span', { className: 'claude-code-project__count' }, t('projects.sessions', {
                    count: (workspace.sessionIds || []).length,
                  })),
                )),
              ),
        ),
      );
    }

    function LibraryPanel({ useSessions, useWorkspaces, openSession, t }) {
      const sessions = useSessions(snapshot => snapshot);
      const workspaces = useWorkspaces(snapshot => snapshot);
      const ids = sessions?.ids || [];
      const byId = sessions?.byId || {};
      const archived = new Set(workspaces?.archivedSessionIds || []);
      const pinnedIds = workspaces?.pinnedSessionIds || [];
      const pinnedSet = new Set(pinnedIds);
      const visible = ids
        .map(id => byId[id])
        .filter(session => session && !session.blank && !archived.has(session.id));
      const pinned = pinnedIds
        .map(id => byId[id])
        .filter(session => session && !session.blank && !archived.has(session.id));
      const recent = visible
        .filter(session => !pinnedSet.has(session.id))
        .sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0));

      const renderRows = rows => h('div', { className: 'claude-code-results' },
        rows.map(session => h('button', {
          key: session.id,
          type: 'button',
          className: 'claude-code-result',
          onClick: () => openSession(session.id),
        },
          h('span', { className: 'claude-code-result__title' }, session.displayTitle || session.title || session.id),
          session.cwd
            ? h('span', { className: 'claude-code-result__meta' }, session.cwd)
            : null,
        )),
      );

      return h('div', { className: 'claude-code-page' },
        h('div', { className: 'claude-code-page__inner' },
          h('h1', { className: 'claude-code-page__title' }, t('library.title')),
          pinned.length === 0 && recent.length === 0
            ? h('div', { className: 'claude-code-empty' }, t('library.empty'))
            : h('div', { className: 'claude-code-library' },
                pinned.length > 0
                  ? h('section', { className: 'claude-code-section' },
                      h('h2', { className: 'claude-code-section__title' }, t('library.pinned')),
                      renderRows(pinned),
                    )
                  : null,
                recent.length > 0
                  ? h('section', { className: 'claude-code-section' },
                      h('h2', { className: 'claude-code-section__title' }, t('library.recent')),
                      renderRows(recent),
                    )
                  : null,
              ),
        ),
      );
    }

    function ExplorePanel({ usePanels, selectPanel, t }) {
      const panels = usePanels(list => list);
      const discoverable = panels.filter(panel => !panel.id.startsWith('claude-'));
      const describe = panel => {
        const haystack = `${panel.id} ${panel.label}`;
        if (/自动|schedule/i.test(haystack)) return t('explore.schedules');
        if (/代码|code|forge/i.test(haystack)) return t('explore.code');
        if (/插件|plugin/i.test(haystack)) return t('explore.plugins');
        if (/上下文|context/i.test(haystack)) return t('explore.context');
        return t('explore.default');
      };

      return h('div', { className: 'claude-code-page' },
        h('div', { className: 'claude-code-page__inner' },
          h('h1', { className: 'claude-code-page__title' }, t('explore.title')),
          h('p', { className: 'claude-code-page__subtitle' }, t('explore.subtitle')),
          discoverable.length === 0
            ? h('div', { className: 'claude-code-empty' }, t('explore.empty'))
            : h('div', { className: 'claude-code-explore' },
                discoverable.map(panel => h('button', {
                  key: panel.id,
                  type: 'button',
                  className: 'claude-code-explore__card',
                  onClick: () => selectPanel(panel.id),
                },
                  h('span', { className: 'claude-code-explore__icon' }, h(IconSparkle, { size: 20 })),
                  h('span', { className: 'claude-code-explore__body' },
                    h('span', { className: 'claude-code-explore__title' }, panel.label),
                    h('span', { className: 'claude-code-explore__desc' }, describe(panel)),
                  ),
                )),
              ),
        ),
      );
    }

    function describeElement(el, depth, maxDepth, budget) {
      if (!(el instanceof Element)) return null;
      const tag = el.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'link' || tag === 'meta') return null;
      if (budget.count++ > 3000) return null;
      const className = typeof el.className === 'string' ? el.className : '';
      const attrs = {};
      for (const attr of el.attributes) {
        if (attr.name === 'class') continue;
        if (attr.name === 'style') {
          attrs.style = attr.value.slice(0, 300);
          continue;
        }
        if (attr.name.startsWith('data-') || ['id', 'role', 'aria-label', 'aria-hidden', 'title', 'placeholder', 'for'].includes(attr.name)) {
          attrs[attr.name] = attr.value.slice(0, 240);
        }
      }
      const rect = el.getBoundingClientRect();
      const text = [...el.childNodes]
        .filter(node => node.nodeType === Node.TEXT_NODE)
        .map(node => node.textContent.trim())
        .filter(Boolean)
        .join(' ')
        .slice(0, 140);
      const entry = { tag };
      if (className) entry.className = className.slice(0, 360);
      if (Object.keys(attrs).length) entry.attrs = attrs;
      if (rect.width || rect.height) entry.rect = [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)];
      if (text) entry.text = text;
      if (tag === 'svg') return entry;
      if (depth < maxDepth) {
        const children = [];
        for (const child of el.children) {
          const described = describeElement(child, depth + 1, maxDepth, budget);
          if (described) children.push(described);
          if (budget.count > 3000) break;
        }
        if (children.length) entry.children = children;
      }
      return entry;
    }

    function sendDiagnostics() {
      const bodyStyle = getComputedStyle(document.body);
      const tokens = {};
      for (const name of Object.keys(TOKEN_OVERRIDES)) tokens[name] = bodyStyle.getPropertyValue(name);
      const interesting = [...document.querySelectorAll('[data-slot], [data-pane], [data-plugin]')].slice(0, 200).map(el => {
        const rect = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          className: typeof el.className === 'string' ? el.className.slice(0, 240) : '',
          dataSlot: el.getAttribute('data-slot'),
          dataPane: el.getAttribute('data-pane'),
          dataPlugin: el.getAttribute('data-plugin'),
          text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100),
          rect: [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)],
        };
      });
      const slots = [...document.querySelectorAll('[data-slot]')].slice(0, 300).map(el => {
        const rect = el.getBoundingClientRect();
        return {
          slot: el.getAttribute('data-slot'),
          plugin: el.getAttribute('data-plugin'),
          className: typeof el.className === 'string' ? el.className.slice(0, 240) : '',
          text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100),
          rect: [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)],
        };
      });
      const deep = {};
      for (const selector of [
        '[data-sidebar-scrollport]',
        '[data-conversation-content]',
        '[data-slot="sidebar.workspaces"]',
        '[data-slot="conversation.composer.bar"]',
        '[data-slot="conversation.hero.frame"]',
      ]) {
        const el = document.querySelector(selector);
        if (el) deep[selector] = describeElement(el, 0, 20, { count: 0 });
      }
      const sidebarPanels = [...document.querySelectorAll('.wtg9ga_panelEntry')].map(entry => {
        const button = entry.querySelector('.wtg9ga_panelRow');
        const marker = entry.querySelector('[data-claude-panel-icon]');
        const rect = entry.getBoundingClientRect();
        return {
          label: entry.querySelector('.wtg9ga_panelTitle')?.textContent || '',
          ariaLabel: button?.getAttribute('aria-label') || '',
          marker: marker?.getAttribute('data-claude-panel-icon') || null,
          display: getComputedStyle(entry).display,
          rect: [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)],
        };
      });
      const styleSelectors = [
        '.wtg9ga_root',
        '.wtg9ga_logoRow',
        '.wtg9ga_brand',
        '.wtg9ga_newSessionRow',
        '.wtg9ga_newSession',
        '.wtg9ga_newSessionContent',
        '.wtg9ga_newSessionLabel',
        '.wtg9ga_newSessionShortcut',
        '.wtg9ga_panelList',
        '.wtg9ga_panelRow',
        '.wtg9ga_panelTitle',
        '.wtg9ga_regionArea',
        '.GAkraW_sectionLabel',
        '.wnFoaW_projectRow',
        '.wnFoaW_selected',
        '.wnFoaW_sessionRow',
        '.wnFoaW_title',
        '.an3WzG_header',
        '.an3WzG_titleRow',
        '.an3WzG_tabs',
        '.an3WzG_tabActive',
        '.GRgSLq_card',
        '.GRgSLq_input',
        '.GRgSLq_primary',
        '.GRgSLq_add',
        '._0b_jRq_bubble',
        '.V4vHZW_column',
        '.xMeOpW_root',
        '.GRA1Wq_markdown',
        '[data-windows-menu]',
        '.wtg9ga_toggle',
        '.claude-code-topbar',
        '.mP3x-q_overlayLayer',
        '.mP3x-q_frame',
        '.claude-code-page',
        '.claude-code-search',
      ];
      const computed = styleSelectors.map(selector => {
        const el = document.querySelector(selector);
        if (!el) return { selector, missing: true };
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return {
          selector,
          rect: [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)],
          color: style.color,
          backgroundColor: style.backgroundColor,
          borderTop: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
          borderRadius: style.borderRadius,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          lineHeight: style.lineHeight,
          padding: style.padding,
          display: style.display,
          justifyContent: style.justifyContent,
          position: style.position,
          zIndex: style.zIndex,
          pointerEvents: style.pointerEvents,
        };
      });
      const bodyBefore = getComputedStyle(document.body, '::before');
      const payload = {
        when: new Date().toISOString(),
        href: location.href,
        title: document.title,
        bodyAttributes: [...document.body.attributes].map(attr => [attr.name, attr.value]),
        htmlAttributes: [...document.documentElement.attributes].map(attr => [attr.name, attr.value]),
        tokens,
        fonts: [...document.fonts].map(font => ({
          family: font.family, weight: font.weight, style: font.style, status: font.status,
        })),
        styleNodes: [...document.querySelectorAll('style')].map(style => ({
          plugin: style.getAttribute('data-plugin'),
          path: style.getAttribute('data-path'),
          length: style.textContent.length,
          hasAnthropic: style.textContent.includes('Anthropic Sans'),
        })).slice(-30),
        interesting,
        slots,
        deep,
        computed,
        sidebarPanels,
        bodyBefore: {
          content: bodyBefore.content,
          position: bodyBefore.position,
          zIndex: bodyBefore.zIndex,
          width: bodyBefore.width,
          height: bodyBefore.height,
          backgroundImage: bodyBefore.backgroundImage,
          pointerEvents: bodyBefore.pointerEvents,
        },
        tree: describeElement(document.body, 0, 12, { count: 0 }),
      };
      fetch('http://127.0.0.1:9333/diag', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    return {
      inject: [
        'theme', 'slots', 'layout', 'locale', 'uiWorkspace', 'sessions',
        'uiSession', 'uiSession.sessionStatus',
      ],
      apply(ctx) {
        if (typeof document === 'undefined') return;

        ctx.effect(
          () => ctx.locale.register(SKIN_NS, SKIN_LOCALE),
          'claude-code-skin: locale dictionaries',
        );
        const t = ctx.locale.bind(SKIN_NS);

        let currentScene = 'code';
        try {
          currentScene = normalizeScene(window.localStorage?.getItem(SCENE_STORAGE_KEY));
        } catch {
          currentScene = 'code';
        }
        const sceneListeners = new Set();
        const sceneSource = {
          getSnapshot: () => currentScene,
          subscribe: (listener) => {
            sceneListeners.add(listener);
            return () => sceneListeners.delete(listener);
          },
        };
        const setScene = (next) => {
          const normalized = normalizeScene(next);
          if (normalized === currentScene) return;
          currentScene = normalized;
          document.documentElement.setAttribute('data-claude-scene', currentScene);
          try {
            window.localStorage?.setItem(SCENE_STORAGE_KEY, currentScene);
          } catch {
            // Storage may be unavailable in restricted contexts.
          }
          for (const listener of sceneListeners) listener();
        };

        ctx.effect(() => {
          const root = document.documentElement;
          const body = document.body;
          root.setAttribute('data-dsh-claude-skin', '');
          root.setAttribute('data-claude-scene', currentScene);
          body.setAttribute('data-dsh-claude-skin', '');
          return () => {
            root.removeAttribute('data-dsh-claude-skin');
            root.removeAttribute('data-claude-scene');
            body.removeAttribute('data-dsh-claude-skin');
          };
        }, 'claude-code-skin: root markers');

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-plugin', 'dsh-claude-code-skin');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'claude-code-skin: styles');

        ctx.effect(
          () => ctx.theme.overrideTokens('dsh-claude-code-skin', TOKEN_OVERRIDES),
          'claude-code-skin: theme tokens',
        );

        let cachedPanels = [];
        let cachedPanelsSignature = '';
        const readPanels = () => {
          const entries = ctx.slots.entriesOfSlot('sidebar.panellist') || [];
          const panels = entries.map(entry => {
            const options = entry.options || {};
            let label = options.label;
            if (typeof label === 'function') {
              try {
                label = label();
              } catch {
                label = undefined;
              }
            }
            if (label && typeof label === 'object') {
              const locale = ctx.locale.getSnapshot?.().active;
              label = (locale && label[locale]) || label.zh || label.en;
            }
            return {
              id: String(options.id || ''),
              order: Number(options.order || 0),
              label: typeof label === 'string' && label.length > 0 ? label : String(options.id || ''),
            };
          }).filter(panel => panel.id.length > 0);
          return panels.sort((left, right) => (left.order - right.order) || left.id.localeCompare(right.id));
        };
        const panelSource = {
          getSnapshot: () => {
            const next = readPanels();
            const signature = JSON.stringify(next);
            if (signature !== cachedPanelsSignature) {
              cachedPanels = next;
              cachedPanelsSignature = signature;
            }
            return cachedPanels;
          },
          subscribe: (listener) => {
            const offSlot = ctx.slots.subscribe('sidebar.panellist', listener);
            const offLocale = ctx.locale.subscribe(listener);
            return () => {
              offSlot();
              offLocale();
            };
          },
        };

        const openSession = (id) => ctx.uiWorkspace.openSession(id);
        const startSession = (workspaceId) => ctx.uiWorkspace.startSession(workspaceId);

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'claude-search',
          locale: SKIN_NS,
          inject: () => ({ openSession }),
        }, SearchPanel));

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'claude-projects',
          locale: SKIN_NS,
          inject: () => ({ startSession }),
        }, ProjectsPanel));

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'claude-library',
          locale: SKIN_NS,
          inject: () => ({ openSession }),
        }, LibraryPanel));

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'claude-explore',
          locale: SKIN_NS,
          inject: () => ({
            hooks: { panels: panelSource },
            selectPanel: (id) => ctx.layout.selectPanel(id),
          }),
        }, ExplorePanel));

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'claude-search',
          order: -20,
          label: () => t('panel.search'),
        }, SidebarSearchIcon));

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'claude-projects',
          order: -15,
          label: () => t('panel.projects'),
        }, SidebarProjectsIcon));

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'claude-library',
          order: -10,
          label: () => t('panel.library'),
        }, SidebarLibraryIcon));

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'claude-explore',
          order: -5,
          label: () => t('panel.explore'),
        }, SidebarExploreIcon));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'claude-code-topbar',
          order: 0,
          locale: SKIN_NS,
          inject: () => ({
            hooks: { panels: panelSource, scene: sceneSource },
            setScene,
            toggleSidebar: () => ctx.layout.toggleSidebar(),
            selectPanel: (id) => ctx.layout.selectPanel(id),
            startSession: () => ctx.uiWorkspace.startSession(),
          }),
        }, TopBar));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'claude-code-clawd',
          order: 20,
          locale: SKIN_NS,
        }, ClawdCompanion));

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'claude-code-new-session',
          order: 0,
          locale: SKIN_NS,
          inject: () => ({
            hooks: { scene: sceneSource },
            startSession: () => ctx.uiWorkspace.startSession(),
          }),
        }, NewSessionAction));

        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark',
          id: 'claude-code-hero-brand',
          order: 0,
          locale: SKIN_NS,
          inject: () => ({ hooks: { scene: sceneSource } }),
        }, HeroBrandMark));

        ctx.slots.inject('conversation.input.placeholder', () => ctx.slots.register({
          name: 'conversation.input.placeholder',
          locale: SKIN_NS,
          inject: () => ({ hooks: { scene: sceneSource } }),
          select: (owner) => {
            const row = ctx.sessions?.list?.getSnapshot?.().byId?.[owner.sessionId];
            return row?.blank ? owner.sessionId : null;
          },
        }, ClaudePlaceholder));

        ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
          name: 'sidebar.workspaces',
          priority: -1,
          locale: SKIN_NS,
          inject: () => ({
            hooks: { scene: sceneSource },
            openSession,
            selectPanel: (id) => ctx.layout.selectPanel(id),
          }),
        }, RecentSessionsBrowser));

        if (DEV_DIAGNOSTICS) {
          ctx.effect(() => {
            let cancelled = false;
            const timers = [];
            const later = (fn, ms) => {
              const timer = setTimeout(() => {
                if (!cancelled) fn();
              }, ms);
              timers.push(timer);
            };
            later(sendDiagnostics, 2500);
            let previousSessionKey = '';
            later(() => {
              const current = document.querySelector('.claude-code-recent__row--current');
              previousSessionKey = current?.getAttribute('data-claude-recent-key') || '';
              document.querySelector('.claude-code-new-session')?.click();
              later(sendDiagnostics, 1500);
              later(() => {
                const restore = previousSessionKey
                  ? Array.from(document.querySelectorAll('.claude-code-recent__row'))
                      .find(row => row.getAttribute('data-claude-recent-key') === previousSessionKey)
                  : null;
                restore?.click();
                later(sendDiagnostics, 1000);
              }, 20000);
            }, 3500);
            return () => {
              cancelled = true;
              for (const timer of timers) clearTimeout(timer);
            };
          }, 'claude-code-skin: dev diagnostics');
        }
      },
    };
  },
});
