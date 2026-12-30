(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    document.documentElement.classList.add('js-ready');
  }

  /* 1. Sticky solid header after leaving hero */
  const header = document.getElementById('site-header');
  const hero = document.getElementById('top');
  if (header && hero && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        header.classList.toggle('is-solid', !entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    heroObs.observe(hero);
  }

  /* 2. Mobile collapsible navigation menu */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav && header) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
      mobileNav.hidden = !open;
      header.classList.toggle('is-menu-open', open);
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (mobileNav.hidden) return;
      if (!header.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 680 && !mobileNav.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* 3. Hero video reduced-motion, network-aware loading & mobile autoplay recovery */
  const heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isConstrainedNetwork = Boolean(
      conn && (conn.saveData || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g')
    );

    const tryPlay = () => {
      if (prefersReduced || isConstrainedNetwork) return;
      heroVideo.play().catch(() => {});
    };

    if (!prefersReduced && !isConstrainedNetwork) {
      const videoSrc = heroVideo.dataset.src;
      if (videoSrc && !heroVideo.getAttribute('src')) {
        heroVideo.src = videoSrc;
        heroVideo.preload = 'auto';
      }
      tryPlay();
      heroVideo.addEventListener('canplay', tryPlay, { once: true });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && heroVideo.paused) tryPlay();
      });
      const unlockPlay = () => {
        if (heroVideo.paused) tryPlay();
      };
      window.addEventListener('touchstart', unlockPlay, { once: true, passive: true });
      window.addEventListener('pointerdown', unlockPlay, { once: true, passive: true });
    }
  }

  /* 4. Scroll-spy nav highlighting (syncs desktop & mobile nav) */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"], .mobile-nav a[href^="#"]'));
  const sectionToNav = new Map([
    ['#top', '#top'],
    ['#experience', '#experience'],
    ['#works', '#works'],
    ['.section-works-lower', '#works'],
    ['#jsrev', '#works'],
    ['#stack', '#stack'],
    ['#skills', '#skills'],
    ['#contact', '#contact'],
  ]);
  const observedTargets = Array.from(sectionToNav.entries())
    .map(([sel, navHref]) => ({ el: document.querySelector(sel), navHref }))
    .filter((item) => item.el);

  if (observedTargets.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = observedTargets.find((item) => item.el === entry.target);
            if (!match) continue;
            navLinks.forEach((link) => {
              link.classList.toggle('is-current', link.getAttribute('href') === match.navHref);
            });
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedTargets.forEach((item) => spy.observe(item.el));
  }

  /* 5. Staggered reveal on scroll */
  const revealItems = Array.from(document.querySelectorAll('.reveal-item'));
  if (!prefersReduced && revealItems.length && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.transitionDelay = `${Math.min(batchIndex * 75, 240)}ms`;
            el.classList.add('is-revealed');
            revealObs.unobserve(el);
            batchIndex += 1;
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    revealItems.forEach((el) => revealObs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  }

  /* 6. Curated AI Engineering Workflows Spotlight Switcher */
  const skillsData = [
    {
      repo: 'multica-ai / karpathy-skills',
      title: 'Karpathy Skills',
      quote: '“源自 Karpathy 对 LLM 编码陷阱洞察的避坑规范。”',
      desc: '系统提炼 Andrej Karpathy 对大模型编程缺陷的洞察，以极简单一指令规范 Agent 行为，杜绝幻觉、死循环与过度承诺。',
      href: 'https://github.com/multica-ai/andrej-karpathy-skills',
    },
    {
      repo: 'pbakaus / impeccable',
      title: 'Impeccable',
      quote: '“让你的 AI Harness 具备专业级视觉审美的设计系统。”',
      desc: '由前 jQuery UI 负责人 Paul Bakaus 发起的设计系统，为 AI Harness 注入成熟的设计语法与排版裁决，让智能体输出高级交互界面。',
      href: 'https://github.com/pbakaus/impeccable',
    },
    {
      repo: 'google-labs-code / design.md',
      title: 'DESIGN.md',
      quote: '“Google Labs 推出的面向 Coding Agent 的设计标准规范。”',
      desc: '用于向 Coding Agent 结构化描述视觉标识的格式标准，赋予 Agent 对设计系统的持久记忆，打通从品牌设计到前端工程落地。',
      href: 'https://github.com/google-labs-code/design.md',
    },
    {
      repo: 'walkinglabs / harness-creator',
      title: 'Harness Creator',
      quote: '“构建长任务自治约束体系，杜绝上下文漂移。”',
      desc: '针对 Agent 跨会话失忆、任务跑偏和未测谎称完成的问题，建立指令注入、状态追踪、前置自动化验证门禁与会话交接五大子系统。',
      href: 'https://github.com/walkinglabs/learn-harness-engineering/tree/main/skills/harness-creator',
    },
    {
      repo: 'Leonxlnx / taste-skill',
      title: 'Taste-Skill',
      quote: '“拒绝模板化廉价感，注入工业级审美裁决。”',
      desc: '彻底消除 AI 生成界面的塑料感与拼凑味，以真实画廊研究与浏览器量化门禁驱动 Agent 输出经得起审视的前端作品。',
      href: 'https://github.com/Leonxlnx/taste-skill',
    },
    {
      repo: 'DietrichGebert / ponytail',
      title: 'Ponytail',
      quote: '“The best code is the code you never wrote.”',
      desc: '专治 AI 编码助手过度工程化与滥造轮子的痛点，通过 7 层决策阶梯强迫 Agent 先思后写，输出最小可行且高度可维护的代码。',
      href: 'https://github.com/DietrichGebert/ponytail',
    },
    {
      repo: 'mattpocock / skills',
      title: 'Matt Pocock Skills',
      quote: '“覆盖需求追问、TDD、代码审查与领域建模的实战工程技能集。”',
      desc: '由 Matt Pocock 开源的 Coding Agent 工程规范，整合 grill-me 深度追问、红绿重构 TDD、双轴代码审查与上下文交接，用工程纪律约束 AI 研发全流程。',
      href: 'https://github.com/mattpocock/skills',
    },
    {
      repo: 'heydamir / unslop',
      title: 'Unslop',
      quote: '“保留产品本身，按九层红线逐项清掉 AI 界面的廉价感。”',
      desc: '由 Damir Sokolovsky 打造的界面精修技能，从产品定位出发，依次校准间距、色彩、图标、文案、排版、布局、细节、视觉与动效，让页面拥有克制的原创质感。',
      href: 'https://github.com/heydamir/unslop',
    },
  ];

  const skillRows = Array.from(document.querySelectorAll('.skill-row'));
  const spotRepo = document.getElementById('spotlight-repo');
  const spotTitle = document.getElementById('spotlight-title');
  const spotQuote = document.getElementById('spotlight-quote');
  const spotDesc = document.getElementById('spotlight-desc');
  const spotLink = document.getElementById('spotlight-link');

  function activateSkill(idx) {
    const item = skillsData[idx];
    if (!item) return;
    skillRows.forEach((row, i) => {
      const active = i === idx;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-pressed', String(active));
    });
    if (spotRepo) spotRepo.textContent = item.repo;
    if (spotTitle) spotTitle.textContent = item.title;
    if (spotQuote) spotQuote.textContent = item.quote;
    if (spotDesc) spotDesc.textContent = item.desc;
    if (spotLink) spotLink.href = item.href;
  }

  skillRows.forEach((row) => {
    const idx = Number(row.dataset.skill || 0);
    row.addEventListener('click', () => activateSkill(idx));
    row.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024) activateSkill(idx);
    });
  });

  /* 7. One-click copy email with toast & tactile button feedback */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await copyText(value);
        const orig = btn.textContent;
        if (!orig.includes('@')) {
          btn.textContent = '已复制邮箱';
          setTimeout(() => {
            btn.textContent = orig;
          }, 1800);
        }
        showToast(`已复制 ${value}`);
      } catch {
        showToast(`请手动复制：${value}`);
      }
    });
  });
})();
