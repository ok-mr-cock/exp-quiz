NASAZENÍ NA RENDER.COM
1. Nahrajte obsah této složky na GitHub (repozitář slouží jen jako úložiště).
2. render.com -> New -> Web Service -> vyberte repozitář (Build: npm install, Start: npm start).
3. V Environment nastavte TEACHER_PASSWORD (heslo učitele).
POUŽITÍ
- Žáci: adresa aplikace (např. https://xxx.onrender.com), zadají jméno.
- Učitel: adresa/ucitel + heslo. Nastaví limit, spustí hru, ukončuje/přeskakuje otázky.
- Hra běží v paměti serveru (jedna třída najednou). Po restartu serveru se vše vymaže.
- Zdarma verze Renderu po čase nečinnosti usíná, první načtení pak trvá asi minutu.
