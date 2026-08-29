/* ============ 陈亭丰 · 游戏 UX 设计作品集 ============ */
(function () {
  'use strict';

  var TOTAL = 27;
  var PAGE_TITLES = [
    '封面 · 游戏 UX 设计作品集',
    '关于我 · ABOUT ME',
    '案例一 · 斩杀线预警系统',
    '项目背景 · BACKGROUND',
    '问题分析 · PROBLEM ANALYSIS',
    '设计目标 · DESIGN GOALS',
    '设计推导 · DESIGN EVOLUTION',
    '最终设计 · FINAL DESIGN',
    '设计价值 · DESIGN VALUE',
    '案例二 · 省电模式体验优化',
    '项目概述 · REQUIREMENT',
    '方案调研 · RESEARCH',
    '重新定义 · PROBLEM DEFINITION',
    '设计推导 · DESIGN EXPLORATION',
    '最终方案 · FINAL SOLUTION',
    '设计价值 · DESIGN VALUE',
    '案例三 · 设计优化实践合集',
    '棋手积分功能设计 · 概述',
    '棋手积分功能设计 · 详情与状态',
    '放风筝活动 · 概述与职责',
    '放风筝活动 · 问题 1 操作引导',
    '放风筝活动 · 问题 2 障碍与风向',
    '放风筝活动 · 问题 3 碰撞反馈',
    '麻将交互 · 职责与工作流',
    '麻将交互 · 状态与流程梳理',
    '麻将交互 · 原型与文档',
    '致谢 · THANK YOU'
  ];

  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ---------- nav ---------- */
  var nav = document.getElementById('nav');
  var burger = document.getElementById('navBurger');
  var navLinks = document.getElementById('navLinks');

  var onScroll = function () {
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    burger.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      burger.classList.remove('is-open');
      navLinks.classList.remove('is-open');
    }
  });

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- viewer ---------- */
  var vImg = document.getElementById('vImg');
  var vNum = document.getElementById('vNum');
  var vCap = document.getElementById('vCap');
  var vThumbs = document.getElementById('vThumbs');
  var viewerPages = document.getElementById('viewerPages');
  var viewerPdf = document.getElementById('viewerPdf');
  var tabPages = document.getElementById('tabPages');
  var tabPdf = document.getElementById('tabPdf');
  var current = 1;

  // build thumbnails lazily
  var thumbObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        var img = en.target;
        // 部署切换瞬间资源可能短暂 404：失败后自动重试一次
        img.addEventListener('error', function () {
          setTimeout(function () { img.src = img.getAttribute('data-src'); }, 1200);
        }, { once: true });
        img.src = img.getAttribute('data-src');
        thumbObserver.unobserve(img);
      }
    });
  }, { root: vThumbs, rootMargin: '200px' });

  for (var i = 1; i <= TOTAL; i++) {
    (function (n) {
      var a = document.createElement('a');
      a.href = '#viewer';
      a.setAttribute('data-n', pad(n));
      a.title = PAGE_TITLES[n - 1];
      var img = document.createElement('img');
      img.setAttribute('data-src', 'assets/thumbs/page' + pad(n) + '.webp');
      img.alt = '缩略图 ' + n;
      img.width = 480; img.height = 270;
      a.appendChild(img);
      a.addEventListener('click', function (e) {
        e.preventDefault();
        goTo(n, true);
      });
      vThumbs.appendChild(a);
      thumbObserver.observe(img);
    })(i);
  }

  function render() {
    vImg.src = 'assets/pages/page' + pad(current) + '.webp';
    vImg.alt = '作品集第 ' + current + ' 页 · ' + PAGE_TITLES[current - 1];
    vNum.value = current;
    vCap.textContent = PAGE_TITLES[current - 1];
    Array.prototype.forEach.call(vThumbs.children, function (a, idx) {
      a.classList.toggle('is-active', idx + 1 === current);
      if (idx + 1 === current) {
        vThumbs.scrollTo({ left: a.offsetLeft - vThumbs.clientWidth / 2 + 44, behavior: 'smooth' });
      }
    });
  }

  function goTo(n, focus) {
    current = Math.min(Math.max(1, n), TOTAL);
    render();
    if (focus) {
      var y = viewerPages.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    history.replaceState(null, '', '#viewer?p=' + current);
  }

  document.getElementById('vPrev').addEventListener('click', function () { goTo(current - 1); });
  document.getElementById('vNext').addEventListener('click', function () { goTo(current + 1); });
  vNum.addEventListener('change', function () { goTo(parseInt(vNum.value, 10) || 1); });

  document.addEventListener('keydown', function (e) {
    // only when viewer is roughly in view
    var rect = viewerPages.getBoundingClientRect();
    var visible = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
    if (!visible || tabPages !== document.querySelector('.viewer-tab.is-active')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
  });

  /* tabs */
  function switchTab(pages) {
    tabPages.classList.toggle('is-active', pages);
    tabPdf.classList.toggle('is-active', !pages);
    viewerPages.hidden = !pages;
    viewerPdf.hidden = pages;
    if (pages) { viewerPages.style.display = ''; viewerPdf.style.display = 'none'; }
    else { viewerPages.style.display = 'none'; viewerPdf.style.display = ''; }
  }
  tabPages.addEventListener('click', function () { switchTab(true); });
  tabPdf.addEventListener('click', function () {
    switchTab(false);
    var iframe = viewerPdf.querySelector('iframe');
    if (!iframe.src) iframe.src = iframe.getAttribute('data-src');
  });

  /* deep links from case cards */
  document.querySelectorAll('[data-page]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      switchTab(true);
      goTo(parseInt(el.getAttribute('data-page'), 10) || 1, true);
    });
  });

  /* hash #viewer?p=N */
  function fromHash() {
    var m = location.hash.match(/p=(\d+)/);
    if (m) {
      switchTab(true);
      goTo(parseInt(m[1], 10) || 1, false);
    }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  render();
})();
