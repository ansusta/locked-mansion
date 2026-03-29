

  const state = {
    hasBook: false,
    hasSeen: { window: false, desk: false, Code: false },
    //add a function to see if they seen the code
    timesSeen : { window: 0, desk: 0 },
    safeSolved: false,
    hasKey: false,
  };

  let wrongPass=0;
  let msgTimer;

  function showMsg(text) {
    const bar = document.getElementById('msg-bar');
    bar.textContent = text;
    bar.classList.add('show');
    clearTimeout(msgTimer);
    msgTimer = setTimeout(() => bar.classList.remove('show'), 3000);
  }

  //to do 
  function showBar(text){}

  function openPanel(id) {
    document.getElementById(id).classList.add('open');
  }
  function closePanel(id) {
    document.getElementById(id).classList.remove('open');
  }


  function clickDoor() {
    if (state.hasKey) {
      document.getElementById('win-screen').classList.add('show');
    } else {
      openPanel('panel-door');
    }
  }

  function clickWindow() {
    if(state.hasSeen.window){
       state.timesSeen.window++;
      console.log(state.timesSeen.window);
      switch(state.timesSeen.window){
        case 2: showMsg("still the same");
                break;
        case 3: showMsg("dont waste your time nothing new to see");
                break;
        case 4: showMsg("why are you still here?");
                break;
        case 5: showMsg("dont u have mysteries to solve?");
                break;
        default: showMsg("ok fine thats it take this acheivement and stop looking out the window ");
    }
    //to do add achevement for looking out the window too many times
  }else{
    state.hasSeen.window = true;
    state.timesSeen.window++;
    openPanel('panel-window');}
  }

  function clickBookshelf() {
    if (state.hasBook) {
      showMsg("You've already taken the old book.");
    } else {
      openPanel('panel-bookshelf');
    }
  }

  function openBook() {
    closePanel('panel-bookshelf');
    state.hasBook = true;
    addToInventory('📖', 'Old Journal');
    showMsg("You pick up the old journal. Maybe page 42 holds something...");
    // allow reading
    setTimeout(() => openPanel('panel-book'), 600);
  }

  function clickPainting() {
    if (state.safeSolved) {
      document.getElementById('safe-box').style.display = 'none';
      document.getElementById('safe-desc').textContent = 'The safe hangs open. You already retrieved the key.';
    }
    openPanel('panel-painting');
  }

  function clickDesk() {
    openPanel('panel-desk');
  }

 
  function digitKey(e, idx) {
    if (e.key >= '0' && e.key <= '9') {
      document.getElementById('d' + idx).value = e.key;
      if (idx < 3) document.getElementById('d' + (idx+1)).focus();
      e.preventDefault();
    } else if (e.key === 'Backspace') {
      document.getElementById('d' + idx).value = '';
      if (idx > 0) document.getElementById('d' + (idx-1)).focus();
      e.preventDefault();
    } else if (e.key === 'Enter') {
      trySafe();
    }
  }

  function trySafe() {
    if (state.safeSolved) { showMsg("The safe is already open."); return; }else{
    const v = ['d0','d1','d2','d3'].map(id => document.getElementById(id).value).join('');
    const fb = document.getElementById('safe-feedback');
    if (v === '1880') {
      fb.style.color = '#6bcf7f';
      fb.textContent = '✓ Click — the safe swings open!';
      state.safeSolved = true;
      setTimeout(() => {
        closePanel('panel-painting');
        state.hasKey = true;
        addToInventory('🗝️', 'Brass Key');
        showMsg("You find a brass key inside the safe!");
        document.getElementById('door-text').textContent = 'The brass key slides into the lock with a satisfying click. You can leave!';
      }, 900);
    } else {//to do stop the player from guessing
      wrongPass++;
      if(wrongPass>=3){
        //tell them they alr got their chances
         //lock them until they see the code

      }else{
      fb.style.color = '#cf6b6b';
      fb.textContent = '✗ Wrong combination. Try again.';
      ['d0','d1','d2', 'd3'].forEach(id => {
        const el = document.getElementById(id);
        el.style.borderColor = '#cf6b6b';
        setTimeout(() => el.style.borderColor = 'var(--gold)', 600);
      });
    }}}
  }

 
  let invCount = 0;
  function addToInventory(icon, label) {
    if (invCount >= 4) return;
    const slot = document.getElementById('inv-' + invCount);
    slot.innerHTML = `<span>${icon}</span><span class="tooltip">${label}</span>`;
    slot.classList.add('active');
    invCount++;
  }


  function resetGame() {
    state.hasBook = false;
    state.safeSolved = false;
    state.hasKey = false;
    invCount = 0;
    for (let i = 0; i < 4; i++) {
      const s = document.getElementById('inv-' + i);
      s.innerHTML = '<span class="tooltip">empty</span>';
      s.classList.remove('active');
    }
    ['d0','d1','d2', 'd3'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('safe-feedback').textContent = '';
    document.getElementById('safe-box').style.display = 'block';
    document.getElementById('safe-desc').textContent = 'The painting swings open to reveal a small iron safe set into the wall. A three-digit combination lock.';
    document.getElementById('door-text').textContent = "A heavy oak door with a brass knob. It's firmly locked — you'll need a key to open it.";
    document.getElementById('win-screen').classList.remove('show');
    document.querySelectorAll('.panel-overlay').forEach(p => p.classList.remove('open'));
  }

 
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.panel-overlay.open').forEach(p => p.classList.remove('open'));
    }
  });

  
  document.querySelectorAll('.panel-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });