# Customizable Header Component

Een volledig customizable header component voor Next.js websites, gebaseerd op het LEGION design.

## Features

- 🎨 **Volledig customizable**: Pas alle aspecten van de header aan via configuratie
- 🖼️ **Flexibele logo positioning**: Logo links, rechts of gecentreerd
- 🧭 **Dynamische navigatie**: Ondersteunt links, buttons en dropdown menu's
- 📱 **Responsive design**: Werkt perfect op alle schermformaten
- 🎯 **TypeScript ondersteuning**: Volledig getypeerd voor betere developer experience
- ⚡ **Performance geoptimaliseerd**: Gebruikt Next.js Image component voor optimale loading

## Snelle Start

### 1. Logo toevoegen
Vervang `public/logoheader.png` met jullie eigen logo. De component ondersteunt alle standaard afbeeldingsformaten.

### 2. Configuratie aanpassen
Bewerk `config/headerConfig.ts` om de header aan te passen:

```typescript
export const defaultHeaderConfig: HeaderConfig = {
  backgroundColor: 'slate-900', // Achtergrondkleur
  textColor: 'white',          // Tekstkleur
  logo: {
    src: '/logoheader.png',    // Logo pad
    alt: 'Jullie Logo',        // Alt tekst
    width: 120,               // Logo breedte
    height: 40,               // Logo hoogte
    href: '/'                 // Logo link (optioneel)
  },
  navigation: [
    {
      label: 'Home',
      href: '/',
      type: 'link'
    },
    {
      label: 'Services',
      type: 'dropdown',
      children: [
        { label: 'Web Development', href: '/services/web' },
        { label: 'Design', href: '/services/design' }
      ]
    }
  ],
  layout: {
    logoPosition: 'left',        // 'left' | 'center' | 'right'
    navigationPosition: 'right', // 'left' | 'center' | 'right'
    spacing: 'normal'            // 'tight' | 'normal' | 'loose'
  },
  padding: {
    horizontal: 'px-6 lg:px-8',
    vertical: 'py-4'
  }
};
```

### 3. Header gebruiken in layout
De header is al geïntegreerd in `app/layout.tsx`:

```typescript
import Header from "@/components/Header";
import { defaultHeaderConfig } from "@/config/headerConfig";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Header config={defaultHeaderConfig} />
        {children}
      </body>
    </html>
  );
}
```

## Configuratie Opties

### Logo Configuratie
```typescript
logo: {
  src: string;        // Pad naar logo afbeelding
  alt: string;        // Alt tekst voor toegankelijkheid
  width?: number;     // Logo breedte (standaard: 120)
  height?: number;    // Logo hoogte (standaard: 40)
  href?: string;      // Link wanneer logo wordt aangeklikt
}
```

### Navigatie Items
```typescript
navigation: NavigationItem[];

interface NavigationItem {
  label: string;                    // Tekst die wordt getoond
  href?: string;                    // Link URL
  onClick?: () => void;             // Click handler functie
  type?: 'link' | 'dropdown' | 'button';
  children?: NavigationItem[];      // Voor dropdown menu's
}
```

### Layout Opties
```typescript
layout: {
  logoPosition: 'left' | 'center' | 'right';
  navigationPosition: 'left' | 'center' | 'right';
  spacing: 'tight' | 'normal' | 'loose';
}
```

### Styling Opties
```typescript
backgroundColor: string;  // Tailwind kleur class (bijv. 'slate-900', 'blue-600')
textColor: string;       // Tailwind kleur class (bijv. 'white', 'gray-900')
borderRadius?: string;   // Tailwind radius class (bijv. 'rounded-lg')
shadow?: boolean;        // Schaduw toevoegen
```

## Voorgeconfigureerde Stijlen

De component komt met verschillende voorgeconfigureerde stijlen:

- **Default**: LEGION stijl met donkerblauwe achtergrond
- **Centered**: Logo gecentreerd met navigatie aan beide kanten
- **Light**: Lichte achtergrond met donkere tekst
- **Minimal**: Minimale spacing en padding
- **Spacious**: Ruime spacing en padding

## Custom Styling

Voor geavanceerde styling, pas de Tailwind classes aan in de configuratie of voeg custom CSS toe aan `globals.css`.

## Browser Ondersteuning

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Gebruikt Next.js Image component voor geoptimaliseerde logo loading
- CSS-in-JS styling voor minimale bundle size
- Responsive images met automatische format selection

## Toegankelijkheid

- Volledig keyboard navigeerbaar
- Screen reader vriendelijk
- Proper ARIA labels
- Focus management voor dropdown menu's

## Troubleshooting

### Logo wordt niet getoond
- Controleer of het logo bestand bestaat in de `public` folder
- Controleer de `src` waarde in de configuratie
- Zorg ervoor dat de bestandsnaam correct is (hoofdlettergevoelig)

### Styling werkt niet
- Controleer of Tailwind CSS correct is geïnstalleerd
- Zorg ervoor dat de kleur classes bestaan in jullie Tailwind configuratie
- Controleer of er geen CSS conflicts zijn

### Dropdown menu's werken niet
- Zorg ervoor dat `type: 'dropdown'` is ingesteld
- Controleer of `children` array is gevuld met navigatie items
- Test op verschillende schermformaten

## Support

Voor vragen of problemen, check de configuratie eerst en zorg ervoor dat alle dependencies correct zijn geïnstalleerd.
