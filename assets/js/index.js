// WRITE YOUR JS CODE HERE
const todaySpaceSection = document.querySelector('#today-in-space');
const launchesSection = document.querySelector('#launches');
const planetsSection = document.querySelector('#planets');
const sidebarToggleBtn = document.querySelector('#sidebar-toggle');
const aside = document.querySelector('aside');
const lightContainer = document.querySelector('#lightBg')


// ------------------- Aside nav links with main3 sections
const navLinks = [...document.querySelectorAll('nav a')];

navLinks[0].addEventListener('click', function () { 
    console.log(this)
    todaySpaceSection.classList.remove('hidden');
    launchesSection.classList.add('hidden');
    planetsSection.classList.add('hidden');
    navLinks.forEach(link => link.classList.remove('bg-blue-500/10', 'text-blue-400'));
    this.classList.add('bg-blue-500/10', 'text-blue-400');
});
navLinks[1].addEventListener('click', function () { 
    planetsSection.classList.add('hidden');
    launchesSection.classList.remove('hidden');
    todaySpaceSection.classList.add('hidden');
    navLinks.forEach(link => link.classList.remove('bg-blue-500/10', 'text-blue-400'));
    this.classList.add('bg-blue-500/10', 'text-blue-400');
});
navLinks[2].addEventListener('click', function () { 
   todaySpaceSection.classList.add('hidden');
    launchesSection.classList.add('hidden');
    planetsSection.classList.remove('hidden');
    navLinks.forEach(link => link.classList.remove('bg-blue-500/10', 'text-blue-400'));
    this.classList.add('bg-blue-500/10', 'text-blue-400');
    
});

sidebarToggleBtn.addEventListener('click', function () { 
  aside.classList.add('sidebar-open')
  lightContainer.classList.add('sidebar-overlay');
});
document.body.addEventListener('click', function (e) { 
  if (e.target == lightContainer) { 
    aside.classList.remove('sidebar-open')
    lightContainer.classList.remove('sidebar-overlay');
  }
});
// ---------------------- start Today Space --------------------------------
const dateInput = document.querySelector('#apod-date-input');
let inputDateValue;
let datesheap = {
    year: 'numeric',
    month: 'long',
    day:'numeric'
};
  
dateInput.addEventListener('input', function () {
  console.log(this.value)
  inputDateValue = this.value;
  dateInput.setAttribute('value', `${inputDateValue}`);
  document.querySelector('.date-input-wrapper span').innerHTML = `
                <span class="text-sm">${new Date(this.value).toLocaleDateString('en-US', datesheap)}</span>`
});
async function todaySpaceandSpisificDay(day) {
  try {
    let respons;
    if (day) {
        respons = await fetch(`https://api.nasa.gov/planetary/apod?api_key=ZPIc7CwqMsvXjSryvKfBlLRx9P8OPQo6dN0r2ZRo&date=${day}`);
    } else {
      respons = await fetch('https://api.nasa.gov/planetary/apod?api_key=ZPIc7CwqMsvXjSryvKfBlLRx9P8OPQo6dN0r2ZRo');
      }
    let data = await respons.json();
    console.log(data);
    displayTodaySpace(data);
  } catch (error) {
    console.log(error);
  }

}
document.querySelector('#load-date-btn').addEventListener('click', function () { 
  console.log(inputDateValue);
  const selectedDate = dateInput.value;
  if (selectedDate) {
    todaySpaceandSpisificDay(selectedDate);
  }
});
todaySpaceandSpisificDay(false);

document.querySelector('#today-apod-btn').onclick = function () {
  todaySpaceandSpisificDay(false);
}

// async function todayImg() {
//   try {
//     let respons = await fetch('https://api.nasa.gov/planetary/apod?api_key=ZPIc7CwqMsvXjSryvKfBlLRx9P8OPQo6dN0r2ZRo');
//     let data = await respons.json();
//     console.log(data);
//     displayTodaySpace(data);
//   } catch (error) {
//     console.log(error)
//   }
  
// }

function displayTodaySpace(todaySpaceData) {
   
  document.querySelector('#apod-date').innerHTML = `Astronomy Picture of the Day - ${new Date(todaySpaceData.date).toLocaleDateString('en-US', datesheap)}`;
  document.querySelector('#apod-image').setAttribute('src', `${todaySpaceData.url}`);

  // بعد 5 مرات تحميل، هيبقى عندك 5 listener
  // document.querySelector('#HDbtn').addEventListener('click', function () {
  //   window.open(`${todaySpaceData.hdurl}`, '_blank');
  // });
  document.querySelector('#HDbtn').onclick = function () {
    window.open(todaySpaceData.hdurl, '_blank');
  };

  dateInput.setAttribute('value', `${todaySpaceData.date}`);
  dateInput.setAttribute('max', `${todaySpaceData.date}`);

  document.querySelector('.date-input-wrapper span').innerHTML = `${new Date(todaySpaceData.date).toLocaleDateString('en-US', datesheap)}`
  
  document.querySelector('#apod-title').innerHTML = `${todaySpaceData.title}`;
  document.querySelector('#apod-date-detail').innerHTML = `<i class="far fa-calendar mr-2"></i>${todaySpaceData.date}</span`
  document.querySelector('#apod-explanation').innerHTML = `${todaySpaceData.explanation}`;
  document.querySelector('#apod-copyright').innerHTML = `${todaySpaceData.copyright}`;

  document.querySelector('#apod-date-info').innerHTML = `${todaySpaceData.date}`;
  document.querySelector('#apod-media-type').innerHTML = `${todaySpaceData.media_type}`;

  
}

