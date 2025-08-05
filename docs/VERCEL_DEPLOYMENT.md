# Vercel Deployment Guide für MailAider AI

Diese Anleitung führt Sie durch den Prozess, das MailAider AI Projekt auf Vercel zu deployen.

## 🚀 Schnellstart

### Voraussetzungen

- **Vercel Account** (kostenlos auf [vercel.com](https://vercel.com))
- **GitHub Account** (für Repository)
- **Node.js** (lokal für Tests)

### Schritt 1: Repository vorbereiten

```bash
# Stellen Sie sicher, dass alle Änderungen committed sind
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Schritt 2: Vercel Deployment

#### Option A: Über Vercel Dashboard (Empfohlen)

1. **Gehen Sie zu [vercel.com](https://vercel.com)**
2. **Klicken Sie auf "New Project"**
3. **Importieren Sie Ihr GitHub Repository**
4. **Konfigurieren Sie das Projekt:**
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/web`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

#### Option B: Über Vercel CLI

```bash
# Installieren Sie Vercel CLI
npm install -g vercel

# Navigieren Sie zum Web-App Verzeichnis
cd apps/web

# Deployen Sie das Projekt
vercel

# Folgen Sie den Anweisungen:
# - Loggen Sie sich in Ihr Vercel Account ein
# - Wählen Sie Ihr Team/Account
# - Bestätigen Sie die Projekt-Einstellungen
```

### Schritt 3: Umgebungsvariablen konfigurieren

Im Vercel Dashboard:

1. **Gehen Sie zu Ihrem Projekt**
2. **Klicken Sie auf "Settings"**
3. **Wählen Sie "Environment Variables"**
4. **Fügen Sie folgende Variablen hinzu:**

```bash
NEXT_PUBLIC_APP_URL=https://mailaider-ai.vercel.app
NEXT_PUBLIC_API_URL=https://mailaider-ai.vercel.app
NODE_ENV=production
```

### Schritt 4: Custom Domain (Optional)

1. **Gehen Sie zu "Settings" → "Domains"**
2. **Fügen Sie Ihre Domain hinzu**
3. **Konfigurieren Sie die DNS-Einträge**

## 🔧 Konfiguration

### Vercel Configuration (vercel.json)

Die `vercel.json` Datei ist bereits konfiguriert mit:

- **Build Settings** für Next.js
- **Routing** für Outlook Add-in URLs
- **Security Headers** für Office Add-ins
- **Environment Variables**

### Manifest Updates

Das `manifest.xml` wurde bereits aktualisiert mit:

- **Vercel URLs** statt localhost
- **HTTPS URLs** für alle Ressourcen
- **Korrekte App Domains**

## 📱 Outlook Add-in Testen

### Nach dem Deployment

1. **Öffnen Sie Outlook Web/Desktop**
2. **Gehen Sie zu "Get Add-ins"**
3. **Wählen Sie "My Add-ins"**
4. **Klicken Sie auf "Add from File"**
5. **Laden Sie die aktualisierte `manifest.xml` hoch**

### Manifest URL

Nach dem Deployment ist Ihr Manifest verfügbar unter:
```
https://mailaider-ai.vercel.app/manifest.xml
```

## 🔍 Troubleshooting

### Build Fehler

```bash
# Lokal testen
cd apps/web
npm run build

# Logs überprüfen
vercel logs
```

### Manifest Validierung

```bash
# Manifest validieren
office-addin-manifest validate manifest.xml -p
```

### Icon Probleme

Falls die Icons nicht laden:

1. **Überprüfen Sie die Icon-URLs im Manifest**
2. **Stellen Sie sicher, dass die SVG-Dateien korrekt sind**
3. **Konvertieren Sie SVGs zu PNGs falls nötig**

### CORS Probleme

Die `vercel.json` enthält bereits CORS-Headers für Office Add-ins:

```json
{
  "headers": [
    {
      "source": "/outlook/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self' 'unsafe-inline' 'unsafe-eval' https://appsforoffice.microsoft.com;"
        }
      ]
    }
  ]
}
```

## 📊 Monitoring

### Vercel Analytics

1. **Gehen Sie zu "Analytics" im Dashboard**
2. **Überwachen Sie Performance**
3. **Prüfen Sie Error Logs**

### Office Add-in Debugging

1. **Öffnen Sie F12 Developer Tools in Outlook**
2. **Gehen Sie zu "Console"**
3. **Überprüfen Sie für Add-in spezifische Fehler**

## 🔄 Continuous Deployment

### Automatische Deployments

Vercel deployt automatisch bei:

- **Git Push** zu main branch
- **Pull Request** Merges
- **Manuelle Deployments** über Dashboard

### Environment Variables

Für verschiedene Umgebungen:

```bash
# Production
NEXT_PUBLIC_APP_URL=https://mailaider-ai.vercel.app

# Preview (für Pull Requests)
NEXT_PUBLIC_APP_URL=https://mailaider-ai-git-feature.vercel.app
```

## 🎯 Best Practices

### Performance

1. **Optimieren Sie Images** (WebP Format)
2. **Verwenden Sie Next.js Image Component**
3. **Implementieren Sie Caching**

### Security

1. **HTTPS ist automatisch aktiviert**
2. **Content Security Policy ist konfiguriert**
3. **X-Frame-Options für Office Add-ins**

### SEO

1. **Meta Tags sind konfiguriert**
2. **Sitemap generieren**
3. **Robots.txt hinzufügen**

## 📞 Support

### Vercel Support

- **Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Community**: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

### Office Add-in Support

- **Documentation**: [docs.microsoft.com/office/dev/add-ins](https://docs.microsoft.com/office/dev/add-ins)
- **Community**: [techcommunity.microsoft.com/t5/office-add-ins/bd-p/Office_Add_Ins](https://techcommunity.microsoft.com/t5/office-add-ins/bd-p/Office_Add_Ins)

## 🔗 Nützliche Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Office Add-in Manifest Schema](https://docs.microsoft.com/en-us/office/dev/add-ins/reference/manifest/)
- [Outlook Add-in Development](https://docs.microsoft.com/en-us/office/dev/add-ins/outlook/)
- [Vercel CLI Documentation](https://vercel.com/docs/cli) 