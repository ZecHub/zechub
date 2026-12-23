# Merkle-Bäume: Wie sich die Blockchain an jede Note erinnert
##### Ursprüngliche Forschung von [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-19-cfbdcf8f78.webp)

### Millionen von Commitments in einem winzigen Fingerabdruck zusammenfassen

> **Reihe:** *Zcash von Grund auf* . **Artikel 4 . Merkle-Bäume**
> **Zielgruppe:** Einsteiger. Wir bauen auf [Artikel 3 (Hashing und Commitments)](../article-3/article-3-hashing-commitments) auf. Wenn du weißt, was ein Fingerabdruck und ein Commitment sind, bist du bereit.
> **Was du mitnimmst:** ein anschauliches, korrektes Bild von Merkle-Bäumen, davon, wie man die Zugehörigkeit beweist, ohne zu verraten, welches Element gemeint ist, und davon, wie daraus genau der Note-Commitment-Baum von Zcash wird.

[Artikel 0](../article-0/article-0-shielded-transaction) beschrieb eine „öffentliche Tafel“, auf der jede jemals erstellte Note verzeichnet ist und die immer weiter wächst. Du kannst inzwischen erraten, was darauf angeheftet ist: **Commitments** (Artikel 3), die versiegelten Umschläge. Eine echte Tafel müsste jedoch *Hunderte Millionen* davon aufnehmen. Wie speichert das Netzwerk sie, überprüft sie und ermöglicht dir zu beweisen, dass dein Umschlag auf der Tafel steht, ohne darauf zu zeigen? Die Antwort ist eine der elegantesten Strukturen der Informatik: der **Merkle-Baum.**

---

## 1. Warum sollte dich das interessieren?

Sobald du eine riesige öffentliche Liste von Commitments hast, treten zwei Probleme auf.

**Problem eins: Integrität im großen Maßstab.** Wenn die Liste 300 Millionen Einträge hat, wie kann jemand bestätigen, dass *nicht ein einziger* heimlich verändert wurde? Bei jedem Blick 300 Millionen Elemente erneut zu überprüfen, ist aussichtslos.

**Problem zwei: private Zugehörigkeit.** Um eine Note auszugeben (Artikel 0), musst du beweisen, dass dein Commitment wirklich auf der Tafel steht. Aber wenn du darauf zeigst („Es ist Eintrag Nummer 4.201.337!“), hast du gerade deine Anonymität aufgehoben. Du musst beweisen können: *„Mein Umschlag befindet sich irgendwo auf dieser Tafel“*, ohne zu verraten, **welcher** es ist.

Ein Merkle-Baum löst beide Probleme auf einmal. Er komprimiert die gesamte Liste zu einem einzigen Fingerabdruck und ermöglicht dir, die Zugehörigkeit mit einem winzigen, positionsverbergenden Beweis nachzuweisen.

---

## 2. Die Intuition: ein Turnier aus Fingerabdrücken

Stell dir einen K.-o.-Turnierbaum vor, bei dem nicht Spieler weiterkommen, sondern **Fingerabdrücke kombiniert werden.**

- Unten erhält jedes Datenelement seinen eigenen Fingerabdruck (seinen Hash aus Artikel 3). Das sind die **Blätter.**
- Fasse sie paarweise zusammen. Die beiden Fingerabdrücke jedes Paars werden *gemeinsam* gehasht und ergeben einen übergeordneten Fingerabdruck.
- Fasse die übergeordneten Fingerabdrücke paarweise zusammen, hashe jedes Paar gemeinsam und so weiter.
- Mach weiter, bis ganz oben ein **einziger Fingerabdruck** steht. Dieser Champion ist die **Merkle-Wurzel.**

![alt text](/content-images/image-20-f5d57e425a.webp)

Die wichtigste Eigenschaft folgt direkt aus dem Lawineneffekt (Artikel 3):

