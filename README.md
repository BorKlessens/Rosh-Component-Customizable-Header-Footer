# Customizable Header & Footer Component

Een volledig customizable header en footer component systeem voor Next.js websites, met drag & drop functionaliteit voor visuele layout aanpassing.

## ✨ Features

- 🎨 **Volledig customizable**: Pas alle aspecten aan via configuratie
- 🖼️ **Flexibele positioning**: Logo en navigatie links, rechts of gecentreerd
- 🧭 **Dynamische navigatie**: Links, buttons en dropdown menu's
- 🎯 **Drag & Drop Editor**: Visueel verplaatsen en schalen van componenten
- 📱 **Responsive design**: Werkt perfect op alle schermformaten
- 🎯 **TypeScript**: Volledig getypeerd

## 🚀 Installatie

Clone het repository, installeer de dependencies met `npm install` en start de development server met `npm run dev`.

## 🏃 Snelle Start

### 1. Logo toevoegen

Vervang `public/logoheader.png` met jullie eigen logo.

### 2. Header configureren

Bewerk het bestand `config/headerConfig.ts` om de header aan te passen. Hier kun je de achtergrondkleur, tekstkleur, logo instellingen, navigatie items en layout opties configureren.

### 3. Footer configureren

Bewerk het bestand `config/footerConfig.ts` om de footer aan te passen. Configureer hier de secties, social media links, copyright informatie en layout opties.

### 4. Componenten gebruiken

Importeer de Header en Footer componenten in `app/layout.tsx` en gebruik ze met de configuratie objecten.

## 🎨 Drag & Drop Editor

Gebruik de `DraggableHeader` en `DraggableFooter` componenten voor visuele customizatie. Deze componenten maken het mogelijk om elementen te slepen en te schalen met de muis.

**Functies:**
- **Sleep**: Klik en sleep componenten naar gewenste positie
- **Scroll**: Scroll over componenten om grootte aan te passen
- **Live preview**: Zie direct de resultaten

## ⚙️ Configuratie Opties

### Header Configuratie

De header configuratie bevat de volgende opties:
- **backgroundColor**: Tailwind kleur class voor de achtergrond (bijv. 'blue-600')
- **textColor**: Tailwind kleur class voor de tekst (bijv. 'white')
- **logo**: Object met src, alt, width, height en optionele href
- **navigation**: Array van navigatie items (links, dropdowns of buttons)
- **rightNavigation**: Optionele array voor navigatie aan de rechterkant
- **layout**: Object met logoPosition, navigationPosition en spacing opties
- **padding**: Object met horizontal en vertical padding classes
- **borderRadius**: Optionele Tailwind border radius class
- **shadow**: Boolean voor schaduw effect

### Footer Configuratie

De footer configuratie bevat:
- **backgroundColor**: Achtergrondkleur
- **textColor**: Tekstkleur
- **logo**: Logo configuratie
- **sections**: Array van footer secties met titel en links
- **socialLinks**: Optionele array van social media links
- **copyright**: Object met copyright tekst en optioneel jaar
- **layout**: Layout opties voor logo en secties positionering
- **padding**: Padding instellingen

### Navigatie Items

Navigatie items kunnen zijn:
- **Eenvoudige link**: Met label, href en type 'link'
- **Dropdown menu**: Met type 'dropdown' en children array
- **Button**: Met type 'button' en onClick handler

### Social Media Icons

Ondersteunde social media icons: twitter, linkedin, github, discord. Gebruik het icon veld in de social link configuratie om het juiste icon te selecteren.

## 📦 Voorgeconfigureerde Stijlen

Het project bevat verschillende voorgeconfigureerde stijlen die je kunt importeren vanuit de config bestanden:

**Header stijlen:**
- `defaultHeaderConfig`: Standaard LEGION stijl
- `alternativeConfigs.centered`: Logo gecentreerd met navigatie aan beide kanten
- `alternativeConfigs.minimal`: Minimale spacing en padding
- `alternativeConfigs.spacious`: Ruime layout met veel spacing

**Footer stijlen:**
- `defaultFooterConfig`: Standaard footer configuratie
- `alternativeFooterConfigs.centered`: Gecentreerde layout
- `alternativeFooterConfigs.minimal`: Minimale footer
- `alternativeFooterConfigs.spacious`: Ruime footer layout

## 🐛 Troubleshooting

**Logo wordt niet getoond:**
- Controleer of bestand bestaat in `public` folder
- Zorg dat het pad begint met `/` (bijv. `/logoheader.png`)
- Controleer bestandsnaam (hoofdlettergevoelig)

**Styling werkt niet:**
- Controleer Tailwind CSS installatie
- Verifieer dat kleur classes bestaan in Tailwind config
- Check voor CSS conflicts

**Dropdown werkt niet:**
- Zorg dat `type: 'dropdown'` is ingesteld
- Controleer of `children` array is gevuld
- Test op verschillende schermformaten

## 📚 Project Structuur

Het project heeft de volgende structuur:
- `app/`: Next.js app directory met layout en pagina's
- `components/`: Header en Footer componenten (zowel statisch als draggable)
- `config/`: Configuratie bestanden voor header en footer
- `types/`: TypeScript type definities

## 🌐 Browser Ondersteuning

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 Licentie

MIT

## 📞 Support

Voor vragen of problemen, check de configuratie eerst en zorg dat alle dependencies correct zijn geïnstalleerd.
