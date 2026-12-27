const pasteBtn = document.getElementById('pasteBtn');
const myInput = document.getElementById('input');
const enlaces = document.querySelectorAll('.nav-link');
var type = '';

var next = '';
var prev = '';
var re_url = '';
pasteBtn.addEventListener('mousedown', async () => {
  try {
    // Request permission and read text from clipboard
    const text = await navigator.clipboard.readText();

    // Assign the retrieved text to the input field's value
    myInput.value = text;
    // console.log('Text successfully pasted from clipboard.');
  } catch (err) {
    console.error('Failed to read clipboard contents: ', err);
    alert('Paste failed! Please allow clipboard permissions if prompted.');
  }
  const lista = document.getElementById('lista');
  lista.innerHTML = ''; // Clear the list before adding new items
});

async function handleInputChange(e) {
  e.preventDefault(); // Prevent the default action of the link
  let texto = event.target.getAttribute('href'); 
  type = texto;
    console.log(texto); 
    // event.target.classList.toggle('active');
    for (let i = 0; i < enlaces.length; i++) {
      enlaces[i].classList.remove('active');
    }
    event.target.classList.add('active');
    getData();
};

async function getData(event) {
  lista.innerHTML = ''; // Clear the list before adding new items
  var artist = myInput.value.split(']').pop().replace('[', '').trim().split(' - ')[0];
  // const artist = myInput.value
  // if (!artist) {
  //   console.error('No artist name found in the input.');
  //   alert('Please enter a valid input containing an artist name.');
  //   return;
  // }
  const url = `https://api.discogs.com/database/search?q=${(artist)}&type=${type}&per_page=21&page=1&key=mCziblCiKpnCkOnWaXRQ&secret=gLRZnYjPCSOgiAhvKAUMnKxYRurvbjCk`;
  console.log(artist, url);
  try {
    const response = await fetch(url);
    // console.log(response);

    // Check if the HTTP status code is OK (200-299)
    if (!response.ok) {
      throw Error(`Response status: ${response.status}`);
    }

    const data = await response.json();
    // document.getElementById('title').textContent = data.results[0].title;
    console.log(data.pagination.urls.next);
    for (let i = 0; i < data.results.length; i++) {
      const result = data.results[i];
      const lista = document.getElementById('lista');
      const nuevoElemento = document.createElement('div');
      nuevoElemento.appendChild(document.createElement('img')).src = result.cover_image;
      nuevoElemento.appendChild(document.createElement('p')).textContent = result.title;
      nuevoElemento.appendChild(document.createElement('p')).textContent = result.year;

      nuevoElemento.classList.add('result-item');
      lista.appendChild(nuevoElemento);
      const item = document.getElementsByClassName('result-item')[i];
          item.addEventListener('click', () => {
            getArtistData(result.resource_url);
            // alert('ddd');
    
          });
      // r_url = result.resource_url;

    }
    next = data.pagination.urls.next;
    prev = data.pagination.urls.prev


  } catch (error) {
    console.error('Error fetching data:', error.message);
  }
  document.getElementById('title').textContent = myInput.value.split(']').pop().replace('[', '').trim().split(' - ')[0];

};



// const item = document.querySelector('.result-item');

// item.addEventListener('click', getArtistData());

