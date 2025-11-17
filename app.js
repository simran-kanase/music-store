 const albums = [
      {id:1,title:'song1',artist:'artist',genre:'pop',price:4.99},
      {id:2,title:'song2',artist:'artist',genre:'genre',price:3.99},
      {id:3,title:'song3',artist:'artist',genre:'Pop',price:2.99},
      {id:4,title:'song4',artist:'artist',genre:'pop',price:4.49}
    ];

    const grid = document.getElementById('grid');
    const search = document.getElementById('search');
    const genre = document.getElementById('genre');
    const noResults = document.getElementById('no-results');
    const m = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.getElementById('close-modal');

    function renderGenres(){
      const g = ['all', ...new Set(albums.map(a=>a.genre))];
      genre.innerHTML = g.map(x=>`<option value="${x}">${x}</option>`).join('');
    }

    function matches(a, q, g){
      if(g !== 'all' && a.genre !== g) return false;
      if(!q) return true;
      q = q.toLowerCase();
      return a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q);
    }

    function render(){
      const q = search.value.trim();
      const gVal = genre.value;
      const shown = albums.filter(a=>matches(a, q, gVal));
      grid.innerHTML = '';
      if(shown.length === 0){noResults.style.display = 'block';return;} else {noResults.style.display = 'none'}
      shown.forEach(a=>{
        const d = document.createElement('div'); d.className = 'card';
        d.innerHTML = `
          <div class='cover'>${a.title.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
          <div class='title'>${a.title}</div>
          <div class='meta'><span>${a.artist}</span><span>• ${a.genre}</span><span style='float:right'>${a.price.toFixed(2)}Rs</span></div>
          <div class='cta'>
            <button class='btn secondary' data-info='${a.id}'>Info</button>
            <button class='btn primary' data-buy='${a.id}'>Buy</button>
          </div>`;
        grid.appendChild(d);
      });
    }

    document.addEventListener('click', e=>{
      const info = e.target.closest('[data-info]');
      const buy = e.target.closest('[data-buy]');
      if(info){const id = +info.getAttribute('data-info'); const a = albums.find(x=>x.id===id); modalTitle.textContent = a.title; modalBody.textContent = `${a.artist} — ${a.genre} — ${a.price.toFixed(2)}$`; m.classList.add('open');}
      if(buy){const id = +buy.getAttribute('data-buy'); const a = albums.find(x=>x.id===id); modalTitle.textContent = 'Purchase demo'; modalBody.textContent = `You chose to buy "${a.title}" by ${a.artist}. This demo doesn't process payments.`; m.classList.add('open');}
    });

    closeModal.addEventListener('click', ()=>{m.classList.remove('open');});

    search.addEventListener('input', render);
    genre.addEventListener('change', render);

    // init
    renderGenres(); render();