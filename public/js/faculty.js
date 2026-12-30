(() => {
  const buttons = [...document.querySelectorAll('[data-department-filter]')];
  const groups = [...document.querySelectorAll('[data-faculty-group]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.departmentFilter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    groups.forEach(group => { group.hidden = selected !== 'all' && group.dataset.facultyGroup !== selected; });
  }));
})();
