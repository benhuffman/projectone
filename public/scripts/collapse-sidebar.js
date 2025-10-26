const collapsedSidebar = document.querySelector('.sidebar-collapsed');
  const sidebars = document.querySelectorAll('.sidebar'); // all full sidebars
  const app = document.querySelector('.app');
  const chatHeader = document.querySelector('.chat-header');

  // listen for clicks on collapsed sidebar
  collapsedSidebar.addEventListener('click', e => {
    const target = e.target.closest('button[data-target]');
    if (!target) return;

    // listen for clicks on buttons inside full sidebar
    // **** THIS MAKES IT SO THE CUSTOMIZE BAR IN FULL BAR ACTUALLY GOES TO CUSTOM SECTION ********************** //
      document.querySelectorAll('#sidebar-chats button[data-target]').forEach(btn => {
        btn.addEventListener('click', e => {
          const sidebarId = btn.getAttribute('data-target');
          if (!sidebarId) return;

          // hide all sidebars
          sidebars.forEach(sb => sb.classList.add('hidden'));

          // show the target sidebar
          document.getElementById(sidebarId).classList.remove('hidden');
        });
      });
  // **** THIS MAKES IT SO THE CUSTOMIZE BAR IN FULL BAR ACTUALLY GOES TO CUSTOM SECTION ********************** //

    // hide all full sidebars
    sidebars.forEach(sb => sb.classList.add('hidden'));

    // show the target sidebar
    const sidebarId = target.getAttribute('data-target');
    document.getElementById(sidebarId).classList.remove('hidden');

    // update layout
    collapsedSidebar.style.display = 'none';
    app.style.gridTemplateColumns = '260px 1fr';
    chatHeader.style.left = '260px';
  });

  // collapse buttons
  document.querySelectorAll('.back-button').forEach(btn => {
    btn.addEventListener('click', () => {
      sidebars.forEach(sb => sb.classList.add('hidden'));
      collapsedSidebar.style.display = 'flex';
      app.style.gridTemplateColumns = '56px 1fr';
      chatHeader.style.left = '56px';
    });
  });