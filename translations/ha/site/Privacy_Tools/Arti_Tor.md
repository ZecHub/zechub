![Tor logo](/content-images/_unavailable.svg)

# **Arti: Abokin ciniki na Tor na zamani a Rust**
![Atri Logo](/content-images/_unavailable.svg)

**Arti** shiri ne na Tor Project don gina abokin ciniki na **Tor** na zamani ta amfani da harshen shirye-shirye na **Rust**. An tsara Arti domin ya zama mai sassauƙa, mai sauƙin sakawa cikin wasu manhajoji, kuma a shirye don amfani a samarwa; yana samar da ingantaccen aiwatarwa mai tsaro da inganci na ƙa’idojin ɓoye asalin **Tor**. An gabatar da muhimman sabuntawa da dama a **sigar 1.4.0 ta Arti**:

- **Sabuwar mu’amalar RPC** don inganta hulɗa.
- Ayyukan shiri don **tallafin relay**.
- Ingantawa a **jure wa hana sabis ga onion service a ɓangaren sabar**.

Wannan sakin yana ci gaba da ƙoƙarin Tor Project na samar da ingantaccen tsaro, aiki da sassauƙa ga masu amfani da Tor da masu haɓakawa.


---


## **Shigar da Abokin Ciniki na Arti**

Ku bi waɗannan matakai don shigarwa da gudanar da **Arti** a matsayin wakilin SOCKS a tsarin ku.

---

### **Mataki na 1: Kafa Muhallin Haɓaka Rust**

Kafin ku gina Arti daga lambar tushe, kuna buƙatar shigar da sabuwar tsayayyar sigar **Rust**.

#### Don Shigar da Rust:

