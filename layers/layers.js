var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=p&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_EsriLightGray_1 = new ol.layer.Tile({
            'title': 'Esri Light Gray',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Watershed_2 = new ol.format.GeoJSON();
var features_Watershed_2 = format_Watershed_2.readFeatures(json_Watershed_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Watershed_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Watershed_2.addFeatures(features_Watershed_2);
var lyr_Watershed_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Watershed_2, 
                style: style_Watershed_2,
                popuplayertitle: 'Watershed',
                interactive: true,
                title: '<img src="styles/legend/Watershed_2.png" /> Watershed'
            });
var format_2Dmodelling_3 = new ol.format.GeoJSON();
var features_2Dmodelling_3 = format_2Dmodelling_3.readFeatures(json_2Dmodelling_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2Dmodelling_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2Dmodelling_3.addFeatures(features_2Dmodelling_3);
var lyr_2Dmodelling_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2Dmodelling_3, 
                style: style_2Dmodelling_3,
                popuplayertitle: '2D modelling',
                interactive: true,
                title: '<img src="styles/legend/2Dmodelling_3.png" /> 2D modelling'
            });
var format_Springs_4 = new ol.format.GeoJSON();
var features_Springs_4 = format_Springs_4.readFeatures(json_Springs_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Springs_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Springs_4.addFeatures(features_Springs_4);
var lyr_Springs_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Springs_4, 
                style: style_Springs_4,
                popuplayertitle: 'Springs',
                interactive: true,
                title: '<img src="styles/legend/Springs_4.png" /> Springs'
            });
var format_Chayriver_5 = new ol.format.GeoJSON();
var features_Chayriver_5 = format_Chayriver_5.readFeatures(json_Chayriver_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Chayriver_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Chayriver_5.addFeatures(features_Chayriver_5);
var lyr_Chayriver_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Chayriver_5, 
                style: style_Chayriver_5,
                popuplayertitle: 'Chay river',
                interactive: true,
                title: '<img src="styles/legend/Chayriver_5.png" /> Chay river'
            });
var format_Hydropower_6 = new ol.format.GeoJSON();
var features_Hydropower_6 = format_Hydropower_6.readFeatures(json_Hydropower_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hydropower_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hydropower_6.addFeatures(features_Hydropower_6);
var lyr_Hydropower_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hydropower_6, 
                style: style_Hydropower_6,
                popuplayertitle: 'Hydropower',
                interactive: true,
                title: '<img src="styles/legend/Hydropower_6.png" /> Hydropower'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_EsriLightGray_1.setVisible(true);lyr_Watershed_2.setVisible(true);lyr_2Dmodelling_3.setVisible(true);lyr_Springs_4.setVisible(true);lyr_Chayriver_5.setVisible(true);lyr_Hydropower_6.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_EsriLightGray_1,lyr_Watershed_2,lyr_2Dmodelling_3,lyr_Springs_4,lyr_Chayriver_5,lyr_Hydropower_6];
lyr_Watershed_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'F_km2': 'F_km2', });
lyr_2Dmodelling_3.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Springs_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ARCID': 'ARCID', 'GRID_CODE': 'GRID_CODE', 'FROM_NODE': 'FROM_NODE', 'TO_NODE': 'TO_NODE', 'Subbasin': 'Subbasin', 'SubbasinR': 'SubbasinR', 'AreaC': 'AreaC', 'Len2': 'Len2', 'Shape_Leng': 'Shape_Leng', });
lyr_Chayriver_5.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', });
lyr_Hydropower_6.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', });
lyr_Watershed_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'F_km2': 'TextEdit', });
lyr_2Dmodelling_3.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'TextEdit', 'Base': 'TextEdit', 'Clamped': 'TextEdit', 'Extruded': 'TextEdit', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Springs_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'ARCID': 'TextEdit', 'GRID_CODE': 'TextEdit', 'FROM_NODE': 'TextEdit', 'TO_NODE': 'TextEdit', 'Subbasin': 'TextEdit', 'SubbasinR': 'TextEdit', 'AreaC': 'TextEdit', 'Len2': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Chayriver_5.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', });
lyr_Hydropower_6.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', });
lyr_Watershed_2.set('fieldLabels', {'OBJECTID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'F_km2': 'no label', });
lyr_2Dmodelling_3.set('fieldLabels', {'OID_': 'no label', 'Name': 'no label', 'FolderPath': 'no label', 'SymbolID': 'no label', 'AltMode': 'no label', 'Base': 'no label', 'Clamped': 'no label', 'Extruded': 'no label', 'Snippet': 'no label', 'PopupInfo': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Springs_4.set('fieldLabels', {'OBJECTID': 'no label', 'ARCID': 'no label', 'GRID_CODE': 'no label', 'FROM_NODE': 'no label', 'TO_NODE': 'no label', 'Subbasin': 'no label', 'SubbasinR': 'no label', 'AreaC': 'no label', 'Len2': 'no label', 'Shape_Leng': 'no label', });
lyr_Chayriver_5.set('fieldLabels', {'OID_': 'no label', 'Name': 'no label', });
lyr_Hydropower_6.set('fieldLabels', {'OID_': 'no label', 'Name': 'no label', });
lyr_Hydropower_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});