> **Die Wurzel ist ein Fingerabdruck von *allem*, was unter ihr liegt.** Ändere ein beliebiges Blatt, auch nur um ein Bit, und sein Fingerabdruck ändert sich. Dadurch ändert sich sein übergeordneter Fingerabdruck, dann der darüberliegende und so weiter bis ganz nach oben. **Die Wurzel ändert sich.** Ein einziger kleiner Wurzelwert bestätigt also die Integrität der gesamten Liste. Damit ist Problem eins gelöst.

---

## 3. Ein echter Baum, genau berechnet

Bauen wir den obigen Baum mit vier Blättern und tatsächlichen SHA-256-Fingerabdrücken über den Blättern `A, B, C, D` (die Digests sind zur besseren Lesbarkeit gekürzt):

```
hA = 559aead08264...     hB = df7e70e50215...
hC = 6b23c0d5f35d...     hD = 3f39d5c348e5...

hAB = H(hA , hB) = 63956f0ce48e...
hCD = H(hC , hD) = 98a2fbfddbc7...

ROOT = H(hAB , hCD) = 1b3faa3fcc5e...
```

Alles läuft darauf hinaus, „etwas hashen und dann Paare von Hashes hashen“. Nichts Exotischeres als in Artikel 3, nur in einem Baum angeordnet.

---

## 4. Der Kniff: Zugehörigkeit beweisen, ohne die Position zu verraten

Nun zu Problem zwei. Angenommen, du möchtest jemandem beweisen, dass Blatt `C` zum Baum gehört, und diese Person kennt nur die **Wurzel**. Du gibst ihr *nicht* den ganzen Baum. Du gibst ihr nur die Fingerabdrücke, die zum Aufstieg von `C` bis zur Wurzel nötig sind. Sie werden **Authentifizierungspfad** (oder **Merkle-Beweis**) genannt:

> Um zu beweisen, dass `C` zum Baum gehört, gib Folgendes an:
> - sein Geschwisterblatt `hD`, und
> - seinen Onkel `hAB`.

Die überprüfende Person kennt nur die Wurzel und berechnet den Aufstieg erneut:

```
step 1:  H(hC , hD)        = hCD       (combine C with its sibling)
step 2:  H(hAB , hCD)      = ROOT?     (combine with the uncle)
```

Tatsächlich berechnet: Das ergibt `1b3faa3fcc5e...`, was **mit der Wurzel übereinstimmt.** Damit ist bewiesen, dass das Blatt zum Baum gehört.

![alt text](/content-images/image-21-d9e5d6eaf6.webp)

Zwei Dinge machen das so wirkungsvoll:

- **Der Beweis ist winzig.** Für 4 Blätter hast du 2 Hashes angegeben. Bei einem Baum mit `n` Blättern brauchst du nur etwa **log_2(n)** Hashes. Bei einer Milliarde Blättern sind das ungefähr **30 Hashes**, nicht eine Milliarde. Der Beweis wächst kaum, wenn der Baum immer größer wird.
- **Hier liegt der Ursprung der Privatsphäre.** Der Beweis zeigt, dass sich dein Blatt *irgendwo* im Baum befindet. Wenn dieselbe Prüfung *innerhalb eines Zero-Knowledge-Beweises* (Artikel 5) erfolgt, wird sogar der Pfad selbst verborgen. So beweist du „Meine Note befindet sich im Baum“, ohne die Note oder ihre Position preiszugeben. Damit ist Problem zwei vollständig gelöst.

---

## 5. Vom Merkle-Baum zum Note-Commitment-Baum von Zcash

Nun können wir genau beschreiben, was die „öffentliche Tafel“ aus Artikel 0 wirklich ist:

> Der **Note-Commitment-Baum** ist ein Merkle-Baum, dessen **Blätter Note-Commitments sind.** Jedes Mal, wenn irgendwo auf der Welt eine Note erstellt wird, wird ihr Commitment als nächstes Blatt angefügt und die Wurzel aktualisiert.

Ein paar konkrete Details:

