window.__ModuleLoader__.load({
  id: 'dsh-claude-code-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const CSS = __CSS__;
    const TOKEN_OVERRIDES = __TOKEN_OVERRIDES__;
    const DEV_DIAGNOSTICS = __DEV_DIAGNOSTICS__;
    const SKIN_NS = 'claude-code-skin';
    const SKIN_LOCALE = {
      zh: {
        'panel.search': '搜索',
        'panel.projects': '项目',
        'panel.library': '您的资料库',
        'panel.explore': '探索',
        'newSession.label': '新建会话',
        'topbar.newSession': '新建会话',
        'sidebar.recent': '最近使用',
        'sidebar.recentSearch': '搜索最近使用的会话',
        'sidebar.recentEmpty': '还没有最近使用的会话',
        'greeting.weekday.0': '周日快乐',
        'greeting.weekday.1': '周一快乐',
        'greeting.weekday.2': '周二快乐',
        'greeting.weekday.3': '周三快乐',
        'greeting.weekday.4': '周四快乐',
        'greeting.weekday.5': '周五快乐',
        'greeting.weekday.6': '周六快乐',
        'placeholder.hero': '今天我能为您做些什么？',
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
        'topbar.newSession': 'New session',
        'sidebar.recent': 'Recent',
        'sidebar.recentSearch': 'Search recent sessions',
        'sidebar.recentEmpty': 'No recent sessions yet',
        'greeting.weekday.0': 'Happy Sunday',
        'greeting.weekday.1': 'Happy Monday',
        'greeting.weekday.2': 'Happy Tuesday',
        'greeting.weekday.3': 'Happy Wednesday',
        'greeting.weekday.4': 'Happy Thursday',
        'greeting.weekday.5': 'Happy Friday',
        'greeting.weekday.6': 'Happy Saturday',
        'placeholder.hero': 'What can I help you with today?',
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
      const rays = [];
      for (let index = 0; index < 12; index += 1) {
        const angle = (Math.PI * 2 * index) / 12 - Math.PI / 2;
        rays.push(h('line', {
          key: index,
          x1: 12 + Math.cos(angle) * 0.8,
          y1: 12 + Math.sin(angle) * 0.8,
          x2: 12 + Math.cos(angle) * 10.4,
          y2: 12 + Math.sin(angle) * 10.4,
          stroke: 'currentColor',
          strokeWidth: 2.1,
          strokeLinecap: 'round',
        }));
      }
      return h('svg', {
        className: 'claude-code-spark',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
      }, rays);
    }

    function HeroBrandMark({ t }) {
      const day = new Date().getDay();
      return h('span', { className: 'claude-code-hero-headline' },
        h(ClaudeSpark, { size: 30 }),
        h('span', { className: 'claude-code-hero-greeting' }, t(`greeting.weekday.${day}`)),
      );
    }

    function ClaudePlaceholder({ t }) {
      return h('span', null, t('placeholder.hero'));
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

    function TopBar({ usePanels, usePanelInfo, toggleSidebar, selectPanel, startSession, t }) {
      const [open, setOpen] = React.useState(false);
      const barRef = React.useRef(null);
      const panels = usePanels(list => list);
      const codePanel = panels.find(panel =>
        /code.?review|代码评审/i.test(panel.label)
        || /forge|code.?review/i.test(panel.id));
      const onWindows = typeof document !== 'undefined'
        && document.documentElement.hasAttribute('data-windows-titlebar');
      const activePanel = usePanelInfo(info => info.activePanelId);
      const searchActive = activePanel === 'claude-search';
      const codeActive = codePanel !== undefined && activePanel === codePanel.id;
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

      if (!onWindows) return null;

      return h('div', {
        className: 'claude-code-topbar',
        'data-claude-code-topbar': '',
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
        h('div', { className: 'claude-code-topbar__tools' },
          h('button', {
            type: 'button',
            className: `claude-code-topbar__button claude-code-topbar__search${searchActive ? ' claude-code-topbar__button--active' : ''}`,
            'aria-label': t('topbar.search'),
            'aria-pressed': searchActive,
            onClick: () => {
              setOpen(false);
              selectPanel('claude-search');
            },
          }, h(IconSearch)),
          h('button', {
            type: 'button',
            className: `claude-code-topbar__button claude-code-topbar__code${codeActive ? ' claude-code-topbar__button--active' : ''}`,
            'aria-label': t('topbar.code'),
            'aria-pressed': codeActive,
            disabled: !codePanel,
            onClick: () => {
              if (!codePanel) return;
              setOpen(false);
              selectPanel(codePanel.id);
            },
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
          panels.length === 0
            ? h('div', { className: 'claude-code-topbar__empty' }, t('topbar.empty'))
            : panels.map(panel => h('button', {
                key: panel.id,
                type: 'button',
                role: 'menuitem',
                className: 'claude-code-topbar__item',
                onClick: () => {
                  setOpen(false);
                  selectPanel(panel.id);
                },
              }, panel.label)),
        ),
      );
    }

    function NewSessionAction({ wide, startSession, t }) {
      return h('button', {
        type: 'button',
        className: `wtg9ga_newSession claude-code-new-session${wide ? '' : ' claude-code-new-session--rail'}`,
        'aria-label': t('newSession.label'),
        title: t('newSession.label'),
        onClick: () => startSession(),
      },
        h('span', { className: 'claude-code-new-session__content' },
          h(IconPlus, { size: 14 }),
          wide ? h('span', { className: 'claude-code-new-session__label' }, t('newSession.label')) : null,
        ),
      );
    }

    function RecentSessionsBrowser({
      wide,
      useSectionScroller,
      useSessions,
      useWorkspaces,
      usePanelInfo,
      openSession,
      selectPanel,
      t,
    }) {
      const list = useSessions(state => state);
      const workspaces = useWorkspaces(state => state);
      const panelActive = usePanelInfo(info => info.activePanelId !== null);
      const scroller = useSectionScroller ? useSectionScroller() : { bindScrollerRef: undefined };

      const rows = React.useMemo(() => {
        const archived = new Set(workspaces?.archivedSessionIds || []);
        return (list?.ids || [])
          .map(id => list.byId?.[id])
          .filter(session => session
            && !session.blank
            && !archived.has(session.id)
            && session.origin !== 'subagent'
            && session.origin !== 'side')
          .sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0))
          .slice(0, 80);
      }, [list, workspaces]);

      const currentId = React.useMemo(() => {
        if (panelActive) return undefined;
        return Object.values(list?.byId || {})
          .find(row => (row.retainedBy?.mainView ?? 0) > 0)?.id;
      }, [list, panelActive]);

      if (!wide) return null;

      return h('div', { className: 'claude-code-recent', 'data-claude-recent': '' },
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
          rows.length === 0
            ? h('div', { className: 'claude-code-recent__empty' }, t('sidebar.recentEmpty'))
            : rows.map(session => h('button', {
                key: session.id,
                type: 'button',
                className: `claude-code-recent__row${session.id === currentId ? ' claude-code-recent__row--current' : ''}`,
                'data-claude-recent-key': session.id,
                title: session.displayTitle || session.title || session.id,
                'aria-current': session.id === currentId ? 'true' : undefined,
                onClick: () => openSession(session.id),
              },
                h('span', { className: 'claude-code-recent__dot', 'aria-hidden': 'true' }),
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
      inject: ['theme', 'slots', 'layout', 'locale', 'uiWorkspace', 'sessions'],
      apply(ctx) {
        if (typeof document === 'undefined') return;

        ctx.effect(
          () => ctx.locale.register(SKIN_NS, SKIN_LOCALE),
          'claude-code-skin: locale dictionaries',
        );
        const t = ctx.locale.bind(SKIN_NS);

        ctx.effect(() => {
          const root = document.documentElement;
          const body = document.body;
          root.setAttribute('data-dsh-claude-skin', '');
          body.setAttribute('data-dsh-claude-skin', '');
          return () => {
            root.removeAttribute('data-dsh-claude-skin');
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
            hooks: { panels: panelSource },
            toggleSidebar: () => ctx.layout.toggleSidebar(),
            selectPanel: (id) => ctx.layout.selectPanel(id),
            startSession: () => ctx.uiWorkspace.startSession(),
          }),
        }, TopBar));

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'claude-code-new-session',
          order: 0,
          locale: SKIN_NS,
          inject: () => ({ startSession: () => ctx.uiWorkspace.startSession() }),
        }, NewSessionAction));

        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark',
          id: 'claude-code-hero-brand',
          order: 0,
          locale: SKIN_NS,
        }, HeroBrandMark));

        ctx.slots.inject('conversation.input.placeholder', () => ctx.slots.register({
          name: 'conversation.input.placeholder',
          locale: SKIN_NS,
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
