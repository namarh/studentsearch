class StudentSearch {
  constructor() {
    this.input      = document.getElementById('searchInput');
    this.dropdown   = document.getElementById('dropdown');
    this.result     = document.getElementById('result');
    this.clearBtn   = document.getElementById('clearBtn');
    this.hint       = document.getElementById('keyboardHint');

    this.activeIndex = -1;
    this.results     = [];

    this._bind();
  }

  _bind() {
    this.input.addEventListener('input',   () => this._onInput());
    this.input.addEventListener('keydown', (e) => this._onKeydown(e));
    this.clearBtn.addEventListener('click', () => this._clear());

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrapper')) this._closeDropdown();
    });
  }

  _onInput() {
    const q = this.input.value;
    this.clearBtn.classList.toggle('visible', q.length > 0);

    if (q.trim().length === 0) {
      this._closeDropdown();
      return;
    }

    this.results     = searchStudents(q);
    this.activeIndex = -1;
    this._renderDropdown(q);
  }

  _onKeydown(e) {
    if (!this.dropdown.classList.contains('open')) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.activeIndex = Math.min(this.activeIndex + 1, this.results.length - 1);
        this._updateActive();
        break;

      case 'ArrowUp':
        e.preventDefault();
        this.activeIndex = Math.max(this.activeIndex - 1, -1);
        this._updateActive();
        break;

      case 'Enter':
        if (this.activeIndex >= 0) {
          e.preventDefault();
          this._selectStudent(this.results[this.activeIndex]);
        }
        break;

      case 'Escape':
        this._closeDropdown();
        this.input.blur();
        break;
    }
  }

  _renderDropdown(query) {
    this.dropdown.innerHTML = '';

    if (this.results.length === 0) {
      this.dropdown.innerHTML = `<div class="dropdown-empty">لا توجد نتائج لـ "${query}"</div>`;
      this.dropdown.classList.add('open');
      this.hint.classList.remove('show');
      return;
    }

    this.results.forEach((student, idx) => {
      const item = document.createElement('div');
      item.className = 'dropdown-item';
      item.dataset.idx = idx;

      const highlightedName = student.name.replace(
        new RegExp(`(${query.trim()})`, 'g'),
        '<mark>$1</mark>'
      );

      item.innerHTML = `
        <span class="item-name">${highlightedName}</span>
        <span class="item-badge">${student.committee}</span>
      `;

      item.addEventListener('mouseenter', () => {
        this.activeIndex = idx;
        this._updateActive();
      });

      item.addEventListener('click', () => this._selectStudent(student));
      this.dropdown.appendChild(item);
    });

    this.dropdown.classList.add('open');
    this.hint.classList.add('show');
  }

  _updateActive() {
    const items = this.dropdown.querySelectorAll('.dropdown-item');
    items.forEach((el, i) => el.classList.toggle('active', i === this.activeIndex));

    if (this.activeIndex >= 0 && items[this.activeIndex]) {
      items[this.activeIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  _selectStudent(student) {
    this.input.value = student.name;
    this.clearBtn.classList.add('visible');
    this._closeDropdown();
    this._showResult(student);
  }

  _showResult(student) {
    const initial = student.name.charAt(0);

    document.getElementById('resultAvatar').textContent    = initial;
    document.getElementById('resultName').textContent      = student.name;
    document.getElementById('resultSub').textContent       = `الفصل ${student.section}`;
    document.getElementById('resultCommittee').textContent = student.committee;
    document.getElementById('resultRoom').textContent      = student.grade;
    document.getElementById('resultSeat').textContent      = student.seat;

    this.result.classList.remove('show');
    void this.result.offsetWidth; // reflow to restart animation
    this.result.classList.add('show');
  }

  _closeDropdown() {
    this.dropdown.classList.remove('open');
    this.dropdown.innerHTML = '';
    this.hint.classList.remove('show');
    this.activeIndex = -1;
  }

  _clear() {
    this.input.value = '';
    this.clearBtn.classList.remove('visible');
    this._closeDropdown();
    this.result.classList.remove('show');
    this.input.focus();
  }
}

document.addEventListener('DOMContentLoaded', () => new StudentSearch());
