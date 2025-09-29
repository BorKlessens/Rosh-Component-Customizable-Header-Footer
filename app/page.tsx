'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import DraggableHeader from '@/components/DraggableHeader';
import Footer from '@/components/Footer';
import DraggableFooter from '@/components/DraggableFooter';
import { 
  defaultHeaderConfig, 
  alternativeConfigs
} from '@/config/headerConfig';
import { 
  defaultFooterConfig, 
  alternativeFooterConfigs
} from '@/config/footerConfig';
import { HeaderConfig, FooterConfig } from '@/types/header';

export default function Home() {
  const [activeComponent, setActiveComponent] = useState<'header' | 'footer'>('header');
  const [currentHeaderConfig, setCurrentHeaderConfig] = useState<HeaderConfig>(defaultHeaderConfig);
  const [currentFooterConfig, setCurrentFooterConfig] = useState<FooterConfig>(defaultFooterConfig);
  const [showDemo, setShowDemo] = useState(false);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [headerSizes, setHeaderSizes] = useState({
    logo: { width: 120, height: 40 },
    leftNav: { scale: 1 },
    rightNav: { scale: 1 }
  });
  const [footerSizes, setFooterSizes] = useState({
    logo: { width: 120, height: 40 },
    sections: { scale: 1 },
    social: { scale: 1 }
  });

  const headerConfigOptions = [
    { name: 'Default (LEGION Style)', config: defaultHeaderConfig },
    { name: 'Centered Logo', config: alternativeConfigs.centered },
    { name: 'Minimal Spacing', config: alternativeConfigs.minimal },
    { name: 'Spacious Layout', config: alternativeConfigs.spacious },
    { name: 'Custom (Drag & Drop)', config: defaultHeaderConfig, isCustom: true }
  ];

  const footerConfigOptions = [
    { name: 'Default Footer', config: defaultFooterConfig },
    { name: 'Centered Layout', config: alternativeFooterConfigs.centered },
    { name: 'Minimal Footer', config: alternativeFooterConfigs.minimal },
    { name: 'Spacious Footer', config: alternativeFooterConfigs.spacious },
    { name: 'Custom (Drag & Drop)', config: defaultFooterConfig, isCustom: true }
  ];

  const currentConfigOptions = activeComponent === 'header' ? headerConfigOptions : footerConfigOptions;
  const currentConfig = activeComponent === 'header' ? currentHeaderConfig : currentFooterConfig;
  const currentSizes = activeComponent === 'header' ? headerSizes : footerSizes;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">

        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Customizable {activeComponent === 'header' ? 'Header' : 'Footer'} Component
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Een volledig customizable {activeComponent === 'header' ? 'header' : 'footer'} component voor je eigen website. 
              Pas de layout, kleuren, logo en {activeComponent === 'header' ? 'navigatie' : 'secties'} eenvoudig aan.
            </p>
            
            <button
              onClick={() => setShowDemo(!showDemo)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showDemo ? 'Verberg Demo' : 'Toon Live Demo'}
            </button>
          </div>

          {/* Component Switcher */}
          <div className="mb-8">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Kies Component om te Bewerken
              </h2>
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={() => setActiveComponent('header')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    activeComponent === 'header'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  📋 Header
                </button>
                <button
                  onClick={() => setActiveComponent('footer')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    activeComponent === 'footer'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  🦶 Footer
                </button>
              </div>
            </div>
          </div>

         

          {showDemo && (
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Live {activeComponent === 'header' ? 'Header' : 'Footer'} Demo
                {isCustomMode && <span className="text-blue-600 ml-2">(Drag & Drop Mode)</span>}
              </h2>
              
              {/* Size indicators - only show in custom mode */}
              {isCustomMode && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="text-sm font-semibold text-blue-800 mb-2">Component Afmetingen:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-blue-700">
                    <div className="bg-white px-2 py-1 rounded border">
                      <strong>Logo:</strong> {currentSizes.logo.width}×{currentSizes.logo.height}
                    </div>
                    {activeComponent === 'header' ? (
                      <>
                        <div className="bg-white px-2 py-1 rounded border">
                          <strong>Links:</strong> {Math.round((currentSizes as { leftNav: { scale: number } }).leftNav.scale * 100)}%
                        </div>
                        {(currentConfig as HeaderConfig).rightNavigation && (
                          <div className="bg-white px-2 py-1 rounded border">
                            <strong>Rechts:</strong> {Math.round((currentSizes as { rightNav: { scale: number } }).rightNav.scale * 100)}%
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="bg-white px-2 py-1 rounded border">
                          <strong>Secties:</strong> {Math.round((currentSizes as { sections: { scale: number } }).sections.scale * 100)}%
                        </div>
                        <div className="bg-white px-2 py-1 rounded border">
                          <strong>Social:</strong> {Math.round((currentSizes as { social: { scale: number } }).social.scale * 100)}%
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                {activeComponent === 'header' ? (
                  isCustomMode ? (
                    <DraggableHeader 
                      config={currentHeaderConfig} 
                      onSizeChange={setHeaderSizes}
                    />
                  ) : (
                    <Header config={currentHeaderConfig} />
                  )
                ) : (
                  isCustomMode ? (
                    <DraggableFooter 
                      config={currentFooterConfig} 
                      onSizeChange={setFooterSizes}
                    />
                  ) : (
                    <Footer config={currentFooterConfig} />
                  )
                )}
              </div>
            </div>
          )}


          <div className="grid md:grid-cols-2 gap-8">
            {/* Configuration Options */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Voorgeconfigureerde {activeComponent === 'header' ? 'Header' : 'Footer'} Stijlen
              </h2>
              <div className="space-y-3">
                {currentConfigOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (activeComponent === 'header') {
                        setCurrentHeaderConfig(option.config as HeaderConfig);
                      } else {
                        setCurrentFooterConfig(option.config as FooterConfig);
                      }
                      setIsCustomMode(option.isCustom || false);
                    }}
                    className={`w-full text-left p-3 border rounded-lg transition-colors ${
                      option.isCustom 
                        ? 'border-blue-300 bg-blue-50 hover:bg-blue-100' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">
                      {option.name}
                      {option.isCustom && <span className="text-blue-600 ml-2">🎯</span>}
                    </div>
                    <div className="text-sm text-gray-500">
                      {option.isCustom 
                        ? 'Sleep componenten om layout aan te passen' 
                        : `${option.config.backgroundColor} • ${option.config.layout.logoPosition} logo`
                      }
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Customization Guide */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Hoe te Customizen</h2>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-gray-900">🎯 1. Drag & Drop Editor</h3>
                  <p className="text-gray-600">
                    Selecteer &quot;Custom (Drag &amp; Drop)&quot; om componenten visueel te verplaatsen 
                    en verschillende layouts te testen in de live demo.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">2. Component Switcher</h3>
                  <p className="text-gray-600">
                    Gebruik de switcher bovenaan om tussen Header en Footer editing 
                    te schakelen. Elke component heeft zijn eigen configuratie.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">3. Voorgeconfigureerde Stijlen</h3>
                  <p className="text-gray-600">
                    Kies uit verschillende vooraf ingestelde layouts zoals 
                    gecentreerd logo, minimale spacing of ruime layout.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">4. Logo wijzigen</h3>
                  <p className="text-gray-600">
                    Vervang <code className="bg-gray-100 px-1 rounded">logoheader.png</code> 
                    in de public folder met jullie eigen logo.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">5. {activeComponent === 'header' ? 'Navigatie' : 'Secties'} aanpassen</h3>
                  <p className="text-gray-600">
                    Bewerk <code className="bg-gray-100 px-1 rounded">config/{activeComponent}Config.ts</code> 
                    om {activeComponent === 'header' ? 'navigatie items' : 'footer secties'} toe te voegen of te wijzigen.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">6. Configuratie aanpassen</h3>
                  <p className="text-gray-600">
                    Pas logo positie, {activeComponent === 'header' ? 'navigatie' : 'secties'} positie, spacing en padding aan 
                    volgens jullie design voorkeuren in de configuratie.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
