console.log("loaded: script.js")

//ABSCHNITT import
import {LeafletMap, TileLayer, Marker, Popup, Icon} from 'leaflet';

//ABSCHNITT variabeln
var map_is_visible = 1;

const icon_width_base = 14.8;
const icon_height_base = 21.0;
const icon_scale_base = 4;

var icon_width = icon_width_base * icon_scale_base;
var icon_height = icon_height_base * icon_scale_base;

const popup_scale_base = 4;

var popup_width = icon_width_base * icon_scale_base * popup_scale_base;
var popup_height = icon_height_base * icon_scale_base * popup_scale_base;

//ABSCHNITT leaflet create

    //BEREICH map 
    const map = new LeafletMap('map_container').setView([46.9480, 7.4474], 13);

    const tile = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);


    //BEREICH icon
    class icon_thumb extends Icon {
      static defaultOptions = {
      iconSize:     [icon_width, icon_height], 
      iconAnchor:   [icon_width/2, icon_height/2],
      popupAnchor:  [0, icon_height/2]
      };
    }

    const icon_1 = new icon_thumb({iconUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg'})


    //BEREICH popup
    const popup_options = {
      pane: 'popupPane',
      offset: [0, popup_width/2],
      maxWidth: popup_width,
      minWidth: 50,
      maxHeight:null,
      autoPan: true,
      autoPanPadding: [5, 5],
      keepInView: false,
      closeButton: false,
      autoClose: true,
      className: '',
      trackResize: true,
      closeOnClick: true

    }


    class popup_thumb extends Popup {
      static defaultOptions = popup_options

    }




    const popup_click = new popup_thumb();

    const popup_1 = new popup_thumb();

   

    const popup_img = document.createElement("img")
    popup_img.classList.add("popup_img")
    popup_img.src = "../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg"

    const popup_div = document.createElement("div")
    popup_div.classList.add("popup_div")

    popup_div.appendChild(popup_img)
    
    popup_1.setContent(popup_div)

    /* popup_1.setContent("<b>Hallo Welt!</b>") */


    var table;
    var table_path = "../../00_assets/tSpace_tabelle.csv";


    function table_load(path){
      return new Promise ((resolve, reject) => {

        Papa.parse(path, {
          download: true,
          header: true,
          skipEmptyLines: true,
          complete: function(results) {
                resolve(results.data);
            },
          error: function(err) {
                reject(err);
            }
        })

      })

    }


    async function start(){

      try {
        table = await table_load(table_path);

        console.log("table: ", table)
      } catch (err){
        console.error("Failed to load CSV:", err)
      }
    }


    start();



/* Papa.parse("../../00_assets/tSpace_tabelle.csv", {
	download: true,
  header: true,
  skipEmptyLines: true,
  complete: function(results) {
        tabelle = results.data;

    },
    error: function(err) {
        console.error("Failed to load CSV:", err);
    }

})

console.log("tabelle: ", tabelle) */



//ABSCHNITT leaflet fill
const marker_1 = new Marker([46.9480, 7.4474], {icon: icon_1}).addTo(map);
marker_1.bindPopup(popup_1)


const marker_2 = new Marker([46.9442, 7.42771], {icon: icon_1}).addTo(map);
marker_2.bindPopup(popup_1)

const marker_3 = new Marker([46.9432, 7.40684], {icon: icon_1}).addTo(map);
marker_3.bindPopup(popup_1)







//ABSCHNITT funktionen


//FUNKTION map_onClick
function map_onClick(e) {

  const lat = num_round(e.latlng.lat, 7)
  const lng = num_round(e.latlng.lng, 7)

  popup_click
    .setLatLng(e.latlng)
    .setContent(`[${lat}, ${lng}]`)
    .openOn(map);

    console.log("clicked at:", e.latlng)

}//ENDE

map.on('click', map_onClick);


//FUNKTION
function map_toggle(){

  if (map_is_visible == 1){

    tile.setOpacity(0)

    map_is_visible = 0

    console.log(map_is_visible)

  } else {

    tile.setOpacity(1)

    map_is_visible = 1

    console.log(map_is_visible)

  }


}

const map_toggle_btn = document.querySelector('#map_toggle_btn')

map_toggle_btn.addEventListener("click", map_toggle)


function num_round(n, len){

  return Number(n.toPrecision(len).toString().slice(0,len))

}