async function getArtistData(e) {
  // console.log('Fetching artist data...', e);
  lista.innerHTML = ''; // Clear the list before adding new items
  
  const nuevoElemento = document.createElement('div');
  
  fetch(e + '?key=mCziblCiKpnCkOnWaXRQ&secret=gLRZnYjPCSOgiAhvKAUMnKxYRurvbjCk')
  .then(response => response.json())
  .then(data => {
    console.log('Detailed data:', data);
      var head = document.createElement('div');
      if (data.images && data.images.length > 0) {
        head.appendChild(document.createElement('img')).src = data.images[0].uri;
      }
      head.appendChild(document.createElement('div')).appendChild(document.createElement('p')).textContent = data.name;
      if (data.namevariations && data.namevariations.length > 0) {
        var namevariationsList = head.lastChild.appendChild(document.createElement('ul'));
        namevariationsList.appendChild(document.createElement('h4')).textContent = 'Nombres'
        // namevariationsList.classList.add('list-group');

        for (let i = 0; i < data.namevariations.length; i++) {
          namevariationsList.appendChild(document.createElement('li')).textContent = data.namevariations[i];
        }


      }
      if (data.members && data.members.length > 0) {
        var membersList = head.lastChild.appendChild(document.createElement('ul'));
        membersList.appendChild(document.createElement('h4')).textContent = 'Miembros'
        for (let i = 0; i < data.members.length; i++) {
          membersList.appendChild(document.createElement('li')).textContent = data.members[i].name;
        }
      }
      if (data.groups && data.groups.length > 0) {
        var groupsList = head.lastChild.appendChild(document.createElement('ul'));
        groupsList.appendChild(document.createElement('h4')).textContent = 'Grupos'
        for (let i = 0; i < data.groups.length; i++) {
          groupsList.appendChild(document.createElement('li')).textContent = data.groups[i].name;
        }
        // head.lastChild.appendChild(document.createElement('p')).textContent = data.groups ? data.groups.map(group => group.name).join(', ') : 'No groups listed';
      }

      nuevoElemento.appendChild(head);
      nuevoElemento.appendChild(document.createElement('p')).textContent = data.profile;
      if (data.urls && data.urls.length > 0) {
        var urlsList = nuevoElemento.appendChild(document.createElement('ul'));
        urlsList.appendChild(document.createElement('h4')).textContent = 'Enlaces'
        for (let i = 0; i < data.urls.length; i++) {
          urlsList.appendChild(document.createElement('li'))
          urlsList.appendChild(document.createElement('a')).href = data.urls[i];
          urlsList.lastChild.textContent = data.urls[i].split('.')[1]
        }
      }
      if (data.images && data.images.length > 1) {
        var imagesContainer = nuevoElemento.appendChild(document.createElement('div'));
        imagesContainer.classList.add('images-container');
        for (let i = 1; i < data.images.length; i++) {
          imagesContainer.appendChild(document.createElement('img')).src = data.images[i].uri;
        }
      }
      nuevoElemento.classList.add('result-artist');
      lista.appendChild(nuevoElemento);
    })


  lista.appendChild(nuevoElemento);

}


// window.addEventListener('scroll', () => {
//   const totalPageHeight = document.documentElement.scrollHeight;
//   const scrollPosition = window.innerHeight + window.scrollY;

//   // Check if the user is within 5px of the bottom
//   if (scrollPosition >= totalPageHeight - 0.9) {
//     // console.log('Reached the bottom!' + next);
//     // scrollDown();
//     return
//   }
// });



    async function nextPage(e) {
      console.log(e);
    lista.innerHTML = '';
      try {
        const response = await fetch(e);
        // console.log(response);
    
        // Check if the HTTP status code is OK (200-299)
        if (!response.ok) {
          throw Error(`Response status: ${response.status}`);
        }
    
        const data = await response.json();
        // document.getElementById('title').textContent = data.results[0].title;
        // console.log(data.pagination.urls.next);
        for (let i = 0; i < data.results.length; i++) {
          const result = data.results[i];
          const lista = document.getElementById('lista');
          const nuevoElemento = document.createElement('div');
          nuevoElemento.appendChild(document.createElement('img')).src = result.cover_image;
          nuevoElemento.appendChild(document.createElement('p')).textContent = result.title;
          nuevoElemento.appendChild(document.createElement('p')).textContent = result.year;
    
          nuevoElemento.classList.add('result-item');
          lista.appendChild(nuevoElemento);
          const item = document.getElementsByClassName('result-item')[i];
          item.addEventListener("click", () => {
            getArtistData(result.resource_url);
            // alert('ddd');
    
          });
        }
        next = data.pagination.urls.next;
        prev = data.pagination.urls.prev
    
      } catch (error) {
        console.error('Error fetching data:', error.message);
      }
    }

    async function prevPage(e) {
      console.log('prev',e);
    lista.innerHTML = '';
      try {
        const response = await fetch(e);
        // console.log(response);
    
        // Check if the HTTP status code is OK (200-299)
        if (!response.ok) {
          throw Error(`Response status: ${response.status}`);
        }
    
        const data = await response.json();
        // document.getElementById('title').textContent = data.results[0].title;
        // console.log(data.pagination.urls.next);
        for (let i = 0; i < data.results.length; i++) {
          const result = data.results[i];
          const lista = document.getElementById('lista');
          const nuevoElemento = document.createElement('div');
          nuevoElemento.appendChild(document.createElement('img')).src = result.cover_image;
          nuevoElemento.appendChild(document.createElement('p')).textContent = result.title;
          nuevoElemento.appendChild(document.createElement('p')).textContent = result.year;
    
          nuevoElemento.classList.add('result-item');
          lista.appendChild(nuevoElemento);
          const item = document.getElementsByClassName('result-item')[i];
          item.addEventListener("click", () => {
            getArtistData(result.resource_url);
            // alert('ddd');
    
          });
        }
        next = data.pagination.urls.next;
        prev = data.pagination.urls.prev
    
      } catch (error) {
        console.error('Error fetching data:', error.message);
      }
    }