1. Ziyarci shafin yanar gizo na hukuma na [Rust](https://www.rust-lang.org/).
2. Ku bi umarnin shigarwa na tsarin aiki naku.
3. Ku tabbatar da shigarwar ta hanyar gudanar da:

   ```sh
   rustc --version
   ```

Wannan zai tabbatar da cewa kun shigar da sabuwar tsayayyar sigar Rust a tsarin ku.

#### **Bayani ga Masu Amfani da Windows**:
- Ana iya shigar da Rust a kan Windows ta hanyar [**rustup**](https://rustup.rs/), mai shigar da kayan aikin gina manhajoji. Ku tabbatar kun kuma kafa muhallin gini mai jituwa (wataƙila kuna buƙatar **Visual Studio Build Tools** a kan Windows).
  
---

### **Mataki na 2: Kwafi Ma’ajiyar Lambar Arti**

Don samun sabuwar sigar abokin ciniki na Arti, kuna buƙatar kwafi ma’ajiyar lambar daga [**GitLab**](https://gitlab.torproject.org/tpo/core/arti).

#### Matakai:
1. Buɗe tashar umarni naku (Command Prompt, PowerShell, ko Git Bash a kan Windows).
2. Gudanar da umarni mai zuwa don kwafi ma’ajiyar lambar:

   ```sh
   git clone https://gitlab.torproject.org/tpo/core/arti.git
   ```
4. Je zuwa sabon kundin *arti* da aka ƙirƙira:

   ```sh
   cd arti
   ```

Wannan zai jawo lambar tushe ta Arti zuwa na’urarku ta gida.

---

### **Mataki na 3: Gina Fayil Mai Gudanarwa na Arti**

Bayan kun kwafi ma’ajiyar lambar, kuna buƙatar gina Arti ta amfani da **Cargo**, wanda shi ne manajan fakiti da kayan aikin gini na Rust.

#### Don Gina Arti:
1. A tashar umarni, ku gudanar da umarni mai zuwa:
   ```sh
   cargo build --release
   ```

Wannan umarni yana tattara lambar Arti kuma yana inganta ta don amfani a samarwa (tutar *--release*). Za a ƙirƙiri fayil ɗin mai gudanarwa a kundin *target/release*.

#### Wurin Fayil ɗin Mai Gudanarwa da Aka Tattara:
- Bayan ginin, fayil ɗin mai gudanarwa na Arti zai kasance a:
  ```sh
  target/release/arti
  ```

Kuna iya gudanar da wannan fayil kai tsaye daga tashar umarni.

---

### **Mataki na 4: Gudanar da Wakilin SOCKS na Arti**

Don amfani da Arti a matsayin wakilin SOCKS (wanda zai bi da zirga-zirgar intanet ɗinku ta hanyar cibiyar sadarwar Tor), kuna buƙatar fara wakilin.

#### Don Fara Wakilin SOCKS:
1. Gudanar da umarni mai zuwa:
   ```sh
   ./target/release/arti proxy -p 9150
   ```

Wannan umarni yana fara Arti a matsayin **wakilin SOCKS5** a **tashar jiragen ruwa 9150**, wadda ita ce tsohuwar tashar da Tor ke amfani da ita don zirga-zirgar SOCKS.

---

### **Mataki na 5: Saita Manhajoji Su Yi Amfani da Arti**

Da zarar Arti yana aiki a matsayin wakilin SOCKS, kuna buƙatar saita manhajojinku su yi amfani da shi wajen bi da zirga-zirga ta hanyar cibiyar sadarwar Tor.

#### Matakai:
1. A saitunan manhajarku (misali, burauzar yanar gizo ko manhajar tashar umarni), ku nemo **saitunan wakili**.
2. Ku saita **wakilin SOCKS5** zuwa *localhost:9150*.

Wannan zai bi da duk zirga-zirgar manhajojinku ta hanyar **cibiyar sadarwar Tor** ta amfani da Arti a matsayin mai tsaka-tsaki.

---

## **Haɗin Arti da Cibiyar Sadarwar Tor**

Ga zane mai sauƙaƙe da ke nuna yadda Arti ke aiki tare da cibiyar sadarwar Tor:


```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS Proxy] --(Tor Protocol)--> [Tor Network]
```

- **Manhaja** tana haɗuwa da **wakilin SOCKS na Arti** ta amfani da ƙa’idar **SOCKS5**.
- Sai Arti ya yi sadarwa da **cibiyar sadarwar Tor**, yana tabbatar da cewa an ɓoye asalin zirga-zirgar ku yayin da take ratsawa ta cibiyar sadarwar.

---

## **Ma’ajiyar Lambar GitLab da Ba da Gudummawa**

Idan kuna son ba da gudummawa ga haɓaka **Arti**, kuna iya bincika lambar kuma ku ba da gudummawa ta **GitLab**.

- **Mahadar Ma’ajiyar Lamba**: [Arti GitLab Ma’ajiyar Lamba](https://gitlab.torproject.org/tpo/core/arti)
- **Kwafi Ma’ajiyar Lambar**:
  ```sh
  git clone https://gitlab.torproject.org/tpo/core/arti.git
  ```

### **Yin Fork da Ba da Gudummawa**:
1. Ku yi **fork** na ma’ajiyar lambar a GitLab (ana buƙatar asusun GitLab).
2. Ku haɗa ma’ajiyar lambar fork ɗinku da saitin gida naku:
   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   ```
   Ku maye gurbin *_name_* da sunan mai amfani na GitLab.

3. Ku **tura canje-canje** zuwa fork ɗinku:
   ```sh
   git push _name_ main
   ```

4. Ku **ƙirƙiri buƙatar haɗawa (MR)** a GitLab:
   Ku je sashen Merge Request a fork ɗinku na GitLab:
   ```plaintext
   https://gitlab.torproject.org/_name_/arti/-/merge_requests
   ```

### **Sharuɗɗan Buƙatar Haɗawa**:
- **Kada ku sake tsara tarihin commit kuma ku haɗa su yayin bita**.
- Idan ya zama dole, ku yi amfani da *fixup!* ko *squash!* don haɗa commit ta atomatik.
- Ku yi ƙoƙarin **ƙara sabbin commit** maimakon haɗa su yayin zagayen bita.

---

### **Ƙarin Bayani**:

- **Fayilolin Mai Gudanarwa da Aka Riga Aka Gina**: A halin yanzu, **Arti** ba ya samar da fayilolin mai gudanarwa da aka riga aka gina a hukumance. Dole ne ku gina abokin ciniki daga lambar tushe kamar yadda aka bayyana a sama.
- **Ilimin Rust**: Idan kuna ba da gudummawa ga Arti, ku lura cewa tushen lambar yana ci gaba da sauyawa, kuma ana iya samun canje-canje ko sake tsara lamba yayin da ake ƙara sabbin fasaloli.

---



Idan kuna son ba da gudummawa ga aikin, ku duba lambar, ku yi fork na ma’ajiyar lambar, sannan ku gabatar da Buƙatar Haɗawa. Don ƙarin bayani, sabuntawa da warware matsaloli, ku duba [Arti GitLab Ma’ajiyar Lamba](https://gitlab.torproject.org/tpo/core/arti).

Ku ji daɗin amfani da **Arti**, kuma ku yi nasarar kutse ta hanya mai kyau!

---