- **Er wächst nur.** Blätter werden angefügt, niemals entfernt. Das nennt man einen **inkrementellen Merkle-Baum.** (Das entspricht der „Tafel, von der nichts entfernt wird“ aus Artikel 0.)
- **Die Wurzel heißt *Anchor*.** Wenn du eine Note ausgibst, verweist deine Transaktion auf einen aktuellen Anchor und beweist Zero-Knowledge, dass sich das Commitment deiner Note im Baum mit dieser Wurzel befindet.
- **Feste Tiefe.** Die geschützten Bäume von Zcash haben Tiefe **32**. Das bedeutet, sie können bis zu `2^(32)` (über vier Milliarden) Notes aufnehmen.
- **ZK-freundliches Hashing.** Der Baum wird nicht mit SHA-256 aufgebaut. Sapling hasht den Baum mit **Pedersen-Hashes**, und Orchard verwendet **Sinsemilla** (beides aus Artikel 3), damit der Nachweis der Zugehörigkeit innerhalb einer Schaltung kostengünstig ist.

![alt text](/content-images/image-22-518354b8d5.webp)

### Was der Baum nicht leistet: Double-Spends verhindern

Der Baum beweist, dass eine Note **existiert**. Für sich allein verhindert er nicht, dass du dieselbe Note zweimal ausgibst. Das ist die Aufgabe des **Nullifier-Sets** aus Artikel 0: einer separaten Sammlung von „Ungültigkeitsmarkern“. Wenn du eine Note ausgibst, veröffentlichst du ihren Nullifier, und das Netzwerk weist jeden Nullifier zurück, den es bereits gesehen hat.

Die beiden öffentlichen Strukturen erfüllen also ergänzende Aufgaben. Dass sie getrennt bleiben, löst genau die Verbindung zwischen der Entstehung und dem Ausgeben einer Note:

| Struktur | Beantwortete Frage | Aktualisiert, wenn |
|---|---|---|
| **Note-Commitment-Baum** | „Existiert diese Note?“ | Eine Note **erstellt** wird (Commitment angefügt) |
| **Nullifier-Set** | „Wurde diese Note bereits ausgegeben?“ | Eine Note **ausgegeben** wird (Nullifier veröffentlicht) |

---

## 6. Ein ehrlicher Hinweis

Wie üblich ist einiges vereinfacht. Echte inkrementelle Merkle-Bäume verfolgen „Frontier“-Knoten, damit die Wurzel aktualisiert werden kann, ohne alles neu aufzubauen. Das Netzwerk speichert ein Fenster aktueller Anchors statt nur des neuesten, damit Wallets nicht durch jeden neuen Block unbrauchbar werden. Leere Blätter erhalten außerdem einen festgelegten Füllwert. Wir haben auch binäre Bäume mit ordentlichen Zweierpotenzen gezeichnet. Nichts davon ändert die Grundidee: Blätter mit Commitments werden paarweise gehasht, bis eine Wurzel übrig bleibt, und Zugehörigkeit lässt sich mit kurzen Beweisen nachweisen. Die genauen Verwaltungsdetails kommen im Protokollartikel wieder.

---

## 7. Zusammenfassung

- Ein **Merkle-Baum** hasht Daten in **Blätter** und hasht dann **Paare schrittweise nach oben**, bis eine einzelne **Wurzel** übrig bleibt.
- Dank des Lawineneffekts ist die **Wurzel ein Fingerabdruck der gesamten Liste**: Ändere ein Blatt und die Wurzel ändert sich. Ein einziger kleiner Wert bestätigt einen riesigen Datensatz.
- Ein **Zugehörigkeitsbeweis (Authentifizierungspfad)** besteht einfach aus den Geschwister-Hashes auf dem Weg zur Wurzel, also ungefähr **log_2(n)** Hashes. Dadurch bleiben Beweise selbst bei Milliarden von Blättern winzig.
- Erfolgt diese Zugehörigkeitsprüfung **innerhalb eines Zero-Knowledge-Beweises**, bleibt verborgen, *welches* Blatt gemeint ist. So lässt sich „Meine Note befindet sich im Baum“ beweisen, ohne die Note oder ihre Position preiszugeben.
- Der **Note-Commitment-Baum** von Zcash ist ein **inkrementeller** Merkle-Baum aus Note-Commitments mit Tiefe **32**. Seine Wurzel ist der **Anchor**; Sapling hasht ihn mit **Pedersen**, und Orchard mit **Sinsemilla**.
- Der Baum beweist die **Existenz**; das separate **Nullifier-Set** verhindert **Double-Spends**. Ihre Trennung löst die Verknüpfung zwischen der Entstehung und dem Ausgeben einer Note.

