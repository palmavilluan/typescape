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


//ABSCHNITT leaflet create

    //BEREICH map 
    const map = new LeafletMap('map_container').setView([46.9480, 7.4474], 13);

    const tile = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);


    //BEREICH icon
    class thumbIcon extends Icon {
      static defaultOptions = {
      iconSize:     [icon_width, icon_height], 
      iconAnchor:   [icon_width/2, icon_height/2],
      popupAnchor:  [0, icon_height/2]
      };
    }

    const icon_1 = new thumbIcon({iconUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg'})



/*     const icon = new Icon({
      iconUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg',
      shadowUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg',
      iconSize:     [icon_width, icon_height], // size of the icon
      shadowSize:   [icon_width, icon_height], // size of the shadow
      iconAnchor:   [icon_width/2, icon_height/2], // point of the icon which will correspond to marker's location
      shadowAnchor: [icon_width/2, icon_height/2],  // the same for the shadow
      popupAnchor:  [0, icon_height/2] // point from which the popup should open relative to the iconAnchor
    });
 */

    //BEREICH popup
    const popup = new Popup()



//ABSCHNITT leaflet fill
const marker = new Marker([46.9480, 7.4474], {icon: icon_1}).addTo(map);
marker.bindPopup("<b>Hello world!</b><br>I am a popup.")




//ABSCHNITT funktionen


//FUNKTION onMapClick
function onMapClick(e) {
  popup
    .setLatLng(e.latlng)
    .setContent("You clicked the map at " + e.latlng.toString())
    .openOn(map);
}//ENDE

map.on('click', onMapClick);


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
