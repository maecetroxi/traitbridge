# TraitBridge – Einrichtungsstand

6. Dezember 2026 · Schritt 6A · Branch `feature/traitbridge-v2`

| Bereich | Geprüfter Stand |
| --- | --- |
| Lokaler Start | Windows-Startdatei und `npm run local`. Die App startet auf `http://localhost:3000`, gebunden an `127.0.0.1`. Start, Anmeldung, Entdecken, Nachrichten, Ich und Moderation laden im Browser. |
| Gehostetes Supabase | Projekt TraitBridge in Frankfurt erreichbar. Edge Function `traitbridge-v2` aktiv auf Version 1. Ihr Status antwortet mit 200, Anfragen ohne Sitzung erhalten 401. |
| Datenbank | Basis-Migration vorhanden. Alle zehn bestehenden V2-Tabellen haben RLS. Browserrollen haben keinen direkten Zugriff auf das private Schema oder den Gateway. Der Service-Gateway ist freigegeben. Ein bestätigtes Beta-/Moderationskonto ist vorhanden. |
| E-Mail und Passwort | E-Mail-Anbieter und Bestätigung sind aktiviert. Das bestehende Moderationskonto ist bestätigt und hat ein Passwort. Zustellung, Reset und Magic Link sind am echten Projekt ausstehend. Die SMTP-Konfiguration und Redirect-Allowlist sind im Dashboard zu prüfen. Die Domain nutzt Hostinger für E-Mail, ein für Supabase nutzbares Absenderpostfach ist noch unbestätigt. |
| Google und Apple | Google ist im gehosteten Projekt derzeit deaktiviert. Apple bleibt deaktiviert. |
| Turnstile | Der vorhandene Sitekey wird geladen, lehnt aber `localhost` mit Fehler `110200` ab. Das blockiert die lokale E-Mail-Anmeldung und den Linkversand über die App. |
| V1 | `https://traitbridge.com` antwortet mit 200. Schreibrechte für V1-Fragen und -Antworten sind weiterhin vorhanden. Frühere Ergebnisse bleiben zugänglich gemäss den bestehenden RLS-Regeln. |

## Offen nach Freigabe

- Vier additive V2-Migrationen in der dokumentierten Reihenfolge anwenden und die neue Edge Function veröffentlichen. Die Migration zur Stilllegung der V1-Schreibrechte bleibt zurückgestellt. [Migrationsplan](docs/SUPABASE_DEPLOYMENT.md#schritt-6a-migrationen)
- Den bestehenden Turnstile-Hostname prüfen, die zwei lokalen Callback-Pfade ergänzen und Google im Testmodus konfigurieren. Danach E-Mail-Zustellung und SMTP-Anbieter mit den vorgesehenen Adressen prüfen.
- Das Eigentümerkonto und ein zweites freigegebenes Konto für den echten Frage-Antwort-Ablauf verwenden. Onboarding, Entdecken, Persönlichkeitsfilter, Merkliste und Moderation gegen das aktualisierte Projekt prüfen.

Die lokale Bedienung und die Voraussetzungen für einen Smartphone-Test stehen in der [Startanleitung](docs/LOCAL_START.md). Die Website-V1 und die bestehenden Dienste wurden in dieser Phase lesend geprüft.
