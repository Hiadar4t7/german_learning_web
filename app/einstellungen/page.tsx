"use client";

import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, Download, Upload, Trash2, CheckCircle2, AlertCircle, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { settings, exportAllData, importAllData, clearAllData } from "@/lib/storage";
import type { UserSettings } from "@/lib/storage";

export default function EinstellungenPage() {
  const [currentSettings, setCurrentSettings] = useState<UserSettings>({
    apiKey: "",
    showEnglishHints: false,
    darkMode: false,
  });
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [importError, setImportError] = useState("");
  const [importSuccess, setImportSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCurrentSettings(settings.get());
  }, []);

  const save = () => {
    settings.save(currentSettings);
    // Apply dark mode
    if (currentSettings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deutschb2-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = ev.target?.result as string;
        importAllData(json);
        setImportSuccess(true);
        setImportError("");
        setTimeout(() => setImportSuccess(false), 3000);
      } catch {
        setImportError("Fehler beim Importieren. Bitte stelle sicher, dass es eine gültige JSON-Datei ist.");
      }
    };
    reader.readAsText(file);
  };

  const handleDelete = () => {
    clearAllData();
    setShowDeleteDialog(false);
    setCurrentSettings({ apiKey: "", showEnglishHints: false, darkMode: false });
    window.location.reload();
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Einstellungen</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          API-Schlüssel, Präferenzen und Datenverwaltung
        </p>
      </div>

      {/* API Key */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Key className="h-5 w-5 text-gray-500" />
            <div>
              <CardTitle className="text-base">Anthropic API-Schlüssel</CardTitle>
              <CardDescription>
                Wird für KI-Textgenerierung und Feedback benötigt. Dein Schlüssel wird nur lokal gespeichert.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={currentSettings.apiKey}
              onChange={(e) => setCurrentSettings({ ...currentSettings, apiKey: e.target.value })}
              placeholder="sk-ant-api03-..."
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100 font-mono"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Du kannst deinen API-Schlüssel auf{" "}
            <span className="text-blue-600 dark:text-blue-400">console.anthropic.com</span>{" "}
            erstellen. Der Schlüssel wird nur in deinem Browser gespeichert, niemals auf einem Server.
          </p>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Präferenzen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Englische Hinweise anzeigen</p>
              <p className="text-xs text-gray-500 mt-0.5">Englische Übersetzungen bei Vokabeln anzeigen</p>
            </div>
            <button
              onClick={() => setCurrentSettings({ ...currentSettings, showEnglishHints: !currentSettings.showEnglishHints })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                currentSettings.showEnglishHints ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  currentSettings.showEnglishHints ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Dunkler Modus</p>
              <p className="text-xs text-gray-500 mt-0.5">Dunkles Farbschema verwenden</p>
            </div>
            <button
              onClick={() => setCurrentSettings({ ...currentSettings, darkMode: !currentSettings.darkMode })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                currentSettings.darkMode ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  currentSettings.darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Save button */}
      <Button onClick={save} className="w-full" size="lg">
        {saved ? (
          <><CheckCircle2 className="h-4 w-4 mr-2" />Gespeichert!</>
        ) : (
          "Einstellungen speichern"
        )}
      </Button>

      {/* Data management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Datenverwaltung</CardTitle>
          <CardDescription>Daten exportieren, importieren oder löschen</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" onClick={handleExport} className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Daten exportieren (JSON)
          </Button>

          <div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-4 w-4 mr-2" />
              Daten importieren
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
            {importError && (
              <div className="flex items-center gap-2 mt-2 p-2 rounded bg-red-50 dark:bg-red-950">
                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                <p className="text-xs text-red-600 dark:text-red-400">{importError}</p>
              </div>
            )}
            {importSuccess && (
              <div className="flex items-center gap-2 mt-2 p-2 rounded bg-green-50 dark:bg-green-950">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <p className="text-xs text-green-600 dark:text-green-400">Daten erfolgreich importiert!</p>
              </div>
            )}
          </div>

          <Button
            variant="destructive"
            className="w-full"
            onClick={() => setShowDeleteDialog(true)}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Alle Daten löschen
          </Button>
        </CardContent>
      </Card>

      {/* App info */}
      <Card className="bg-gray-50 dark:bg-gray-800/50">
        <CardContent className="pt-4 pb-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            DeutschB2 Lernplattform · B2-Niveau für Studienkolleg & DTZ<br />
            Alle Daten werden lokal im Browser gespeichert (localStorage).<br />
            Kein Server, kein Login, keine Datenerfassung.
          </p>
        </CardContent>
      </Card>

      {/* Delete confirmation dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alle Daten löschen?</DialogTitle>
            <DialogDescription>
              Diese Aktion kann nicht rückgängig gemacht werden. Alle gespeicherten Daten werden gelöscht:
              Stellungnahmen, Vokabelkarten, Lernfortschritt und Einstellungen.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} className="flex-1">
              Abbrechen
            </Button>
            <Button variant="destructive" onClick={handleDelete} className="flex-1">
              <Trash2 className="h-4 w-4 mr-2" />
              Ja, alles löschen
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
