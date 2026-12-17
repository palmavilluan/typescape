console.log("loaded: script.js")

//ABSCHNITT import
import {LeafletMap, TileLayer, Marker, Popup, Icon} from 'leaflet';

    var show_map = 0;
    var cur_img;
		
    const map = new LeafletMap('map').setView([46.9480, 7.4474], 13);

    const tile = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);


  const width_base = 14.8;
  const height_base = 21.0;

  const scale_icon = 4;

  var width_icon = width_base * scale_icon;
  var height_icon = height_base * scale_icon;

 
   const thumb_icon = new Icon({
      iconUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg',
      shadowUrl: '../00_assets/01_pics/initialeSkizze_sprachSkizzen_20260802_0000_small.jpg',
      iconSize:     [width_icon, height_icon], // size of the icon
      shadowSize:   [width_icon, height_icon], // size of the shadow
      iconAnchor:   [width_icon/2, height_icon/2], // point of the icon which will correspond to marker's location
      shadowAnchor: [width_icon/2, height_icon/2],  // the same for the shadow
      popupAnchor:  [0, height_icon/2] // point from which the popup should open relative to the iconAnchor
    });
 
    const marker = new Marker([46.9480, 7.4474], {icon: thumb_icon}).addTo(map);

    marker.bindPopup("<b>Hello world!</b><br>I am a popup.")

    const popup = new Popup()


    function onMapClick(e) {
      popup
        .setLatLng(e.latlng)
        .setContent("You clicked the map at " + e.latlng.toString())
        .openOn(map);
    }

    map.on('click', onMapClick);


    function set_showMap(){

      if (show_map == 1){

        tile.setOpacity(0)

        show_map = 0

        console.log(show_map)

      } else {

        tile.setOpacity(1)

        show_map = 1

        console.log(show_map)

      }


    }

    const but_toggleMap = document.querySelector('#but_toggleMap')

    but_toggleMap.addEventListener("click", set_showMap)
