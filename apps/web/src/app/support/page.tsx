import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Download,
  HelpCircle,
  MessageCircle,
  Globe,
  Github,
} from "lucide-react";

/**
 * Support page for MailAider AI Outlook add-in
 * Provides documentation, downloads, and contact information
 */
export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            MailAider AI Support
          </h1>
          <p className="text-lg text-gray-600">
            Intelligenter E-Mail-Assistent - Hilfe und Dokumentation
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white shadow-sm">
            <CardHeader className="text-center">
              <Download className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Add-in Herunterladen</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Laden Sie das MailAider AI Outlook Add-in herunter
              </p>
              <Button className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Manifest herunterladen
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="text-center">
              <HelpCircle className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Dokumentation</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Ausführliche Anleitungen und FAQs
              </p>
              <Button variant="outline" className="w-full">
                <Globe className="h-4 w-4 mr-2" />
                Dokumentation öffnen
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="text-center">
              <MessageCircle className="h-8 w-8 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Kontakt</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-gray-600 mb-4">Support und Feedback</p>
              <Button variant="outline" className="w-full">
                <Mail className="h-4 w-4 mr-2" />
                Kontakt aufnehmen
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Installation Guide */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mail className="h-5 w-5 mr-2 text-blue-600" />
              Installation Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">
                Outlook Add-in installieren:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Öffnen Sie Outlook Web oder Desktop</li>
                <li>
                  Gehen Sie zu &quot;Get Add-ins&quot; → &quot;My Add-ins&quot;
                </li>
                <li>Klicken Sie auf &quot;Add from File&quot;</li>
                <li>Laden Sie die manifest.xml Datei hoch</li>
                <li>Das Add-in wird automatisch installiert</li>
              </ol>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">
                Manifest URL:
              </h3>
              <code className="text-sm text-blue-800 bg-blue-100 px-2 py-1 rounded">
                https://mailaider-ai.vercel.app/manifest.xml
              </code>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">E-Mail Analyse</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Automatische E-Mail-Zusammenfassung</li>
                  <li>• Intelligente Kategorisierung</li>
                  <li>• Sentiment-Analyse</li>
                  <li>• Wichtige Punkte extrahieren</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">
                  E-Mail Verfassung
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• KI-gestützte Betreff-Generierung</li>
                  <li>• Inhalt-Optimierung</li>
                  <li>• Grammatik-Prüfung</li>
                  <li>• Ton-Anpassung</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Troubleshooting */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Häufige Probleme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-l-4 border-yellow-400 pl-4">
              <h4 className="font-semibold text-gray-900">Add-in lädt nicht</h4>
              <p className="text-sm text-gray-600 mt-1">
                Stellen Sie sicher, dass Sie HTTPS verwenden und die
                manifest.xml korrekt ist.
              </p>
            </div>
            <div className="border-l-4 border-red-400 pl-4">
              <h4 className="font-semibold text-gray-900">
                Icons werden nicht angezeigt
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                Überprüfen Sie die Icon-URLs im Manifest und stellen Sie sicher,
                dass die Dateien verfügbar sind.
              </p>
            </div>
            <div className="border-l-4 border-blue-400 pl-4">
              <h4 className="font-semibold text-gray-900">Office.js Fehler</h4>
              <p className="text-sm text-gray-600 mt-1">
                Stellen Sie sicher, dass Office.js korrekt geladen wird und die
                Content Security Policy korrekt ist.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Links */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Nützliche Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <a
                  href="https://docs.microsoft.com/office/dev/add-ins/outlook/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Office Add-in Dokumentation
                </a>
                <a
                  href="https://vercel.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Vercel Dokumentation
                </a>
              </div>
              <div className="space-y-2">
                <a
                  href="https://github.com/your-repo/mailaider-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Github className="h-4 w-4 mr-2" />
                  GitHub Repository
                </a>
                <a
                  href="mailto:support@mailaider-ai.com"
                  className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Support E-Mail
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500">
          <p>MailAider AI - Intelligenter E-Mail-Assistent</p>
          <p>Version 1.0.0 | Powered by Next.js & Vercel</p>
        </div>
      </div>
    </div>
  );
}