// document.querySelector('#load-date-btn').addEventListener('click', function () { 
//   console.log(inputDateValue);
//   const selectedDate = dateInput.value;
//   // speicificDay(selectedDate);
    
//   });
// async function speicificDay(day) {
//   try {
//     let respons = await fetch(`https://api.nasa.gov/planetary/apod?api_key=ZPIc7CwqMsvXjSryvKfBlLRx9P8OPQo6dN0r2ZRo&date=${day}`);
//     let data = await respons.json();
//     console.log(data);
//     displayTodaySpace(data);
//   } catch (error) {
//     console.log(error);
//   }
  // }
  


// ---------------------------------- End Today Space -----------------  -----------------
// --------------------------------- start Launches ----------------------------------
const launchesCount = document.querySelector('#launches-count');

async function getLaunches() {
    try {
      let respons = await fetch('https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10');
      let launchesData = await respons.json();
      
      let allLaunches = launchesData.results;
      console.log(allLaunches);
      launchesCount.innerHTML = `${allLaunches.length} Launches`;
      displayAllLaunches(allLaunches)
      
    } catch (error) {
      console.log(error)
    }
}
getLaunches();
/*
toLocaleDateString() → تاريخ فقط.
toLocaleTimeString() → وقت فقط.
toLocaleString() → تاريخ + وقت.
*/

