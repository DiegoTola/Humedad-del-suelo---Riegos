var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var lyr_Humedaddelsueloprediccinconmodelo_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Humedad del suelo (predicción con modelo)<br />\
    <img src="styles/legend/Humedaddelsueloprediccinconmodelo_1_0.png" /> <= 10<br />\
    <img src="styles/legend/Humedaddelsueloprediccinconmodelo_1_1.png" /> 10 - 15<br />\
    <img src="styles/legend/Humedaddelsueloprediccinconmodelo_1_2.png" /> 15 - 20<br />\
    <img src="styles/legend/Humedaddelsueloprediccinconmodelo_1_3.png" /> 20 - 25<br />\
    <img src="styles/legend/Humedaddelsueloprediccinconmodelo_1_4.png" /> > 25<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Humedaddelsueloprediccinconmodelo_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-7606700.000000, -1865774.115378, -7603660.000000, -1864960.518491]
        })
    });
var format_Modulo_riegos_2 = new ol.format.GeoJSON();
var features_Modulo_riegos_2 = format_Modulo_riegos_2.readFeatures(json_Modulo_riegos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Modulo_riegos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Modulo_riegos_2.addFeatures(features_Modulo_riegos_2);
var lyr_Modulo_riegos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Modulo_riegos_2, 
                style: style_Modulo_riegos_2,
                popuplayertitle: 'Modulo_riegos',
                interactive: true,
                title: '<img src="styles/legend/Modulo_riegos_2.png" /> Modulo_riegos'
            });
var format_Humedaddelsuelomedicin_3 = new ol.format.GeoJSON();
var features_Humedaddelsuelomedicin_3 = format_Humedaddelsuelomedicin_3.readFeatures(json_Humedaddelsuelomedicin_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Humedaddelsuelomedicin_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Humedaddelsuelomedicin_3.addFeatures(features_Humedaddelsuelomedicin_3);
var lyr_Humedaddelsuelomedicin_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Humedaddelsuelomedicin_3, 
                style: style_Humedaddelsuelomedicin_3,
                popuplayertitle: 'Humedad del suelo (medición)',
                interactive: true,
    title: 'Humedad del suelo (medición)<br />\
    <img src="styles/legend/Humedaddelsuelomedicin_3_0.png" /> 10<<br />\
    <img src="styles/legend/Humedaddelsuelomedicin_3_1.png" /> 10 - 15<br />\
    <img src="styles/legend/Humedaddelsuelomedicin_3_2.png" /> 15 - 20<br />\
    <img src="styles/legend/Humedaddelsuelomedicin_3_3.png" /> 20 - 25<br />\
    <img src="styles/legend/Humedaddelsuelomedicin_3_4.png" /> >25<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Humedaddelsueloprediccinconmodelo_1.setVisible(true);lyr_Modulo_riegos_2.setVisible(true);lyr_Humedaddelsuelomedicin_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Humedaddelsueloprediccinconmodelo_1,lyr_Modulo_riegos_2,lyr_Humedaddelsuelomedicin_3];
lyr_Modulo_riegos_2.set('fieldAliases', {'fid': 'fid', });
lyr_Humedaddelsuelomedicin_3.set('fieldAliases', {'fid': 'fid', 'Hmd': 'Hmd', });
lyr_Modulo_riegos_2.set('fieldImages', {'fid': '', });
lyr_Humedaddelsuelomedicin_3.set('fieldImages', {'fid': '', 'Hmd': '', });
lyr_Modulo_riegos_2.set('fieldLabels', {'fid': 'no label', });
lyr_Humedaddelsuelomedicin_3.set('fieldLabels', {'fid': 'no label', 'Hmd': 'no label', });
lyr_Humedaddelsuelomedicin_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});