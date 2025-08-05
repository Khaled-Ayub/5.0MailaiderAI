import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  PenTool,
  Languages,
  Zap,
  ChevronDown,
  Wifi,
  Moon,
  RotateCcw,
} from "lucide-react";

/**
 * Main page component that replicates the MailAider AI mobile interface
 * Based on the design shown in the image with cards, navigation, and AI processing state
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Main container with max width for mobile-like experience */}
      <div className="mx-auto max-w-md space-y-4">
        {/* Top Card - Application Header */}
        <Card className="bg-white shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* Logo - M/envelope icon in green and blue */}
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-blue-600">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <div>
                  <CardTitle className="text-blue-600 text-lg">
                    MailAider AI
                  </CardTitle>
                  <p className="text-sm text-gray-500">
                    Intelligenter E-Mail-Assistent
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {/* WiFi signal icon */}
                <div className="text-green-500">
                  <Wifi size={16} />
                </div>
                {/* Dark mode toggle */}
                <div className="text-gray-700">
                  <Moon size={16} />
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Second Card - Email Preview */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-bold text-gray-900 text-base">
                  Projektbesprechung für nächste Woche
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  maria.mueller@example.com
                </p>
              </div>
              <Button
                variant="ghost"
                className="w-full justify-between text-sm text-gray-600 hover:bg-gray-50"
              >
                <span>Zusammenfassung anzeigen</span>
                <ChevronDown size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Card - AI Analysis Status */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-8">
            <div className="flex flex-col items-center justify-center space-y-6 text-center">
              {/* AI Processing Animation */}
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600 animate-gradient flex items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="h-8 w-8 rounded-full bg-white/40 animate-pulse-purple"></div>
                  </div>
                </div>
              </div>

              {/* Status Text */}
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-purple-600">
                  KI analysiert Ihre Anfrage...
                </h2>
                <p className="text-sm text-gray-500">Analysiere Ihre Anfrage</p>
              </div>

              {/* Loading Dots */}
              <div className="flex space-x-1">
                <div className="h-2 w-2 rounded-full bg-purple-500 animate-pulse-purple"></div>
                <div
                  className="h-2 w-2 rounded-full bg-purple-500 animate-pulse-purple"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="h-2 w-2 rounded-full bg-purple-500 animate-pulse-purple"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>

              {/* Refresh Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-blue-400 hover:text-blue-600"
              >
                <RotateCcw size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Navigation Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex justify-around items-center max-w-md mx-auto">
            {/* Chat Button */}
            <Button variant="ghost" size="icon" className="text-gray-400">
              <MessageCircle size={20} />
            </Button>

            {/* Compose Button - Active */}
            <Button
              size="icon"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              <PenTool size={20} />
            </Button>

            {/* Language Button */}
            <Button variant="ghost" size="icon" className="text-gray-400">
              <Languages size={20} />
            </Button>

            {/* Quick Actions Button */}
            <Button variant="ghost" size="icon" className="text-gray-400">
              <Zap size={20} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