---

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| **Merkle tree** | Ein Baum aus Hashes: Blätter sind Datenfingerabdrücke, übergeordnete Knoten hashen ihre Kindknoten |
| **Leaf** | Ein unterster Knoten; in Zcash ein einzelnes Note-Commitment |
| **Merkle root** | Der einzelne oberste Fingerabdruck, der den gesamten Baum zusammenfasst |
| **Authentication path / Merkle proof** | Die Geschwister-Hashes, die nötig sind, um zu beweisen, dass ein Blatt zum Baum gehört |
| **Incremental Merkle tree** | Ein Merkle-Baum, an den nur angefügt wird (Blätter werden ausschließlich hinzugefügt) |
| **Anchor** | Eine Merkle-Wurzel, auf die sich eine Ausgabe als „der Baumzustand, anhand dessen ich den Beweis erbringe“ bezieht |
| **Nullifier set** | Die separate Sammlung von Markern für ausgegebene Notes, die Double-Spends verhindert |

---

## FAQ

**Warum ein Baum statt einer langen Liste von Hashes?**
Bei einer flachen Liste müsstest du jeden Eintrag offenlegen oder verarbeiten, um die Zugehörigkeit zu beweisen. Ein Baum ermöglicht Beweise logarithmischer Größe und liefert eine einzige Wurzel zur Bestätigung der Integrität.

**Braucht die überprüfende Person den ganzen Baum?**
Nein. Sie braucht nur die **Wurzel** und deinen kurzen Authentifizierungspfad. Genau darum geht es.

**Warum genau Tiefe 32?**
Dadurch wird der Baum auf etwa vier Milliarden Notes begrenzt. Das bietet reichlich Spielraum und hält zugleich den Zugehörigkeitsbeweis (und seine Kosten innerhalb der Schaltung) auf einer festen, überschaubaren Größe.

**Wenn sich die Wurzel mit jeder neuen Note ändert, warum bleiben alte Beweise gültig?**
Das Netzwerk speichert ein Fenster aktueller Wurzeln (Anchors). So lässt sich ein Beweis weiterhin verifizieren, wenn er sich auf einen etwas älteren Anchor bezieht. Der Protokollartikel erklärt das genauer.

---

### Teste deine Intuition

Angenommen, ein Angreifer tauscht in unserem Baum mit vier Blättern heimlich Blatt `C` gegen einen anderen Wert aus, lässt aber die veröffentlichte Wurzel unverändert. Was geht schief und warum kann der Angreifer das nicht unbemerkt beheben? *(Antwort unten.)*

<details><summary>Antwort</summary>

Eine Änderung an `C` ändert `hC` (Lawineneffekt), wodurch sich `hCD = H(hC, hD)` ändert und dann `ROOT = H(hAB, hCD)`. Die neu berechnete Wurzel stimmt also nicht mehr mit der veröffentlichten Wurzel überein, und die Manipulation wird erkannt. Um sie „unbemerkt zu beheben“, müsste der Angreifer ein anderes `C` finden, das dasselbe `hC` ergibt – eine Hash-Kollision, die laut Artikel 3 praktisch unmöglich ist. Die Integrität bleibt gewahrt.
</details>

---

### Wie es weitergeht

**Artikel 5 . Zero-Knowledge-Beweise:** der Höhepunkt. Wir haben nun Notes, Commitments und den Baum aufgebaut und sagen immer wieder „Zero-Knowledge bewiesen“. Artikel 5 erklärt endlich, wie du beweisen kannst, dass eine Aussage wahr ist, dass sich deine Note im Baum befindet, dass dein Nullifier korrekt ist und dass die Beträge aufgehen – ohne etwas davon preiszugeben.

*Teil der* Zcash-Reihe *von Grund auf für [ZecHub](https://zechub.org). Lizenziert unter CC BY-SA 4.0.*