function displayAllLaunches(allLaunches) {
  
  const launchesGrid = document.querySelector('#launches-grid');
  let cartona = '';
  console.log(allLaunches[0]);
  for (let i = 0; i < allLaunches.length -1; i++){
    // console.log(allLaunches[i].image? allLaunches[i].image.image_url: './assets/images/launch-placeholder.png')
        cartona += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <img src="${allLaunches[i].image?.image_url.search('.jpg') !== -1 ? './assets/images/launch-placeholder.png' : allLaunches[i].image.image_url}" class='w-full h-full' alt="">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${allLaunches[i].status.abbrev} 
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${allLaunches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${allLaunches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(allLaunches[i].window_start).toLocaleDateString('en-US',datesheap)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(allLaunches[i].window_start).toLocaleTimeString('en-US',{hour:'2-digit', minute:'2-digit'})} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${allLaunches[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${allLaunches[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
    }
  launchesGrid.innerHTML = cartona;
  
  document.querySelector('.leading-tight').innerHTML = allLaunches[0].name;
  document.querySelector('#featured-status').innerHTML = allLaunches[0].status.abbrev;

  document.querySelector('#featured-image').innerHTML = `<img class='w-full h-full' 
      src="${allLaunches[0].image?.image_url.search('.jpg') !== -1 ? './assets/images/launch-placeholder.png' : allLaunches[0].image?.image_url}" alt=""> `;

  document.querySelector('#featured-company').innerHTML = allLaunches[0].launch_service_provider.name;

  document.querySelector('#featured-location').innerHTML = allLaunches[0].pad.location.name;
  document.querySelector('#featured-Country').innerHTML = allLaunches[0].mission.agencies[0].country[0].name;
  document.querySelector('#featured-time').innerHTML = `${new Date(allLaunches[0].window_start).toLocaleTimeString('en-US',{hour:'2-digit', minute:'2-digit'})} UTC`;
  document.querySelector('#featured-date').innerHTML = `${new Date(allLaunches[0].window_start).toLocaleDateString('en-US',datesheap)}`;

  document.querySelector('#featured-description').innerHTML = allLaunches[0].mission.description;


  const launchDate = new Date(allLaunches[0].window_start);
  const today = new Date();

  const daysLeft = Math.ceil(
      (launchDate - today) / (1000 * 60 * 60 * 24)
  );
  document.querySelector('#featured-days').innerHTML = `${daysLeft}`;

  console.log('sss',allLaunches[0].image?.image_url.search('.jpg') !== -1?'r':'t' )
}
// ---------------------- End Launches ----------------------------------
// ---------------------- start Planets ----------------------------------
const planetsGrid = [...document.querySelectorAll('.planet-card')];
let finalData;
async function getPlantes(index) {
  try {
    let respons = await fetch('https://solar-system-opendata-proxy.vercel.app/api/planets');
    let PlantesData = await respons.json();
    finalData = PlantesData.bodies
    displayPlant(finalData, index);
  } catch (error) {
    console.log(error);
  }
}
getPlantes(6);

planetsGrid.forEach(function (plant) {
  plant.addEventListener('click', function (e) {

    console.log(e.currentTarget, planetsGrid.indexOf(e.currentTarget));

    let index = planetsGrid.indexOf(e.currentTarget);
    
    getPlantes(index);

  })
})

function displayPlant(finalData,index) {
  const details = {
  image: document.querySelector('#planet-detail-image'),
  name: document.querySelector('#planet-detail-name'),
  description: document.querySelector('#planet-detail-description'),

  distance: document.querySelector('#planet-distance'),
  radius: document.querySelector('#planet-radius'),
  mass: document.querySelector('#planet-mass'),
  density: document.querySelector('#planet-density'),
  orbitalPeriod: document.querySelector('#planet-orbital-period'),
  rotation: document.querySelector('#planet-rotation'),
  moons: document.querySelector('#planet-moons'),
  gravity: document.querySelector('#planet-gravity'),

  discoverer: document.querySelector('#planet-discoverer'),
  discoveryDate: document.querySelector('#planet-discovery-date'),
  bodyType: document.querySelector('#planet-body-type'),
  volume: document.querySelector('#planet-volume'),

  perihelion: document.querySelector('#planet-perihelion'),
  aphelion: document.querySelector('#planet-aphelion'),
  eccentricity: document.querySelector('#planet-eccentricity'),
  inclination: document.querySelector('#planet-inclination'),
  axialTilt: document.querySelector('#planet-axial-tilt'),
  temperature: document.querySelector('#planet-temp'),
  escapeVelocity: document.querySelector('#planet-escape'),

  facts: document.querySelector('#planet-facts')
  };
  
  // small Cardes
  for (let i = 0; i < finalData.length; i++){
      console.log([...planetsGrid[i].children][1].innerHTML) // h4
      let h4 = [...planetsGrid[i].children][1];
      [...planetsGrid[i].children][0].innerHTML = `<img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${finalData[i].image}"
                  alt="Jupiter"
                />`;
    [...planetsGrid[i].children][1].innerHTML = finalData[i].englishName;
    const AU = 149597870.7;
      [...planetsGrid[i].children][2].innerHTML = `${(finalData[i].semimajorAxis / AU).toFixed(2)} AU`;
  }
  

  //details card
  details.image.setAttribute('src', `${finalData[index].image}`);
  details.name.innerHTML = `${finalData[index].englishName}`;
  details.description.innerHTML = `${finalData[index].description}`;

  details.distance.innerHTML = `${finalData[index].semimajorAxis.toLocaleString().split(',',2)} km`;
  details.radius.innerHTML = `${finalData[index].meanRadius} km`;
  details.mass.innerHTML = `${finalData[index].mass.massValue} × 10^${finalData[index].mass.massExponent} kg`;
  details.density.innerHTML = `${finalData[index].density} g/cm³`;

details.orbitalPeriod.innerHTML = `${finalData[index].sideralOrbit} days`;
details.rotation.innerHTML = `${finalData[index].sideralRotation} hours`;
details.moons.innerHTML = `${finalData[index].moons ? finalData[index].moons.length : 0}`;
details.gravity.innerHTML = `${finalData[index].gravity} m/s²`;

details.discoverer.innerHTML = `${finalData[index].discoveredBy || 'Known since antiquity'}`;
details.discoveryDate.innerHTML = `${finalData[index].discoveryDate || 'Ancient times'}`;
details.bodyType.innerHTML = `${finalData[index].type}`;
details.volume.innerHTML = `${finalData[index].vol.volValue} × 10^${finalData[index].vol.volExponent} km³`;

details.perihelion.innerHTML = `${finalData[index].perihelion.toLocaleString()} km`;
details.aphelion.innerHTML = `${finalData[index].aphelion.toLocaleString()} km`;
details.eccentricity.innerHTML = `${finalData[index].eccentricity}`;
details.inclination.innerHTML = `${finalData[index].inclination}°`;
details.axialTilt.innerHTML = `${finalData[index].axialTilt}°`;
details.temperature.innerHTML = `${finalData[index].avgTemp} K`;
details.escapeVelocity.innerHTML = `${finalData[index].escape.toLocaleString()} m/s`;


  details.facts.innerHTML = `<li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${finalData[index].mass.massValue} × 10^${finalData[index].mass.massExponent} kg</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface gravity: ${finalData[index].gravity} m/s²</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${finalData[index].density} g/cm³</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial tilt: ${finalData[index].axialTilt}°/span
                    >
                  </li>`
  
}
// ---------------------- End Planets ----------------------------------



