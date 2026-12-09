# Terra Kisucensis – web

Statický web Združenia Terra Kisucensis. Nasadzuje sa automaticky na Vercel po každej zmene v tomto repozitári.

## Úprava obsahu (pre správcu)

1. Otvorte **https://app.pagescms.org** a prihláste sa svojím GitHub účtom.
2. Vyberte repozitár **terrakisucensis-web**.
3. V ľavom menu zvoľte, čo chcete upraviť: Texty stránky, Zborníky, Činnosť, Konferencie, Míľniky, Publikácie, Linky alebo Kontakt.
4. Upravte údaje a kliknite na **Save**. Web sa aktualizuje približne do minúty.

### Pridanie nového zborníka
- **Zborníky → Add an entry**, vyplňte ročník, rok a obsah.
- V poli **PDF na stiahnutie** nahrajte súbor (uloží sa do priečinka `zbornik`).
- Do poľa **Veľkosť súboru** napíšte napr. `2,1 MB`.

### Čo kde je
| Súbor | Obsah |
|---|---|
| `data/texty.json` | texty úvodu, O nás, zborníka a kontaktu |
| `data/zborniky.json` | ročníky zborníka, obsah, PDF |
| `data/cinnost.json` | karty v sekcii Činnosť |
| `data/konferencie.json` | zoznam konferencií a seminárov |
| `data/milniky.json` | míľniky v sekcii O nás |
| `data/publikacie.json` | ďalšie publikácie |
| `data/linky.json` | zaujímavé linky |
| `data/kontakt.json` | adresa, telefón, e-mail, IČO, IBAN |
| `zbornik/` | PDF zborníkov |
| `img/` | erb a obrázky dizajnu |

Každá zmena sa ukladá do histórie repozitára a dá sa kedykoľvek vrátiť.

Web: https://terrakisucensis.eu (záloha: https://terrakisucensis.vercel.app)
