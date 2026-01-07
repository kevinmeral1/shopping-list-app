Shopping List – Full Stack Applikation

Eine einfache Full-Stack-Einkaufslisten-Anwendung, umgesetzt mit React, TypeScript, Express und MongoDB.

---

Tech Stack

Frontend
- React
- TypeScript
- Vite
- Client-seitiger Zustand mit React Hooks

Backend
- Node.js
- Express
- TypeScript
- MongoDB mit Mongoose

---

Funktionen

- Produkte zur Einkaufsliste hinzufügen
- Produkte als „gekauft“ markieren
- Produkte löschen
- Persistente Datenspeicherung mit MongoDB
- Automatische Sortierung der Einträge:
  - Offene Produkte werden oben angezeigt
  - Gekaufte Produkte erscheinen unten
- Einfache und responsive Benutzeroberfläche
- Dezente Animationen für eine bessere Benutzererfahrung

---

Datenmodell

```ts
interface ShoppingItem {
  _id: ObjectId;
  name: string;
  bought: boolean;
  createdAt: Date;
}
