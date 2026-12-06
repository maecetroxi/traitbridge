# TraitBridge lokal starten

## Starten und beenden

1. Öffne den Projektordner im Branch `feature/traitbridge-v2`. Falls die Abhängigkeiten fehlen, führe mit Node.js 22 einmal `npm ci` aus.
2. Öffne `Start-TraitBridge.cmd` per Doppelklick. Im Terminal geht es auch mit `npm run local`.
3. Sobald Next.js bereit ist, öffne [http://localhost:3000](http://localhost:3000). Verwende für die Anmeldung durchgängig diese Adresse, auch wenn der Server im Terminal `127.0.0.1` anzeigt.
4. Zum Beenden drücke im Startfenster **Strg+C** und bestätige unter Windows gegebenenfalls mit **J**.

Der Startbefehl bindet ausschliesslich an die Loopback-Adresse `127.0.0.1`. Er verbindet die App mit dem gehosteten Supabase-Projekt aus `.env.local` und erzwingt den Weg über die Edge Function. Die Datei enthält die Projekt-URL, den Publishable Key und den öffentlichen Turnstile-Sitekey. `.env.example` dokumentiert die Variablen. Zugangsdaten für SMTP, Google und die Supabase-Service-Rolle gehören in die jeweiligen Dienste.

## Mit zwei Konten testen

1. Melde dich mit Konto A im ersten Browserprofil an. Verwende für Konto B ein zweites Browserprofil oder ein privates Fenster. Beide Konten brauchen Beta-Freigabe und ein abgeschlossenes Onboarding.
2. Wähle in beiden Profilen dieselbe Vermittlungssprache und lasse die Vermittlung eingeschaltet. Ähnliche Persönlichkeitsantworten und ein gemeinsames Thema erleichtern den Test.
3. Stelle mit A unter **Start → Frage stellen** eine fiktive Frage, etwa „Wie plant ihr Pausen an einem vollen Arbeitstag?“. Öffne dann mit B **Jemandem helfen**. Vermittlung hängt vom Profil und Thema ab. Betätige bei Bedarf **Erneut nachsehen**. Sende eine fiktive Antwort und prüfe mit A **Nachrichten**, den Zähler und **Danke sagen**.
4. Teile mit A unter **Entdecken → Erfahrung teilen** einen fiktiven Beitrag. Mit B kannst du ihn merken und unter **Ich → Gemerkte Beiträge** öffnen. Aktiviere mit A in **Ich** die Persönlichkeitsfreigabe und prüfe mit B die kombinierbaren Filter nach Thema, Beitragsart und Persönlichkeit.
5. Melde mit B den Testbeitrag. Ein Moderationskonto sieht unter **Ich → Moderation** den offenen Fall und kann ihn abschliessen, ausblenden oder bei Bedarf wieder freigeben. [Moderationsanleitung](MODERATION.md)

E-Mail-Bestätigung, Reset und Magic Link öffnen sich im selben Browserprofil und auf derselben Adresse, von der du sie angefordert hast. Wenn ein Konto bereits per E-Mail bestätigt ist und noch kein Passwort hat, kann es eines über **Passwort vergessen?** setzen.

### Weitere Beta-Konten freischalten

Lass die Person zuerst ein eigenes Konto anlegen und die E-Mail bestätigen. Kopiere im Supabase-Dashboard unter **Authentication → Users** die User-ID des bestätigten Kontos. Wähle im **Table Editor** das Schema `tb_private` und die Tabelle `beta_members`. Trage bei einem neuen Eintrag die ID als `user_id` ein, setze `enabled = true` und belasse `moderator = false`. Prüfe bei bestehenden Einträgen zuerst, ob eine Moderationssperre vorliegt. Die Person erledigt das Onboarding selbst.

## Auf dem Smartphone

**Android per USB:** Chrome auf dem PC bietet unter `chrome://inspect/#devices` Port-Weiterleitung. Verbinde dein Android-Gerät per USB, bestätige das USB-Debugging am Gerät und leite Geräteport **3000** auf **127.0.0.1:3000** am PC weiter. Öffne in Chrome am Smartphone [http://localhost:3000](http://localhost:3000). Die Anmeldung verwendet damit dieselbe Callback-Adresse wie auf dem PC. Öffne die Bestätigungsmail in demselben Browser auf dem Smartphone. [Chrome DevTools](https://developer.chrome.com/docs/devtools/remote-debugging/local-server)

**Über das private WLAN:** Für den Login braucht das Smartphone einen bereits lokal auflösbaren Namen für den PC, ein zu diesem Namen passendes und am Gerät vertrauenswürdiges HTTPS-Zertifikat sowie genau diese HTTPS-Adresse in Supabase Auth und den Hostnamen im Turnstile-Widget. Dafür kann Next.js mit `--hostname <private-IP> --experimental-https --experimental-https-key <key.pem> --experimental-https-cert <cert.pem>` gestartet werden. Beschränke die Erreichbarkeit auf das private WLAN. Dieser Modus ist auf einem echten Smartphone noch zu prüfen. [Next.js HTTPS](https://nextjs.org/docs/pages/api-reference/cli/next#using-https-during-development) · [Turnstile-Hostnamen](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/)

## Betriebsstand und automatisierte Tests

Die Gastseiten und das V2-Frontend starten lokal. Der aktuelle Turnstile-Sitekey blockiert die E-Mail-Anmeldung auf `localhost`. Für V2-Onboarding, Entdecken und Moderation fehlen ausserdem die gehosteten Migrationen und die aktualisierte Edge Function. [Release-Status](../RELEASE_STATUS.md)

Die automatisierten Tests verwenden weiterhin die separate flüchtige Testdatenbank und simulierte Anmeldungen. Führe sie mit `npm test` aus. Die Browser-Testumgebung und ihre Konfiguration sind im [Prüfprotokoll](V2_VALIDATION.md) und den [Auth-Testanweisungen](AUTH_ONBOARDING.md#lokale-prüfung) beschrieben.
