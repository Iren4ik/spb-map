import React from 'react';
import ReactDOM from 'react-dom';

// Используем top-level-await для загрузки модуля
const [ymaps3React] = await Promise.all([ymaps3.import('@yandex/ymaps3-reactify'), ymaps3.ready]);

// Привязываем reactify к React и ReactDOM
export const reactify = ymaps3React.reactify.bindTo(React, ReactDOM);

// Экспортируем компоненты
export const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = reactify.module(ymaps3);