// Progressive enhancement for Sudoku Public portal
(function () {
  document.documentElement.classList.add('js-enabled');

  // 1. Sticky header shadow + reading progress bar
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.reading-progress');

  function updateScrollState() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) {
      header.classList.toggle('scrolled', y > 10);
    }
    if (progressBar) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // 2. Mobile navigation toggle (with Escape & outside-tap dismissal)
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  function closeMenu() {
    if (!toggleBtn || !navLinks) return;
    navLinks.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = '&#9776;';
  }

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const expanded = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      toggleBtn.innerHTML = expanded ? '&#10005;' : '&#9776;';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') && header && !header.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 3. Scroll reveal cards & sections (safe for tall mobile sections & anchor jumps)
  const reveals = document.querySelectorAll('.reveal');
  function revealVisibleNow() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    reveals.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 40) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
    revealVisibleNow();
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
    window.addEventListener('resize', revealVisibleNow, { passive: true });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // 4. Interactive Accordions
  document.querySelectorAll('.acc-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.acc-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // 5. Active Table-of-Contents highlighting on document pages
  const tocLinks = document.querySelectorAll('.toc-list a');
  const docSections = document.querySelectorAll('.doc-section[id]');
  if ('IntersectionObserver' in window && tocLinks.length > 0 && docSections.length > 0) {
    const tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            tocLinks.forEach(function (a) {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    docSections.forEach(function (sec) {
      tocObserver.observe(sec);
    });
  }

  // 6. Data Safety / Audit filter tabs on policy.html
  const tabBtns = document.querySelectorAll('.tab-btn[data-filter]');
  const filterRows = document.querySelectorAll('[data-category]');
  if (tabBtns.length > 0 && filterRows.length > 0) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');
        tabBtns.forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        filterRows.forEach(function (row) {
          const cat = row.getAttribute('data-category');
          row.style.display = filter === 'all' || cat === filter ? '' : 'none';
        });
      });
    });
  }

  // 7. Mobile touch highlight for interactive hero Sudoku preview tiles
  const boardCells = document.querySelectorAll('.sudoku-mini-board .sudoku-cell');
  if (boardCells.length > 0) {
    boardCells.forEach(function (cell) {
      cell.addEventListener('click', function () {
        const already = cell.classList.contains('is-tapped');
        boardCells.forEach(function (c) {
          c.classList.remove('is-tapped');
        });
        if (!already) {
          cell.classList.add('is-tapped');
        }
      });
    });
  }

  // 8. Responsive table cell labels fallback
  document.querySelectorAll('.table-wrap table').forEach(function (table) {
    const headers = Array.from(table.querySelectorAll('thead th')).map(function (th) {
      return th.textContent.trim();
    });
    if (headers.length === 0) return;
    table.querySelectorAll('tbody tr').forEach(function (row) {
      Array.from(row.children).forEach(function (cell, idx) {
        if (!cell.hasAttribute('data-label') && headers[idx]) {
          cell.setAttribute('data-label', headers[idx]);
        }
      });
    });
  });
})();
