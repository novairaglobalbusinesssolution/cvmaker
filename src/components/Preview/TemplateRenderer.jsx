import React from 'react';
import ZurichTemplate from './templates/ZurichTemplate';
import BerlinTemplate from './templates/BerlinTemplate';
import TokyoTemplate from './templates/TokyoTemplate';
import NewYorkTemplate from './templates/NewYorkTemplate';
import StockholmTemplate from './templates/StockholmTemplate';
import ParisTemplate from './templates/ParisTemplate';
import SanFranciscoTemplate from './templates/SanFranciscoTemplate';
import LondonTemplate from './templates/LondonTemplate';
import SingaporeTemplate from './templates/SingaporeTemplate';
import MilanTemplate from './templates/MilanTemplate';
import CambridgeTemplate from './templates/CambridgeTemplate';
import TorontoTemplate from './templates/TorontoTemplate';
import AtsStrictTemplate from './templates/AtsStrictTemplate';
import { all100Templates } from '../../data/templatesData';
import { isAtsStrictTemplateId } from '../../data/atsTemplatesConfig';

export default function TemplateRenderer({ data, design, minCanvasHeight }) {
  // Resolve base layout engine from 100+ templates catalog
  const foundTemplate = all100Templates.find(t => t.id === design.template);
  const layout = isAtsStrictTemplateId(design.template)
    ? 'ats-strict'
    : (foundTemplate ? foundTemplate.baseLayout : (design.template || 'zurich'));

  const renderTemplate = () => {
    switch (layout) {
      case 'ats-strict':
        return <AtsStrictTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'berlin':
        return <BerlinTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'tokyo':
        return <TokyoTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'newyork':
        return <NewYorkTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'stockholm':
        return <StockholmTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'paris':
        return <ParisTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'sanfrancisco':
        return <SanFranciscoTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'london':
        return <LondonTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'singapore':
        return <SingaporeTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'milan':
        return <MilanTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'cambridge':
        return <CambridgeTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'toronto':
        return <TorontoTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
      case 'zurich':
      default:
        return <ZurichTemplate data={data} design={design} minCanvasHeight={minCanvasHeight} />;
    }
  };

  return (
    <div
      className="w-full flex-1 flex flex-col min-h-full"
      style={{ minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%' }}
    >
      {renderTemplate()}
    </div>
  );
}
