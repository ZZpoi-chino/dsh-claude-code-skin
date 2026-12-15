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
    const CLAWD_PRIVATE_STRIPS = __CLAWD_PRIVATE_STRIPS__;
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
        'clawd.state.music': '听歌摇摆中',
        'clawd.state.happy': '开心欢呼',
        'clawd.state.poke': '被戳了一下',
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
        'clawd.state.music': 'Jamming',
        'clawd.state.happy': 'Happy',
        'clawd.state.poke': 'Poked',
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

    const CLAWD_PIXEL = 2;
    const CLAWD_COLS = 48;
    const CLAWD_ROWS = 36;
    const CLAWD_WIDTH = CLAWD_COLS * CLAWD_PIXEL;
    const CLAWD_HEIGHT = CLAWD_ROWS * CLAWD_PIXEL;
    const CLAWD_ANCHOR_X = 14;
    const CLAWD_ANCHOR_Y = 20;
    const CLAWD_BODY_COLS = 24;
    const CLAWD_BODY_ROWS = 16;
    const CLAWD_BODY_WIDTH = CLAWD_BODY_COLS * CLAWD_PIXEL;
    const CLAWD_BODY_HEIGHT = CLAWD_BODY_ROWS * CLAWD_PIXEL;
    const CLAWD_DEFAULT_RIGHT_INSET = 10;
    const CLAWD_CHUTE_ROWS = 22;
    const CLAWD_CHUTE_HEIGHT = CLAWD_CHUTE_ROWS * CLAWD_PIXEL;
    const CLAWD_SLEEP_MS = 120000;
    const CLAWD_INTERACT_MS = 520;
    const CLAWD_ERROR_MS = 1600;
    const CLAWD_DBLCLICK_MS = 420;
    const CLAWD_PARACHUTE_HEIGHT = 80;
    const CLAWD_PARACHUTE_SPEED = 76;
    const CLAWD_ACTIONS = ['LAPTOP', 'DESKTOP', 'THINKING_POSE', 'MUSIC', 'HAPPY', 'HULA', 'WAVE'];
    const CLAWD_THINKING_FRAMES = ['·', '✢', '✳', '∗', '✻', '✽', '✻', '∗', '✳', '✢'];
    const CLAWD_ERROR_OFFSETS = [-2, 2, -2, 2, 0];

    // Build a 48x36 fine-pixel frame (2px/cell = 96x72 SVG) anchored to Clawd's
    // fixed 24x16 standing box at cols 14..37, rows 20..35 (48x32px).
    // When mirror=true, x=0..23 maps to cols 37..14 so props at x>=24 extend to
    // Clawd's LEFT along the chat composer's top edge without shifting Clawd's feet.
    function buildClawdFrame(patchRows, options = {}) {
      const anchorLeft = options.anchorLeft ?? 0;
      const mirror = options.mirror === true;
      const bottomRow = options.bottomRow ?? (CLAWD_ROWS - 1);
      const grid = Array.from({ length: CLAWD_ROWS }, () => Array(CLAWD_COLS).fill('.'));
      const topRow = bottomRow - patchRows.length + 1;
      for (let py = 0; py < patchRows.length; py += 1) {
        const gy = topRow + py;
        if (gy < 0 || gy >= CLAWD_ROWS) continue;
        const line = patchRows[py];
        for (let px = 0; px < line.length; px += 1) {
          const ch = line[px];
          if (ch === '.') continue;
          const gx = mirror
            ? (CLAWD_ANCHOR_X + CLAWD_BODY_COLS - 1) - (px - anchorLeft)
            : CLAWD_ANCHOR_X + (px - anchorLeft);
          if (gx >= 0 && gx < CLAWD_COLS) grid[gy][gx] = ch;
        }
      }
      if (Array.isArray(options.overlays)) {
        for (const ov of options.overlays) {
          for (let oy = 0; oy < ov.rows.length; oy += 1) {
            const gy = ov.y + oy;
            if (gy < 0 || gy >= CLAWD_ROWS) continue;
            const line = ov.rows[oy];
            for (let ox = 0; ox < line.length; ox += 1) {
              const ch = line[ox];
              if (ch !== '.' && ov.x + ox >= 0 && ov.x + ox < CLAWD_COLS) {
                grid[gy][ov.x + ox] = ch;
              }
            }
          }
        }
      }
      return grid;
    }

    // Authentic 24x16 fine-pixel standing Clawd (48x32px at 2px/cell):
    // 16-col torso, 4-col side arms, 2x2 solid #141413 eyes, four 2x4 legs.
    const CLAWD_STAND_PATCH = [
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCEECCCCCCCCEECC....',
      '....CCEECCCCCCCCEECC....',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
    ];
    const CLAWD_BASE_MATRIX = buildClawdFrame(CLAWD_STAND_PATCH);

    const CLAWD_SQUASH_MATRIX = buildClawdFrame([
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCEECCCCCCCCEECC....',
      '....CCEECCCCCCCCEECC....',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCC',
      '....CCCCCCCCCCCCCCCC....',
      '...CCCCCCCCCCCCCCCCCC...',
      '...CC..CCCCCCCCCC..CC...',
      '...CCC.CCC....CCC.CCC...',
      '....CC..CC....CC..CC....',
    ]);

    // Idle in-place micro-animations (feet stay anchored on cols 14..37, row 35):
    // 1) LookingAround: turn head left (right dark shadow) -> turn right -> center
    const CLAWD_IDLE_LOOK_FRAMES = [
      buildClawdFrame([
        '.....CCCCCCCCCCCCCC.....',
        '....CEECCCCC..CCEECCS...',
        '....CEECCCCCCCCCEECCS...',
        '....CCCCCCCCCCCCCCCCS...',
        '....CCCCCCCCCCCCCCCCS...',
        '.CCSCCCCCCCCCCCCCCCCCCCS',
        '.CCSCCCCCCCCCCCCCCCCCCCS',
        '.CCSCCCCCCCCCCCCCCCCCCCS',
        '.CCSCCCCCCCCCCCCCCCCCCCS',
        '....CCCCCCCCCCCCCCCCS...',
        '....CCCCCCCCCCCCCCCCS...',
        '....CCCCCCCCCCCCCCCCS...',
        '....CC..CC....CC..CCS...',
        '....CC..CC....CC..CCS...',
        '....CC..CC....CC..CCS...',
        '....CC..CC....CC..CCS...',
      ]),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....EECCCCCCCCEECCSS....',
        '....EECCCCCCCCEECCSS....',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
      ]),
      CLAWD_BASE_MATRIX,
      buildClawdFrame([
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....EECCCCCCCCEECCSS....',
        '....EECCCCCCCCEECCSS....',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '..CSCCCCCCCCCCCCCCCCCCSS',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CCCCCCCCCCCCCCSS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
        '....CC..CC....CC..SS....',
      ], { mirror: true }),
      CLAWD_SQUASH_MATRIX,
      CLAWD_BASE_MATRIX,
    ];

    // 2) Swaying in place: gentle crouch + slight torso lean left/right without walking away
    const CLAWD_IDLE_SWAY_FRAMES = [
      CLAWD_SQUASH_MATRIX,
      buildClawdFrame([
        '...CCCCCCCCCCCCCCCC.....',
        '...CCCCCCCCCCCCCCCC.....',
        '...CCEECCCCCCCCEECC.....',
        '...CCEECCCCCCCCEECC.....',
        'CCCCCCCCCCCCCCCCCCCCCCC.',
        'CCCCCCCCCCCCCCCCCCCCCCC.',
        'CCCCCCCCCCCCCCCCCCCCCCC.',
        'CCCCCCCCCCCCCCCCCCCCCCC.',
        '...CCCCCCCCCCCCCCCC.....',
        '...CCCCCCCCCCCCCCCC.....',
        '...CCCCCCCCCCCCCCCC.....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ]),
      CLAWD_SQUASH_MATRIX,
      buildClawdFrame([
        '.....CCCCCCCCCCCCCCCC...',
        '.....CCCCCCCCCCCCCCCC...',
        '.....CCEECCCCCCCCEECC...',
        '.....CCEECCCCCCCCEECC...',
        '.CCCCCCCCCCCCCCCCCCCCCCC',
        '.CCCCCCCCCCCCCCCCCCCCCCC',
        '.CCCCCCCCCCCCCCCCCCCCCCC',
        '.CCCCCCCCCCCCCCCCCCCCCCC',
        '.....CCCCCCCCCCCCCCCC...',
        '.....CCCCCCCCCCCCCCCC...',
        '.....CCCCCCCCCCCCCCCC...',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ]),
      CLAWD_BASE_MATRIX,
    ];

    // Authentic 1:1 Claude Laptop animation (mirrored so Clawd stays fixed at the
    // top-right of the composer, turns LEFT toward the composer interior, pulls out
    // the minimalist 1px/2px #8b8b8b line-art laptop, sets it on the left composer
    // edge, crouches, types rapidly, and packs it away on exit).
    const CLAWD_LAPTOP_IN_FRAMES = [
      // 0: crouch & squint-blink before pulling out laptop
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        '......EEECCCCCCCEECC..............',
        '....CCCCCCCCCCCCCCCCCCC...........',
        '....CCCCCCCCCCCCCCCCCCC...........',
        '....CCCCCCCCCCCCCCCCCC............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
      ], { mirror: true }),
      // 1: pull minimalist line-art laptop up from behind head
      buildClawdFrame([
        '..........................L.......',
        '..........................L.......',
        '..........................L.......',
        '..........................L.......',
        '.....................LLLLLL.......',
        '....................CCCC..........',
        '....CCCCCCCCCCCCCCCCCCCC..........',
        '....CCCCCCCCCCCCCCCCCCCC..........',
        '....CCEECCCCCCCCEECCCCCC..........',
        '....CCEECCCCCCCCEECC..............',
        '....CCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        'CCCCCCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
      ], { mirror: true }),
      // 2: swing laptop forward and unfold lid
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC..............',
        '....CCCCCCCCCCCCCCCC..............',
        '....CCEECCCCCCCCEECC..........LL..',
        'CCCCCCEECCCCCCCCEECC.........LLLL.',
        'CCCCCCCCCCCCCCCCCCCCCC......LLLL..',
        'CCCCCCCCCCCCCCCCCCCCCCC....LLLL...',
        'CCCCCCCCCCCCCCCCCCCCCCLLLLLLLL....',
        '....CCCCCCCCCCCCCCCCCCLLLLLL......',
        '....CCCCCCCCCCCCCCCCCCCC..........',
        '....CCCCCCCCCCCCCCCCCCCC..........',
        '....CCCCCCCCCCCCCCCC.... ..........'.replace(' ', ''),
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
        '....CC..CC....CC..CC..............',
      ], { mirror: true }),
      // 3: excited hop with raised arms as open line-art laptop lands on composer edge
      buildClawdFrame([
        '........CCCC......CCCC............',
        '........CCCC......CCCC............',
        '.......CCCCC......CCCCC...........',
        '.....SSCCCCCCCCCCCCCCCC...........',
        '.....SSCCCCCCCCCCCCCCCC...........',
        '.....SSCCCCCCCCCCCCCCCC...........',
        '.....SSCCCCCCCCCCCCCC.............',
        '.....SSCEECCCCCCCCEEC.............',
        '.....SSCEECCCCCCCCEEC.............',
        '.....SSCCCCCCCCCCCCCC.............',
        '.....SSCCCCCCCCCCCCCC.............',
        '.....SSCCCCCCCCCCCCCC.............',
        '.....SSCCCCCCCCCCCCCC.............',
        '.....SSCCCCCCCCCCCCCC...........L.',
        '.....SSCCCCCCCCCCCCCC..........LL.',
        '.....SSCCCCCCCCCCCCCC.........LL..',
        '.....SC..CC....CC..CC........LL...',
        '.....SC..CC....CC..CC.......LL....',
        '.....SC..CC....CC..CC..LLLLLL.....',
        '.....SC..CC....CC..CC.............',
      ], { mirror: true }),
      // 4: settle into side-profile typing crouch facing the laptop
      buildClawdFrame([
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCS...........',
        '......SSSSCCCCCCCCCCCCSCC.........',
        '......SSSSCCEECCCCCCEESCCC........',
        '......SSSSCCEECCCCCCEESCCC........',
        '......SSSSCCCCCCCCCCCCSSSC........',
        '......SSSSCCCCCCCCCCCCSSSS........',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCCCCC......L.',
        '......SSSSCCCCCCCCCCCCCCCC.....LL.',
        '......SS..CC....CC..CCCCCC....LL..',
        '......SS..CC....CC..CCCCCC...LL...',
        '.....SSS.CCC...CCC.CCCCCCC..LL....',
        '.....SS..CC....CC..CC..LLLLLL.....',
      ], { mirror: true }),
    ];

    const CLAWD_LAPTOP_LOOP_FRAMES = [
      // Loop 0: paws poised high, crisp 45-deg minimalist line-art laptop on left composer edge
      buildClawdFrame([
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCCCC.........',
        '......SSSSCCCCCCCCCCCCCCCS......L.',
        '......SSSSCCCCCCCCCCCCCCCS.....LL.',
        '......SSSSCCCCCCCCCCCCCCCS....LL..',
        '......SSSSCCCCCCCCCCCCSSSS...LL...',
        '......SS..CC....CC..CC......LL....',
        '.....SSS.CCC...CCC.CCC.LLLLLL.....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Loop 1: front paw strikes down hard! Body leans forward 1 sub-pixel, laptop presses flush
      buildClawdFrame([
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCCCCCCCCCCCCCC........',
        '.......SSSSCCCCCCCCCCCCCCC........',
        '.......SSSSCCCCCCCCCCCCCCC........',
        '.......SSSSCCCCCCCCCCCCCCC......L.',
        '.......SSSSCCCCCCCCCCCC........LL.',
        '.......SSSSCCCCCCCCCCCCSSSS...LL..',
        '......SS..CC....CC..CCSSSS...LL...',
        '.....SSS.CCC...CCC.CCCSSSS..LL....',
        '.....SS..CC....CC..CC..LLLLLL.....',
      ], { mirror: true }),
      // Loop 2: left paw rebounds up, right paw taps forward
      buildClawdFrame([
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCCCCC........',
        '......SSSSCCCCCCCCCCCCCCCC......L.',
        '......SSSSCCCCCCCCCCCCCCSS.....LL.',
        '......SSSSCCCCCCCCCCCC..SS....LL..',
        '......SSSSCCCCCCCCCCCCCCC....LL...',
        '......SS..CC....CC..CCCCC...LL....',
        '.....SSS.CCC...CCC.CCC..LLLLLL....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Loop 3: rapid double-tap press, body dips slightly into focus
      buildClawdFrame([
        '..................................',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCCSSSS.....L.',
        '.......SSSSCCCCCCCCCCCCSSSS....LL.',
        '.......SSSSCCCCCCCCCCCCCCCC...LL..',
        '.......SSSSCCCCCCCCCCCCCCCC..LL...',
        '......SS..CC....CC..CC..CC..LL....',
        '.....SSS.CCC...CCC.CCC..LLLLLL....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Loop 4: paws lift briefly as Clawd reads the screen
      buildClawdFrame([
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCCC..........',
        '......SSSSCCCCCCCCCCCCCC........L.',
        '......SSSSCCCCCCCCCCCCCCC......LL.',
        '......SSSSCCCCCCCCCCCCCCC.....LL..',
        '......SSSSCCCCCCCCCCCCSS.....LL...',
        '......SS..CC....CC..CC......LL....',
        '.....SSS.CCC...CCC.CCC.LLLLLL.....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Loop 5: fast paw flurries — upper paw extends toward screen
      buildClawdFrame([
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCCCCCCCCCCCCCCC.......',
        '.......SSSSCCCCCCCCCCCCCCCC.......',
        '.......SSSSCCCCCCCCCCCCCSS......L.',
        '.......SSSSCCCCCCCCCCCC........LL.',
        '.......SSSSCCCCCCCCCCCCCCC....LL..',
        '.......SSSSCCCCCCCCCCCCCCC...LL...',
        '......SS..CC....CC..CC..CC..LL....',
        '.....SSS.CCC...CCC.CCC.LLLLLL.....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Loop 6: heavy Enter-key slam! Laptop base hits row 35
      buildClawdFrame([
        '..................................',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCCCCCCCCCCC...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCEECCCCCCEE...........',
        '.......SSSSCCCCCCCCCCCCCCC........',
        '.......SSSSCCCCCCCCCCCCCCC........',
        '.......SSSSCCCCCCCCCCCCCCC......L.',
        '.......SSSSCCCCCCCCCCCC........LL.',
        '.......SSSSCCCCCCCCCCCCSSSS...LL..',
        '......SS..CC....CC..CCSSSS...LL...',
        '.....SSS.CCC...CCC.CCCSSSS..LL....',
        '.....SS..CC....CC..CC..LLLLLL.....',
      ], { mirror: true }),
      // Loop 7: light rebound back to poised stance
      buildClawdFrame([
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCEECCCCCCEE............',
        '......SSSSCCCCCCCCCCCC............',
        '......SSSSCCCCCCCCCCCCCSS.........',
        '......SSSSCCCCCCCCCCCCCSS.......L.',
        '......SSSSCCCCCCCCCCCCCCC......LL.',
        '......SSSSCCCCCCCCCCCCCCC.....LL..',
        '......SSSSCCCCCCCCCCCCSS.....LL...',
        '......SS..CC....CC..CC......LL....',
        '.....SSS.CCC...CCC.CCC.LLLLLL.....',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
    ];

    const CLAWD_LAPTOP_OUT_FRAMES = [
      // Out 0: fold laptop lid shut
      buildClawdFrame([
        '.....SSSSCCCCCCCCCCCC.............',
        '.....SSSSCCCCCCCCCCCCS............',
        '.....SSSSCCEECCCCCCEESCC..........',
        '.....SSSSCCEECCCCCCEESCC.......L..',
        '.....SSSSCCCCCCCCCCCCSSSC.....LL..',
        '.....SSSSCCCCCCCCCCCCSSSS....LL...',
        '.....SSSSCCCCCCCCCCCCCC.....LL....',
        '.....SSSSCCCCCCCCCCCCCCCC..LL.....',
        '.....SSSSCCCCCCCCCCCCCCCCLLL......',
        '......SS..CC....CC.CCCCCCC........',
        '......SS..CC....CC..CCCCCC........',
        '.....SSS.CCC...CCC.CCCCCCC........',
        '.....SS..CC....CC..CC.............',
      ], { mirror: true }),
      // Out 1: tuck folded laptop behind back & turn front
      buildClawdFrame([
        '....SSCCCCCCCCCCCCCC..............',
        '....SSCCCCCCCCCCCCCC..............',
        '....SSCCEECCCCCCCCEE..............',
        '....SSSSEECCCCCCCCEE..............',
        '..CCCCCSCCCCCCCCCCCCCCLL..........',
        '..CCCCCSCCCCCCCCCCCCCCCLL.........',
        '..CCCCCSCCCCCCCCCCCCCCCCLL........',
        '....SSSSCCCCCCCCCCCCCCCCLL........',
        '....SSCCCCCCCCCCCCCCCLLLL.........',
        '....SSCCCCCCCCCCCCCC..............',
        '....SS..CC....CC..CC..............',
        '....SS..CC....CC..CC..............',
        '....SS..CC....CC..CC..............',
        '....SS..CC....CC..CC..............',
      ], { mirror: true }),
      CLAWD_SQUASH_MATRIX,
    ];

    // Retro teal CRT Desktop (mirrored to face LEFT so monitor sits cleanly on the composer)
    const CLAWD_DESKTOP_IN_FRAMES = [
      CLAWD_SQUASH_MATRIX,
      buildClawdFrame([
        '....SSSCCCCCCCCCCCCCC...............',
        '....SSSCCCCCCCCCCCCCC...............',
        '....SSSCCEECCCCCCCCEE...............',
        '....SSSCCEECCCCCCCCEE......MMMMMM...',
        '....SSSCCCCCCCCCCCCCC.....MDDDDDDM..',
        '....SSSCCCCCCCCCCCCCC.....MDDDDDDM..',
        '....SSSCCCCCCCCCCCCCC.....MDDDDDDM..',
        '....SSSCCCCCCCCCCCCCC.....MMMMMMTT..',
        '....SSSCCCCCCCCCCCCCC......TTTTTT...',
        '....SSSCCCCCCCCCCCCCC...............',
        '....SSSCCCCCCCCCCCCCC...............',
        '....SS..CC....CC..CC................',
        '....SS..CC....CC..CC................',
        '....SS..CC....CC..CC................',
        '....SS..CC....CC..CC................',
      ], { mirror: true }),
    ];
    const CLAWD_DESKTOP_FRAMES = [
      buildClawdFrame([
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCEECCCCCCCCE...............',
        '.....SSSCCEECCCCCCCCE.....MMMMMMTT..',
        '.....SSSCCCCCCCCCCCCC....MDDDDDDMTTT.',
        '.....SSSCCCCCCCCCCCCCSSS.MDGDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSS.MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCSSSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MMMMMMTTTTT.',
        '.....SSSCCCCCCCCCCCCCC...TTTTTDDDD..',
        '.....SS..CC....CCCSCCCCMMMMMMTTTTTTT',
        '....SSS.CCC...CCC.CSSCCMTMTTMTTTTTTT',
        '....SS..CC....CC..CCMTMTMTTTMTTTTTTT',
      ], { mirror: true }),
      buildClawdFrame([
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCEECCCCCCCCE...............',
        '.....SSSCCEECCCCCCCCE.....MMMMMMTT..',
        '.....SSSCCCCCCCCCCCCC....MDGGGGDMTTT.',
        '.....SSSCCCCCCCCCCCCCSSS.MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSS.MDGGDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCSSSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MMMMMMTTTTT.',
        '.....SSSCCCCCCCCCCCCCC...TTTTTDDDD..',
        '.....SS..CC....CCCCCCCCMMMMMMTTTTTTT',
        '....SSS.CCC...CCC.CCCCCMTMTTMTTTTTTT',
        '....SS..CC....CC..CCMTMTMTTTMTTTTTTT',
      ], { mirror: true }),
      buildClawdFrame([
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCEECCCCCCCCE...............',
        '.....SSSCCEECCCCCCCCE.....MMMMMMTT..',
        '.....SSSCCCCCCCCCCCCC....MDDDDDDMTTT.',
        '.....SSSCCCCCCCCCCCCCSSS.MDGGDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSS.MDGGGGDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCSSSSSMDGDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MMMMMMTTTTT.',
        '.....SSSCCCCCCCCCCCCCC...TTTTTDDDD..',
        '.....SS..CC....CCCSCCCCMMMMMMTTTTTTT',
        '....SSS.CCC...CCC.CSSCCMTMTTMTTTTTTT',
        '....SS..CC....CC..CCMTMTMTTTMTTTTTTT',
      ], { mirror: true }),
      buildClawdFrame([
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCCCCCCCCCCCC...............',
        '.....SSSCCEECCCCCCCCE...............',
        '.....SSSCCEECCCCCCCCE.....MMMMMMTT..',
        '.....SSSCCCCCCCCCCCCC....MDGDDDDMTTT.',
        '.....SSSCCCCCCCCCCCCCSSS.MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSS.MDGGGDDMTTTT',
        '.....SSSCCCCCCCCCCCCCSSSMDGDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCSSSSSMDDDDDDMTTTT',
        '.....SSSCCCCCCCCCCCCCC..MMMMMMTTTTT.',
        '.....SSSCCCCCCCCCCCCCC...TTTTTDDDD..',
        '.....SS..CC....CCCCCCCCMMMMMMTTTTTTT',
        '....SSS.CCC...CCC.CCCCCMTMTTMTTTTTTT',
        '....SS..CC....CC..CCMTMTMTTTMTTTTTTT',
      ], { mirror: true }),
    ];
    const CLAWD_DESKTOP_OUT_FRAMES = [
      CLAWD_DESKTOP_IN_FRAMES[1],
      CLAWD_SQUASH_MATRIX,
    ];

    // Authentic Thinking bubble pose: head tilt + floating pixel thought bubbles (· -> o -> O)
    const CLAWD_THINKING_BUBBLE_FRAMES = [
      buildClawdFrame(CLAWD_STAND_PATCH, {
        overlays: [{ x: 14, y: 15, rows: ['II', 'II'] }],
      }),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '...CCEECCCCCCCCEECCC....',
        '...CCEECCCCCCCCEECCC....',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 15, y: 16, rows: ['II'] },
          { x: 11, y: 10, rows: ['.II.', 'I..I', 'I..I', '.II.'] },
        ],
      }),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '....CE..ECCCCCCE..EC....',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 15, y: 16, rows: ['II'] },
          { x: 12, y: 11, rows: ['.II.', 'I..I', '.II.'] },
          { x: 8, y: 3, rows: ['..IIII..', '.I....I.', 'I......I', 'I......I', '.I....I.', '..IIII..'] },
        ],
      }),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '....CE..ECCCCCCE..EC....',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 9, y: 2, rows: ['..IIII..', '.I....I.', 'I......I', '.I....I.', '..IIII..'] },
        ],
      }),
    ];

    // Music jamming: pixel headphones + happy crescent eyes (^ ^) + floating eighth notes
    const CLAWD_MUSIC_FRAMES = [
      buildClawdFrame([
        '.....IIIIIIIIIIIIII.....',
        '....IICCCCCCCCCCCCII....',
        '...IIICCCCCCCCCCCCIII...',
        '..IIIICCEECCCCCCEEIIII..',
        '..IIICE..ECCCCE..ECIII..',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '...CCCCCCCCCCCCCCCCCC...',
        '...CC..CC....CC..CC.....',
        '...CC..CC....CC..CC.....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [{ x: 10, y: 11, rows: ['..IIII', '..I..I', '..I..I', 'III..I', 'II..II'] }],
      }),
      buildClawdFrame([
        '.....IIIIIIIIIIIIII.....',
        '....IICCCCCCCCCCCCII....',
        '...IIICCCCCCCCCCCCIII...',
        '..IIIICCEECCCCCCEEIIII..',
        '..IIICE..ECCCCE..ECIII..',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '.....CCCCCCCCCCCCCCCCCC.',
        '.....CC..CC....CC..CC...',
        '.....CC..CC....CC..CC...',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [{ x: 36, y: 9, rows: ['..IIII', '..I..I', 'III..I', 'II..II'] }],
      }),
    ];

    // Happy celebration: crescent smile eyes (^ ^) + raised arms + twinkling pixel sparkles (+)
    const CLAWD_HAPPY_FRAMES = [
      buildClawdFrame([
        'CCC..................CCC',
        'CCC..................CCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '..CCCCEECCCCCCCCEECCCC..',
        '....CE..ECCCCCCE..EC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 9, y: 14, rows: ['.I.', 'III', '.I.'] },
          { x: 39, y: 11, rows: ['.I.', 'III', '.I.'] },
        ],
      }),
      buildClawdFrame([
        'CCC..................CCC',
        'CCC..................CCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '..CCCCEECCCCCCCCEECCCC..',
        '....CE..ECCCCCCE..EC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '........................',
      ], {
        overlays: [
          { x: 8, y: 11, rows: ['..I..', '..I..', 'IIIII', '..I..', '..I..'] },
          { x: 40, y: 15, rows: ['.I.', 'III', '.I.'] },
        ],
      }),
    ];

    // Hula skirt (30x16, anchorLeft=3 so Clawd's feet stay fixed at cols 14..37)
    const CLAWD_HULA_FRAMES = [
      buildClawdFrame([
        '.........SCCCCCCCCCCCCCCC.....',
        '.........SCCCCCCCCCCCCCCC.....',
        '.........SCCEECCCCCCCCEEC.....',
        '.....SCCCCCE..ECCCCCCE..ESCCC.',
        '.....SCCCCCCCCCCCCCCCCCCCSCCC.',
        '.....SCCCCCCCCCCCCCCCCCCCSCCC.',
        '.....SCCCCCCCCCCCCCCCCCCCSCCC.',
        '........SSCCCCCCCCCCCCCCC.....',
        '........SSCCCCCCCCCCCCCCC.....',
        '........SSCCCCCCCCCCCCCCC.....',
        '........UUUUUUUUUUUUUUUUU.....',
        '........UYUVUVYUVVUYVUVUUY.Y..',
        '........UYUVUVYUVVUYVUUVUUY...',
        '........CCYUVUVYUVVUYVVCC.....',
        '.......CCC.CCC...CCC.CC.......',
        '.......CC..CC....CC..CC.......',
      ], { anchorLeft: 3 }),
      buildClawdFrame([
        '..........SCCCCCCCCCCCCCCC....',
        '..........SCCCCCCCCCCCCCCC....',
        '..........SCCEECCCCCCCCEEC....',
        '..........SCE..ECCCCCCE..E....',
        '......SCCCCCCCCCCCCCCCCCCCSCCC',
        '......SCCCCCCCCCCCCCCCCCCCSCCC',
        '......SCCCCCCCCCCCCCCCCCCCSCCC',
        '......SCCCCCCCCCCCCCCCCCCCSCCC',
        '.........SSCCCCCCCCCCCCCCC....',
        '.........SSCCCCCCCCCCCCCCC....',
        '.........UUUUUUUUUUUUUUUUU....',
        '.........YUUVUVYUVVUYVUVUY....',
        '........YCUCCVUVYUVVUYVUVUY...',
        '.......YCUCCVUVYUVVUYVUVUY....',
        '.......CCC.CCC...CCC.CCC......',
        '.......CC..CC....CC..CC.......',
      ], { anchorLeft: 3 }),
    ];

    // Waving in place (24x20, authentic raised right paw with SSSS wrist crease)
    const CLAWD_WAVE_FRAMES = [
      buildClawdFrame([
        '................CCCC....',
        '................CCCC....',
        '................SSSS....',
        '............CCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ]),
      buildClawdFrame([
        '..............CCCC......',
        '..............CCCC......',
        '...............SSSS.....',
        '............CCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        'CCCCCCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ]),
    ];

    // Single-click directional poke & jump reactions
    const CLAWD_POKE_LEFT_MATRIX = buildClawdFrame([
      '......CCCCCCCCCCCCCCCC..',
      '......CCCCCCCCCCCCCCCC..',
      '......CCEECCCCCCCCEECC..',
      '......CE..ECCCCCCE..EC..',
      '..CCCCCCCCCCCCCCCCCCCCCC',
      '..CCCCCCCCCCCCCCCCCCCCCC',
      '..CCCCCCCCCCCCCCCCCCCCCC',
      '..CCCCCCCCCCCCCCCCCCCCCC',
      '......CCCCCCCCCCCCCCCC..',
      '......CCCCCCCCCCCCCCCC..',
      '......CCCCCCCCCCCCCCCC..',
      '.....CCCCCCCCCCCCCCCC...',
      '.....CC..CC....CC..CC...',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
    ]);
    const CLAWD_POKE_RIGHT_MATRIX = buildClawdFrame([
      '..CCCCCCCCCCCCCCCC......',
      '..CCCCCCCCCCCCCCCC......',
      '..CCEECCCCCCCCEECC......',
      '..CE..ECCCCCCE..EC......',
      'CCCCCCCCCCCCCCCCCCCCCC..',
      'CCCCCCCCCCCCCCCCCCCCCC..',
      'CCCCCCCCCCCCCCCCCCCCCC..',
      'CCCCCCCCCCCCCCCCCCCCCC..',
      '..CCCCCCCCCCCCCCCC......',
      '..CCCCCCCCCCCCCCCC......',
      '..CCCCCCCCCCCCCCCC......',
      '...CCCCCCCCCCCCCCCC.....',
      '...CC..CC....CC..CC.....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
    ]);
    const CLAWD_JUMP_AIR_MATRIX = buildClawdFrame([
      '....CCCC........CCCC....',
      '....CCCC........CCCC....',
      '....CCCC........CCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCEECCCCCCCCEECC....',
      '....CE..ECCCCCCE..EC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CCCCCCCCCCCCCCCC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '....CC..CC....CC..CC....',
      '........................',
      '........................',
      '........................',
    ]);

    // Picked up / Dragging (authentic img-36 pose: crisp right-angle raised arms, tall wide eyes, dangling legs)
    const CLAWD_DRAG_FRAMES = [
      buildClawdFrame([
        'CCC..................CCC',
        'CCC..................CCC',
        'CCC..................CCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '..CCCCEECCCCCCCCEECCCC..',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '...CC...CC....CC...CC...',
        '...CC...CC....CC...CC...',
        '..CC....CC....CC....CC..',
        '........................',
      ]),
      buildClawdFrame([
        'CCC..................CCC',
        'CCC..................CCC',
        'CCC..................CCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '..CCCCEECCCCCCCCEECCCC..',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '.....CC..CC..CC..CC.....',
        '.....CC..CC..CC..CC.....',
        '......CC.CC..CC.CC......',
        '........................',
      ]),
    ];

    // Parachuting body (hands raised at cols 18..21 and 30..33, row 15 to hold canopy cords)
    const CLAWD_PARACHUTE_BODY_FRAMES = [
      buildClawdFrame([
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '...CC...CC....CC...CC...',
        '...CC...CC....CC...CC...',
        '..CC....CC....CC....CC..',
        '........................',
      ]),
      buildClawdFrame([
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCC........CCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '....CCEECCCCCCCCEECC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '.....CC..CC..CC..CC.....',
        '.....CC..CC..CC..CC.....',
        '......CC.CC..CC.CC......',
        '........................',
      ]),
    ];

    // 48x22 fine-pixel striped dome parachute canopy; bottom cords converge to cols 18..21 & 30..33
    const CLAWD_PARACHUTE_CANOPY = [
      '..................CCCCWWWWCCCC..................',
      '..............CCCCWWWWCCCCWWWWCCCC..............',
      '...........CCCWWWWWWCCCCCCCCWWWWWWCCC...........',
      '.........CCCWWWWWWWWCCCCCCCCWWWWWWWWCCC.........',
      '........CCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCC........',
      '.......CCCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCCC.......',
      '......CCCCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCCCC......',
      '.....CCCCCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCCCCC.....',
      '.....CCCCCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCCCCC.....',
      '.....CCCCCCCWWWWWWWWCCCCCCCCWWWWWWWWCCCCCCC.....',
      '.....CCCCCWWWWWWWWCCCCCCCCCCCCWWWWWWWWCCCCC.....',
      '......CC......RR.......RR.......RR......CC......',
      '.......R.......R.......RR.......R.......R.......',
      '........R.......R......RR......R.......R........',
      '.........R......R.....R..R.....R......R.........',
      '..........R......R....R..R....R......R..........',
      '...........R.....R...R....R...R.....R...........',
      '............R.....R..R....R..R.....R............',
      '.............R....R.R......R.R....R.............',
      '..............R...R.R......R.R...R..............',
      '...............R..RR........RR..R...............',
      '................RRRR........RRRR................',
    ].map(row => {
      // Shift canopy +2 cols right so its center aligns with standing body center (col 26 instead of 24)
      const trimmed = `..${row.slice(0, 46)}`;
      return trimmed.split('');
    });

    // Error state: crisp 3x3 'x x' dizzy pixel eyes + exclamation '!' above head
    const CLAWD_ERROR_FRAMES = [
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CE.ECCCCCCCCE.EC....',
        '....CCECCCCCCCCCCECC....',
        '....CE.ECCCCCCCCE.EC....',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        'CCCCCCCCCCCCCCCCCCCCCCCC',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [{ x: 25, y: 11, rows: ['II', 'II', 'II', 'II', '..', 'II', 'II'] }],
      }),
    ];

    // Sleeping state: crouched low on composer with closed slit eyes + pixel Z / z rising
    const CLAWD_ASLEEP_FRAMES = [
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '....CCCCCCCCCCCCCCCC....',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [{ x: 13, y: 19, rows: ['II'] }],
      }),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 14, y: 20, rows: ['I'] },
          { x: 10, y: 13, rows: ['IIII', '..I.', '.I..', 'IIII'] },
        ],
      }),
      buildClawdFrame([
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CCEECCCCCCCCEECC....',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '.CCCCCCCCCCCCCCCCCCCCCC.',
        '....CCCCCCCCCCCCCCCC....',
        '....CCCCCCCCCCCCCCCC....',
        '....CC..CC....CC..CC....',
        '....CC..CC....CC..CC....',
      ], {
        overlays: [
          { x: 11, y: 14, rows: ['III', '.I.', 'III'] },
          { x: 7, y: 6, rows: ['IIIII', '...I.', '..I..', '.I...', 'IIIII'] },
        ],
      }),
    ];

    const CLAWD_PALETTE = {
      C: 'currentColor',
      S: 'var(--clawd-shadow, #be684d)',
      E: '#141413',
      L: 'var(--clawd-laptop, #8b8b8b)',
      I: 'var(--clawd-ink, #a8a59c)',
      T: '#378f75',
      M: '#77c3ab',
      D: '#0b4539',
      G: '#efb154',
      U: '#3a6b1d',
      V: '#599036',
      Y: '#7cb456',
      W: 'var(--clawd-canopy, #f4f0e6)',
      R: 'var(--clawd-cord, #9e978d)',
    };

    const CLAWD_STATE_KEYS = {
      IDLE: 'clawd.state.idle',
      IDLE_LOOK: 'clawd.state.idle',
      IDLE_SWAY: 'clawd.state.idle',
      IDLE_WAVE: 'clawd.state.wave',
      THINKING: 'clawd.state.thinking',
      THINKING_POSE: 'clawd.state.thinking',
      WORKING: 'clawd.state.working',
      WAITING: 'clawd.state.waiting',
      ASLEEP: 'clawd.state.asleep',
      ERROR: 'clawd.state.error',
      INTERACT_JUMP: 'clawd.state.interact',
      POKE_LEFT: 'clawd.state.poke',
      POKE_RIGHT: 'clawd.state.poke',
      DRAGGING: 'clawd.state.dragging',
      FALLING: 'clawd.state.falling',
      PARACHUTE: 'clawd.state.parachute',
      LAPTOP_IN: 'clawd.state.laptop',
      LAPTOP: 'clawd.state.laptop',
      LAPTOP_OUT: 'clawd.state.laptop',
      DESKTOP_IN: 'clawd.state.desktop',
      DESKTOP: 'clawd.state.desktop',
      DESKTOP_OUT: 'clawd.state.desktop',
      MUSIC: 'clawd.state.music',
      HAPPY: 'clawd.state.happy',
      HULA: 'clawd.state.hula',
      WAVE: 'clawd.state.wave',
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

    // Clawd stays at a fixed station on the composer top-right edge in Claude
    // rather than wandering across the input bar automatically.
    function clawdMotionFor() {
      return { allowed: false, min: 0, max: 0 };
    }

    function applyNaturalBlink(frame) {
      // Turn 2x2 square dark eyes into 2x1 horizontal blink slits by filling top eye row with clay 'C'
      for (let y = 0; y < frame.length - 1; y += 1) {
        for (let x = 0; x < frame[y].length; x += 1) {
          if (frame[y][x] === 'E' && frame[y + 1][x] === 'E') {
            frame[y][x] = 'C';
          }
        }
      }
    }

    function generateClawdFrame(state, tick, isBlinking) {
      const idx = Math.abs(tick);
      let source = CLAWD_BASE_MATRIX;
      if (state === 'ASLEEP') {
        source = CLAWD_ASLEEP_FRAMES[idx % CLAWD_ASLEEP_FRAMES.length];
      } else if (state === 'ERROR') {
        source = CLAWD_ERROR_FRAMES[idx % CLAWD_ERROR_FRAMES.length];
      } else if (state === 'PARACHUTE') {
        source = CLAWD_PARACHUTE_BODY_FRAMES[idx % CLAWD_PARACHUTE_BODY_FRAMES.length];
      } else if (state === 'DRAGGING' || state === 'FALLING') {
        source = CLAWD_DRAG_FRAMES[idx % CLAWD_DRAG_FRAMES.length];
      } else if (state === 'POKE_LEFT') {
        source = idx === 0 || idx === 3 ? CLAWD_SQUASH_MATRIX : CLAWD_POKE_LEFT_MATRIX;
      } else if (state === 'POKE_RIGHT') {
        source = idx === 0 || idx === 3 ? CLAWD_SQUASH_MATRIX : CLAWD_POKE_RIGHT_MATRIX;
      } else if (state === 'INTERACT_JUMP') {
        const phase = Math.min(3, Math.max(0, tick));
        source = (phase === 0 || phase === 3) ? CLAWD_SQUASH_MATRIX : CLAWD_JUMP_AIR_MATRIX;
      } else if (state === 'LAPTOP_IN') {
        source = CLAWD_LAPTOP_IN_FRAMES[Math.min(CLAWD_LAPTOP_IN_FRAMES.length - 1, idx)];
      } else if (state === 'LAPTOP_OUT') {
        source = CLAWD_LAPTOP_OUT_FRAMES[Math.min(CLAWD_LAPTOP_OUT_FRAMES.length - 1, idx)];
      } else if (state === 'LAPTOP' || state === 'WORKING') {
        source = CLAWD_LAPTOP_LOOP_FRAMES[idx % CLAWD_LAPTOP_LOOP_FRAMES.length];
      } else if (state === 'DESKTOP_IN') {
        source = CLAWD_DESKTOP_IN_FRAMES[Math.min(CLAWD_DESKTOP_IN_FRAMES.length - 1, idx)];
      } else if (state === 'DESKTOP_OUT') {
        source = CLAWD_DESKTOP_OUT_FRAMES[Math.min(CLAWD_DESKTOP_OUT_FRAMES.length - 1, idx)];
      } else if (state === 'DESKTOP') {
        source = CLAWD_DESKTOP_FRAMES[idx % CLAWD_DESKTOP_FRAMES.length];
      } else if (state === 'THINKING' || state === 'THINKING_POSE') {
        source = CLAWD_THINKING_BUBBLE_FRAMES[idx % CLAWD_THINKING_BUBBLE_FRAMES.length];
      } else if (state === 'MUSIC') {
        source = CLAWD_MUSIC_FRAMES[idx % CLAWD_MUSIC_FRAMES.length];
      } else if (state === 'HAPPY') {
        source = CLAWD_HAPPY_FRAMES[idx % CLAWD_HAPPY_FRAMES.length];
      } else if (state === 'HULA') {
        source = CLAWD_HULA_FRAMES[idx % CLAWD_HULA_FRAMES.length];
      } else if (state === 'WAVE' || state === 'WAITING' || state === 'IDLE_WAVE') {
        source = CLAWD_WAVE_FRAMES[idx % CLAWD_WAVE_FRAMES.length];
      } else if (state === 'IDLE_LOOK') {
        source = CLAWD_IDLE_LOOK_FRAMES[Math.min(CLAWD_IDLE_LOOK_FRAMES.length - 1, idx)];
      } else if (state === 'IDLE_SWAY') {
        source = CLAWD_IDLE_SWAY_FRAMES[Math.min(CLAWD_IDLE_SWAY_FRAMES.length - 1, idx)];
      }

      const frame = cloneClawdMatrix(source);
      if (isBlinking && (state === 'IDLE' || state === 'WAITING' || state === 'LAPTOP' || state === 'WORKING')) {
        applyNaturalBlink(frame);
      }
      return frame;
    }

    // Deterministic single-timeline animation state machine (mirrors official Claude
    // 12fps/16fps clip choreography with zero setTimeout races).
    const CLAWD_INTERRUPT_CLIPS = new Set([
      'PARACHUTE', 'DRAGGING', 'FALLING', 'ERROR', 'POKE_LEFT', 'POKE_RIGHT', 'INTERACT_JUMP',
    ]);
    const CLAWD_ONE_SHOT_CLIPS = new Set([
      'LAPTOP_IN', 'LAPTOP_OUT', 'DESKTOP_IN', 'DESKTOP_OUT',
      'POKE_LEFT', 'POKE_RIGHT', 'INTERACT_JUMP', 'IDLE_LOOK', 'IDLE_SWAY', 'IDLE_WAVE',
    ]);
    const CLAWD_SVG_CLIP_META = {
      IDLE: { frames: 1, fps: 0 },
      IDLE_LOOK: { frames: CLAWD_IDLE_LOOK_FRAMES.length, fps: 8 },
      IDLE_SWAY: { frames: CLAWD_IDLE_SWAY_FRAMES.length, fps: 8 },
      IDLE_WAVE: { frames: 6, fps: 8 },
      LAPTOP_IN: { frames: CLAWD_LAPTOP_IN_FRAMES.length, fps: 12 },
      LAPTOP: { frames: CLAWD_LAPTOP_LOOP_FRAMES.length, fps: 12 },
      LAPTOP_OUT: { frames: CLAWD_LAPTOP_OUT_FRAMES.length, fps: 16 },
      DESKTOP_IN: { frames: CLAWD_DESKTOP_IN_FRAMES.length, fps: 10 },
      DESKTOP: { frames: CLAWD_DESKTOP_FRAMES.length, fps: 6 },
      DESKTOP_OUT: { frames: CLAWD_DESKTOP_OUT_FRAMES.length, fps: 12 },
      THINKING: { frames: CLAWD_THINKING_BUBBLE_FRAMES.length, fps: 4 },
      THINKING_POSE: { frames: CLAWD_THINKING_BUBBLE_FRAMES.length, fps: 4 },
      MUSIC: { frames: CLAWD_MUSIC_FRAMES.length, fps: 5 },
      HAPPY: { frames: CLAWD_HAPPY_FRAMES.length, fps: 5 },
      HULA: { frames: CLAWD_HULA_FRAMES.length, fps: 6 },
      WAVE: { frames: CLAWD_WAVE_FRAMES.length, fps: 6 },
      POKE_LEFT: { frames: 4, fps: 10 },
      POKE_RIGHT: { frames: 4, fps: 10 },
      INTERACT_JUMP: { frames: 4, fps: 10 },
      DRAGGING: { frames: CLAWD_DRAG_FRAMES.length, fps: 9 },
      FALLING: { frames: CLAWD_DRAG_FRAMES.length, fps: 9 },
      PARACHUTE: { frames: CLAWD_PARACHUTE_BODY_FRAMES.length, fps: 5 },
      ERROR: { frames: CLAWD_ERROR_FRAMES.length, fps: 12 },
      ASLEEP: { frames: CLAWD_ASLEEP_FRAMES.length, fps: 2 },
    };

    function resolveClawdStrip(clip, strips) {
      if (!strips) return null;
      const key = clip === 'IDLE_WAVE' || clip === 'WAITING' ? 'WAVE' : clip;
      return strips[key] || null;
    }

    function getClawdClipMeta(clip, strips) {
      const strip = resolveClawdStrip(clip, strips);
      if (strip) return { frames: strip.frames, fps: strip.fps };
      return CLAWD_SVG_CLIP_META[clip] || { frames: 1, fps: 0 };
    }

    function createClawdAnim() {
      return { clip: 'IDLE', frame: 0, acc: 0, pending: null, oneShotDone: false };
    }

    function normalizeClawdTarget(target) {
      if (target === 'WORKING') return 'LAPTOP';
      if (target === 'WAITING') return 'WAVE';
      return target || 'IDLE';
    }

    function stepClawdAnim(anim, target, dtSec, strips) {
      const norm = normalizeClawdTarget(target);
      const startClip = (nextClip, pending = null) => {
        anim.clip = nextClip;
        anim.frame = 0;
        anim.acc = 0;
        anim.pending = pending;
        anim.oneShotDone = false;
      };

      if (CLAWD_INTERRUPT_CLIPS.has(norm)) {
        if (anim.clip !== norm) startClip(norm);
      } else if (anim.clip === 'LAPTOP_OUT' || anim.clip === 'DESKTOP_OUT') {
        anim.pending = norm;
      } else if (anim.clip === 'LAPTOP' || anim.clip === 'LAPTOP_IN') {
        if (norm !== 'LAPTOP') startClip('LAPTOP_OUT', norm);
      } else if (anim.clip === 'DESKTOP' || anim.clip === 'DESKTOP_IN') {
        if (norm !== 'DESKTOP') startClip('DESKTOP_OUT', norm);
      } else if (norm === 'LAPTOP') {
        startClip('LAPTOP_IN');
      } else if (norm === 'DESKTOP') {
        startClip('DESKTOP_IN');
      } else if (anim.clip !== norm) {
        startClip(norm);
      }

      const meta = getClawdClipMeta(anim.clip, strips);
      if (meta.frames <= 1 || meta.fps <= 0) {
        anim.frame = 0;
        return anim;
      }
      const stepDur = 1 / meta.fps;
      anim.acc += Math.max(0, dtSec);
      let guard = 0;
      while (anim.acc >= stepDur && guard < 12) {
        guard += 1;
        anim.acc -= stepDur;
        if (anim.frame + 1 < meta.frames) {
          anim.frame += 1;
        } else if (anim.clip === 'LAPTOP_IN') {
          anim.clip = 'LAPTOP';
          anim.frame = 0;
          break;
        } else if (anim.clip === 'DESKTOP_IN') {
          anim.clip = 'DESKTOP';
          anim.frame = 0;
          break;
        } else if (anim.clip === 'LAPTOP_OUT' || anim.clip === 'DESKTOP_OUT') {
          const next = anim.pending || 'IDLE';
          anim.pending = null;
          anim.clip = next === 'LAPTOP' ? 'LAPTOP_IN' : next === 'DESKTOP' ? 'DESKTOP_IN' : next;
          anim.frame = 0;
          anim.oneShotDone = false;
          break;
        } else if (CLAWD_ONE_SHOT_CLIPS.has(anim.clip)) {
          anim.oneShotDone = true;
          anim.frame = meta.frames - 1;
          anim.acc = 0;
          break;
        } else {
          anim.frame = 0;
        }
      }
      return anim;
    }

    function computeStripBox(strip) {
      const w = strip.w * CLAWD_PIXEL;
      const h = strip.h * CLAWD_PIXEL;
      const left = strip.mirror
        ? (CLAWD_ANCHOR_X + CLAWD_BODY_COLS + strip.ax - strip.w) * CLAWD_PIXEL
        : (CLAWD_ANCHOR_X - strip.ax) * CLAWD_PIXEL;
      const top = (CLAWD_ANCHOR_Y - strip.ay) * CLAWD_PIXEL;
      return { left, top, width: w, height: h };
    }

    function ClawdCompanion({ t, useSessions, useSessionStatus }) {
      const petRef = React.useRef(null);
      const hintRef = React.useRef(null);
      const spriteRef = React.useRef(null);
      const reducedMotion = useClawdReducedMotion();
      const reducedMotionRef = React.useRef(reducedMotion);
      reducedMotionRef.current = reducedMotion;
      const readSessions = typeof useSessions === 'function' ? useSessions : useClawdSessionFallback;
      const readStatus = typeof useSessionStatus === 'function' ? useSessionStatus : useClawdSessionFallback;
      const sessionList = readSessions(CLAWD_SELECT_SESSIONS);
      const statusMap = readStatus(CLAWD_SELECT_STATUS);
      const [asleep, setAsleep] = React.useState(false);
      const [reaction, setReaction] = React.useState(null); // { kind, at }
      const [idleEmote, setIdleEmote] = React.useState(null); // 'IDLE_LOOK' | 'IDLE_SWAY' | 'IDLE_WAVE'
      const [errorFlash, setErrorFlash] = React.useState(null);
      const [pinnedAction, setPinnedAction] = React.useState(null);
      const [physicsMode, setPhysicsMode] = React.useState('perched');
      const [renderView, setRenderView] = React.useState(() => ({
        clip: 'IDLE', frame: 0, blink: false, shake: 0,
      }));
      const lastErrorRef = React.useRef({ sessionId: null, loaded: false, seq: 0 });
      const animRef = React.useRef(null);
      if (!animRef.current) animRef.current = createClawdAnim();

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

      const triggerPoke = React.useCallback((kind = 'INTERACT_JUMP') => {
        setIdleEmote(null);
        setReaction({ kind, at: performance.now() });
      }, []);

      const cancelReaction = React.useCallback(() => {
        setReaction(null);
      }, []);

      const cycleAction = React.useCallback(() => {
        setReaction(null);
        setIdleEmote(null);
        setPinnedAction(current => nextClawdAction(current));
      }, []);

      const clearOneShot = React.useCallback((finishedClip) => {
        if (finishedClip === 'POKE_LEFT' || finishedClip === 'POKE_RIGHT' || finishedClip === 'INTERACT_JUMP') {
          setReaction(null);
        } else if (finishedClip === 'IDLE_LOOK' || finishedClip === 'IDLE_SWAY' || finishedClip === 'IDLE_WAVE') {
          setIdleEmote(null);
        }
      }, []);

      // Desired target state (drives the single rAF animation state machine)
      let desiredTarget = 'IDLE';
      if (physicsMode === 'parachuting') desiredTarget = 'PARACHUTE';
      else if (physicsMode === 'dragging') desiredTarget = 'DRAGGING';
      else if (physicsMode === 'falling') desiredTarget = 'FALLING';
      else if (reaction) desiredTarget = reaction.kind;
      else if (errorFlash) desiredTarget = 'ERROR';
      else if (waiting) desiredTarget = 'WAITING';
      else if (pinnedAction) desiredTarget = pinnedAction;
      else if (phase === 'working') desiredTarget = 'WORKING';
      else if (phase === 'thinking' || running) desiredTarget = 'THINKING';
      else if (asleep) desiredTarget = 'ASLEEP';
      else if (idleEmote) desiredTarget = idleEmote;

      const desiredRef = React.useRef(desiredTarget);
      desiredRef.current = desiredTarget;
      const pinnedRef = React.useRef(pinnedAction);
      pinnedRef.current = pinnedAction;
      const canIdleEmoteRef = React.useRef(false);
      canIdleEmoteRef.current = physicsMode === 'perched'
        && !reducedMotion
        && !reaction
        && !errorFlash
        && !waiting
        && !pinnedAction
        && phase === 'idle'
        && !running
        && !asleep;

      const activeClip = renderView.clip;
      const activeFrame = renderView.frame;
      const activeStrip = resolveClawdStrip(activeClip, CLAWD_PRIVATE_STRIPS);
      const labelState = desiredTarget === 'WORKING' && (activeClip === 'LAPTOP' || activeClip === 'LAPTOP_IN')
        ? 'WORKING'
        : desiredTarget === 'WAITING' && activeClip === 'WAVE'
          ? 'WAITING'
          : activeClip;
      const stateLabel = t(CLAWD_STATE_KEYS[labelState] || CLAWD_STATE_KEYS.IDLE);
      let toolLabel = '';
      if (labelState === 'WORKING' && activeTool) toolLabel = activeTool;
      else if (labelState === 'ERROR' && errorFlash?.tool) toolLabel = errorFlash.tool;
      const stateLine = toolLabel ? `${stateLabel} · ${toolLabel}` : stateLabel;
      const actionHint = t('clawd.action');
      const ariaLabel = `${t('clawd.label')} — ${stateLine}. ${actionHint}`;
      const shakeStyle = renderView.shake ? { transform: `translateX(${renderView.shake}px)` } : undefined;
      const hasTallOverhead = activeClip === 'THINKING'
        || activeClip === 'THINKING_POSE'
        || activeClip === 'MUSIC'
        || activeClip === 'ASLEEP'
        || activeClip === 'HAPPY'
        || activeClip === 'INTERACT_JUMP';
      const tallRef = React.useRef(hasTallOverhead);
      tallRef.current = hasTallOverhead;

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
        let rightInset = CLAWD_DEFAULT_RIGHT_INSET;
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
        let lastClickAt = -10000;
        let pendingPokeTimer = 0;
        let mode = 'perched';
        let nextBlinkAt = lastTime + 2600 + Math.random() * 2400;
        let blinkUntil = 0;
        let nextIdleEmoteAt = lastTime + 6500 + Math.random() * 5000;
        let lastRenderedClip = animRef.current.clip;
        let lastRenderedFrame = animRef.current.frame;
        let lastRenderedBlink = false;
        let lastRenderedShake = 0;
        let errorElapsed = 0;
        const hintSize = { width: 0, height: 0 };
        let hintObserver = null;

        function setMode(next) {
          if (mode === next) return;
          mode = next;
          setPhysicsMode(next);
        }

        const anchorLeftPx = CLAWD_ANCHOR_X * CLAWD_PIXEL;
        const anchorCenterPx = (CLAWD_ANCHOR_X + CLAWD_BODY_COLS / 2) * CLAWD_PIXEL;

        function measurePerch() {
          const topSafe = detectDesktopPlatform(document) ? 44 : 6;
          const card = document.querySelector('[data-composer-card]') || document.querySelector('.GRgSLq_card');
          if (card) {
            const rect = card.getBoundingClientRect();
            if (rect.width >= 160 && rect.height >= 36 && rect.bottom > topSafe && rect.top < window.innerHeight + 20) {
              const minBodyX = Math.max(8, rect.left + 10);
              const maxBodyX = Math.max(minBodyX, Math.min(window.innerWidth - CLAWD_BODY_WIDTH - 6, rect.right - CLAWD_BODY_WIDTH - 8));
              const clampedInset = Math.min(Math.max(8, rightInset), Math.max(8, rect.right - minBodyX - CLAWD_BODY_WIDTH));
              const fixedBodyX = Math.min(maxBodyX, Math.max(minBodyX, rect.right - CLAWD_BODY_WIDTH - clampedInset));
              const perchY = Math.max(topSafe - CLAWD_ANCHOR_Y * CLAWD_PIXEL, Math.min(window.innerHeight - CLAWD_HEIGHT - 4, rect.top - CLAWD_HEIGHT + 1));
              return {
                minX: minBodyX - anchorLeftPx,
                maxX: maxBodyX - anchorLeftPx,
                fixedX: fixedBodyX - anchorLeftPx,
                perchY,
                rectRight: rect.right,
                topSafe,
                anchored: true,
              };
            }
          }
          const minBodyX = 12;
          const maxBodyX = Math.max(minBodyX, window.innerWidth - CLAWD_BODY_WIDTH - 16);
          const fixedX = maxBodyX - anchorLeftPx;
          const perchY = Math.max(topSafe - CLAWD_ANCHOR_Y * CLAWD_PIXEL, window.innerHeight - CLAWD_HEIGHT - 12);
          return {
            minX: minBodyX - anchorLeftPx,
            maxX: maxBodyX - anchorLeftPx,
            fixedX,
            perchY,
            rectRight: window.innerWidth - 6,
            topSafe,
            anchored: false,
          };
        }

        function updateInsetFromX(perch) {
          const bodyX = x + anchorLeftPx;
          const rawInset = perch.rectRight - CLAWD_BODY_WIDTH - bodyX;
          rightInset = Math.abs(rawInset - CLAWD_DEFAULT_RIGHT_INSET) <= 16
            ? CLAWD_DEFAULT_RIGHT_INSET
            : Math.max(8, rawInset);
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
          const headTopY = y + CLAWD_ANCHOR_Y * CLAWD_PIXEL - (tallRef.current ? 18 : 6);
          let left = x + anchorCenterPx - hintSize.width / 2;
          let top = headTopY - hintSize.height;
          if (top < minTop) {
            top = y + CLAWD_HEIGHT + 8;
            if (top + hintSize.height > window.innerHeight - 4) {
              top = Math.max(minTop, window.innerHeight - hintSize.height - 4);
            }
          }
          left = Math.min(Math.max(left, 4), Math.max(4, window.innerWidth - hintSize.width - 4));
          top = Math.min(Math.max(top, minTop), Math.max(minTop, window.innerHeight - hintSize.height - 4));
          hint.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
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
          pet.classList.add('is-dragging');
          try {
            pet.setPointerCapture(event.pointerId);
          } catch {
            // Best-effort pointer capture inside the window.
          }
          refreshHint();
          event.preventDefault();
        }

        function onPointerMove(event) {
          if (!dragging) return;
          if (!dragMoved) {
            if (Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY) <= 4) return;
            dragMoved = true;
            if (pendingPokeTimer) {
              clearTimeout(pendingPokeTimer);
              pendingPokeTimer = 0;
            }
            setMode('dragging');
            refreshHint();
          }
          const now = performance.now();
          const dtDrag = Math.max(8, now - lastDragTime);
          const vxDrag = ((event.clientX - lastDragX) / dtDrag) * 1000;
          lastDragX = event.clientX;
          lastDragTime = now;
          tilt = Math.max(-14, Math.min(14, vxDrag * 0.015));
          const minCanvasX = -anchorLeftPx + 4;
          const maxCanvasX = window.innerWidth - anchorLeftPx - CLAWD_BODY_WIDTH - 4;
          const minCanvasY = (detectDesktopPlatform(document) ? 42 : 6) - CLAWD_ANCHOR_Y * CLAWD_PIXEL;
          const maxCanvasY = window.innerHeight - CLAWD_HEIGHT - 4;
          x = Math.min(Math.max(event.clientX - dragOffsetX, minCanvasX), Math.max(minCanvasX, maxCanvasX));
          y = Math.min(Math.max(event.clientY - dragOffsetY, minCanvasY), Math.max(minCanvasY, maxCanvasY));
          applyPosition();
        }

        function endDrag(event, allowClick) {
          if (!dragging) return;
          dragging = false;
          try {
            pet.releasePointerCapture(event.pointerId);
          } catch {
            // Capture may already have been released.
          }
          pet.classList.remove('is-dragging');
          const hitTarget = pet.querySelector('.claude-code-clawd__hit') || pet;
          const rect = hitTarget.getBoundingClientRect();
          hovered = Number.isFinite(event.clientX) && Number.isFinite(event.clientY)
            ? event.clientX >= rect.left && event.clientX <= rect.right
              && event.clientY >= rect.top && event.clientY <= rect.bottom
            : false;

          if (!dragMoved && allowClick) {
            const now = performance.now();
            if (now - lastClickAt <= CLAWD_DBLCLICK_MS) {
              lastClickAt = 0;
              if (pendingPokeTimer) {
                clearTimeout(pendingPokeTimer);
                pendingPokeTimer = 0;
              }
              cancelReaction();
              cycleAction();
            } else {
              lastClickAt = now;
              const bodyCenterScreenX = x + anchorCenterPx;
              const dxClick = Number.isFinite(event.clientX) ? event.clientX - bodyCenterScreenX : 0;
              const pokeKind = dxClick < -10 ? 'POKE_LEFT' : dxClick > 10 ? 'POKE_RIGHT' : 'INTERACT_JUMP';
              const inComputerPose = pinnedRef.current === 'LAPTOP' || pinnedRef.current === 'DESKTOP';
              if (inComputerPose) {
                if (pendingPokeTimer) clearTimeout(pendingPokeTimer);
                pendingPokeTimer = setTimeout(() => {
                  pendingPokeTimer = 0;
                  triggerPoke(pokeKind);
                }, 230);
              } else {
                triggerPoke(pokeKind);
              }
            }
          } else if (dragMoved) {
            const perch = measurePerch();
            const dropHeight = perch.perchY - y;
            const nextMode = classifyClawdDrop(dropHeight);
            if (nextMode === 'parachuting') {
              vy = 20;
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
              updateInsetFromX(perch);
              x = measurePerch().fixedX;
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
            x = perch.fixedX;
            y = perch.perchY;
            tilt = 0;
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
          if (!event.repeat) triggerPoke('INTERACT_JUMP');
        }

        function onResize() {
          const perch = measurePerch();
          if (mode === 'perched') {
            x = perch.fixedX;
            y = perch.perchY;
          }
          if (hint.dataset.mode === 'visible') {
            measureHint();
            positionHint();
          }
          applyPosition();
        }

        function frame(now) {
          const dtMs = Math.max(0, Math.min(now - lastTime, 64));
          const dt = dtMs / 1000;
          lastTime = now;
          const perch = measurePerch();

          // 1. Physics update (fixed top-right station, smooth drag, pendulum parachute)
          if (mode === 'dragging') {
            tilt *= Math.pow(0.05, dt);
            applyPosition();
          } else if (mode === 'parachuting') {
            chuteTime += dt;
            vy = Math.min(CLAWD_PARACHUTE_SPEED, vy + 210 * dt);
            const swayVx = Math.sin(chuteTime * 3.1) * 32;
            let steerVx = 0;
            if (x < perch.minX) steerVx = Math.min(95, (perch.minX - x) * 1.9);
            else if (x > perch.maxX) steerVx = -Math.min(95, (x - perch.maxX) * 1.9);
            x += (swayVx + steerVx) * dt;
            y += vy * dt;
            tilt = Math.sin(chuteTime * 3.1) * 10;
            if (y >= perch.perchY) {
              y = perch.perchY;
              x = Math.min(Math.max(x, perch.minX), perch.maxX);
              vy = 0;
              tilt = 0;
              updateInsetFromX(perch);
              x = measurePerch().fixedX;
              setMode('perched');
              refreshHint();
            }
            applyPosition();
          } else if (mode === 'falling') {
            vy += 1250 * dt;
            y += vy * dt;
            if (x < perch.minX) x = Math.min(perch.minX, x + 240 * dt);
            else if (x > perch.maxX) x = Math.max(perch.maxX, x - 240 * dt);
            tilt = 0;
            if (y >= perch.perchY) {
              y = perch.perchY;
              x = Math.min(Math.max(x, perch.minX), perch.maxX);
              vy = 0;
              updateInsetFromX(perch);
              x = measurePerch().fixedX;
              setMode('perched');
              refreshHint();
            }
            applyPosition();
          } else {
            const targetFixedX = perch.fixedX;
            if (Math.abs(targetFixedX - x) > 0.3) {
              x += Math.abs(targetFixedX - x) < 2
                ? (targetFixedX - x)
                : (targetFixedX - x) * Math.min(1, dt * 18);
            }
            const dyPerch = perch.perchY - y;
            if (!reducedMotionRef.current && dyPerch >= CLAWD_PARACHUTE_HEIGHT) {
              vy = 20;
              chuteTime = 0;
              setMode('parachuting');
              applyPosition();
            } else {
              if (Math.abs(dyPerch) > 0.3) {
                y += Math.abs(dyPerch) < 2
                  ? dyPerch
                  : dyPerch * Math.min(1, dt * 18);
              }
              tilt = 0;
              applyPosition();
            }
          }

          // 2. Subtle in-place idle micro-emotes (never moves off fixed station)
          if (canIdleEmoteRef.current && animRef.current.clip === 'IDLE') {
            if (now >= nextIdleEmoteAt) {
              const roll = Math.random();
              const pick = roll < 0.45 ? 'IDLE_LOOK' : roll < 0.85 ? 'IDLE_SWAY' : 'IDLE_WAVE';
              nextIdleEmoteAt = now + 7000 + Math.random() * 6000;
              setIdleEmote(pick);
            }
          } else {
            nextIdleEmoteAt = Math.max(nextIdleEmoteAt, now + 4500);
          }

          // 3. Single-timeline deterministic animation step (12fps/16fps, zero setTimeout races)
          const anim = stepClawdAnim(animRef.current, desiredRef.current, dt, CLAWD_PRIVATE_STRIPS);
          if (anim.oneShotDone) {
            const finished = anim.clip;
            anim.oneShotDone = false;
            clearOneShot(finished);
          }

          // Natural 2x1 horizontal slit blink when standing still
          const canBlink = anim.clip === 'IDLE' || (anim.clip === 'LAPTOP' && !resolveClawdStrip('LAPTOP', CLAWD_PRIVATE_STRIPS));
          let blinkNow = false;
          if (canBlink) {
            if (now >= nextBlinkAt) {
              blinkUntil = now + 130;
              nextBlinkAt = now + 2800 + Math.random() * 2600;
            }
            blinkNow = now < blinkUntil;
          }

          let shakeNow = 0;
          if (anim.clip === 'ERROR') {
            errorElapsed += dtMs;
            shakeNow = CLAWD_ERROR_OFFSETS[Math.min(4, Math.floor(errorElapsed / 80))];
          } else {
            errorElapsed = 0;
          }

          const strip = resolveClawdStrip(anim.clip, CLAWD_PRIVATE_STRIPS);
          const sameClip = anim.clip === lastRenderedClip;
          const frameChanged = anim.frame !== lastRenderedFrame;
          const blinkChanged = blinkNow !== lastRenderedBlink;
          const shakeChanged = shakeNow !== lastRenderedShake;

          if (sameClip && strip && spriteRef.current && frameChanged && !blinkChanged && !shakeChanged) {
            // Fast path: advance sprite sheet frame directly in DOM with zero React re-render
            const stepPx = strip.w * CLAWD_PIXEL;
            spriteRef.current.style.backgroundPosition = `-${anim.frame * stepPx}px 0px`;
            pet.dataset.frame = String(anim.frame);
            lastRenderedFrame = anim.frame;
          } else if (!sameClip || frameChanged || blinkChanged || shakeChanged) {
            lastRenderedClip = anim.clip;
            lastRenderedFrame = anim.frame;
            lastRenderedBlink = blinkNow;
            lastRenderedShake = shakeNow;
            setRenderView({ clip: anim.clip, frame: anim.frame, blink: blinkNow, shake: shakeNow });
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
        x = initialPerch.fixedX;
        y = initialPerch.perchY;
        pet.dataset.ready = 'true';
        applyPosition();
        refreshHint();
        lastTime = performance.now();
        raf = requestAnimationFrame(frame);

        return () => {
          cancelAnimationFrame(raf);
          if (pendingPokeTimer) clearTimeout(pendingPokeTimer);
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
      }, [triggerPoke, cancelReaction, cycleAction, clearOneShot]);

      let visualNode = null;
      if (activeStrip) {
        const box = computeStripBox(activeStrip);
        const totalW = activeStrip.frames * box.width;
        const liveFrame = animRef.current.clip === activeClip ? animRef.current.frame : activeFrame;
        const posX = -(liveFrame * box.width);
        const transforms = [];
        if (renderView.shake) transforms.push(`translateX(${renderView.shake}px)`);
        if (activeStrip.mirror) transforms.push('scaleX(-1)');
        visualNode = h('span', {
          className: 'claude-code-clawd__sprite',
          ref: spriteRef,
          'aria-hidden': 'true',
          style: {
            left: `${box.left}px`,
            top: `${box.top}px`,
            width: `${box.width}px`,
            height: `${box.height}px`,
            backgroundImage: `url("${activeStrip.url}")`,
            backgroundSize: `${totalW}px ${box.height}px`,
            backgroundPosition: `${posX}px 0px`,
            transform: transforms.length ? transforms.join(' ') : undefined,
          },
        });
      } else {
        const matrix = generateClawdFrame(activeClip, activeFrame, renderView.blink);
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
        visualNode = h('svg', {
          className: 'claude-code-clawd__svg',
          width: CLAWD_WIDTH,
          height: CLAWD_HEIGHT,
          viewBox: `0 0 ${CLAWD_WIDTH} ${CLAWD_HEIGHT}`,
          shapeRendering: 'crispEdges',
          style: shakeStyle,
          'aria-hidden': 'true',
          focusable: 'false',
        }, pixels);
      }

      const chutePixels = activeClip === 'PARACHUTE'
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
          'data-state': activeClip,
          'data-clip': activeClip,
          'data-frame': String(activeFrame),
          'data-renderer': activeStrip ? 'sprite' : 'svg',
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
          visualNode,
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
