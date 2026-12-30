# keremdurgut.me

Kişisel portfolyo sitesi — **https://keremdurgut.me** (eski adres `keremdurgut.github.io` buraya yönlenir)

Bento düzeninde, tek sayfalık, bağımlılıksız bir statik site. [Astro Bento Portfolio](https://github.com/Ladvace/astro-bento-portfolio) projesinden ilham alan sade bir yorum: build adımı, framework, veritabanı, guestbook, 3D küre ya da mevsimsel süs yok. Sadece HTML, CSS ve biraz JavaScript.

## Neler var?

- **Bento grid:** intro, stack, canlı saatler (Türkiye + ziyaretçi), "şu an", iletişim, projeler, mini terminal, renk seçici ve footer.
- **`/now` sayfası:** zaman çizelgesi biçiminde bir güncelleme günlüğü; en yeni kayıt en üstte (tarih, kısa özet ve alt başlıklar); TR/EN.
- **TR / EN:** sağ üstteki düğmeyle anında dil değişir; tercih `localStorage`'da saklanır.
- **5 aksan rengi:** kırmızı, sarı, yeşil, mavi, mor. Vurgular ve ikonlar temayla birlikte renk değiştirir; profil fotoğrafı ham haliyle durur.
- **Çalışan mini terminal:** `help`, `whoami`, `ls`, `cat about.txt`, `date`, `clear` komutları; `↑` / `↓` ile geçmiş.
- **Kopyala düğmesi:** `contact@keremdurgut.me` adresini tek tıkla panoya kopyalar.
- **Erişilebilirlik:** skip-link, semantik başlıklar, `focus-visible`, aria etiketleri, klavyeyle kullanılabilir kontroller, `prefers-reduced-motion` desteği.
- **Ekstralar:** 404 sayfası, Open Graph görseli, favicon, `sitemap.xml`, `robots.txt`.

## Dosyalar

```
index.html                 ana sayfa (Türkçe metinler + data-en ile İngilizce karşılıkları)
now/index.html             /now sayfası (detaylı "şu an" içeriği, TR/EN)
404.html                   kayıp sayfa
assets/
  styles.css               tüm stiller (tokens, kartlar, responsive, animasyonlar)
  app.js                   dil, tema, saatler, kopyalama, terminal
  fonts/                   Departure Mono (WOFF2 + OFL lisansı)
  img/                     profil fotoğrafı, favicon, og.png
CNAME                      özel alan adı: keremdurgut.me
.nojekyll                  GitHub Pages'in Jekyll'i atlaması için
robots.txt, sitemap.xml
LICENSE                    MIT (kod)
```

## Düzenleme rehberi

- **Türkçe metinler:** `index.html` içinde doğrudan düzenlenir.
- **İngilizce metinler:** aynı etiketteki `data-en="..."` özniteliğinde durur. `aria-label`, `title`, `placeholder` için `data-en-aria-label`, `data-en-title`, `data-en-placeholder` kullanılır.
- **Dinamik metinler:** saat farkı, terminal çıktıları, kopyalama bildirimi ve sayfa başlığı `assets/app.js` içindeki `STR` ve `META` sözlüklerinde.
- **Renkler:** `assets/styles.css` başındaki `:root` ve `html[data-accent="..."]` blokları; swatch renkleri `.swatch[data-set-accent="..."]` kurallarında.
- **Projeler:** `index.html` içindeki `.proj-list` listesi.
- **`/now` güncellemeleri:** `now/index.html` içindeki `<ol class="timeline">` listesinin **en üstüne** yeni bir `<li>` bloğu eklenir. Tarih `<time datetime="YYYY-MM-DD">` ve `data-en` karşılığı güncellenir; "en güncel" etiketi CSS ile yalnızca ilk kayıtta görünür. Eski kayıtlar aşağıda kalır, sayfa uzadıkça scrollanır.
- **Profil fotoğrafı:** `assets/img/avatar.webp` — `manul.jpg` fotoğrafının kare kırpılıp 640×640 webp olarak kaydedilmiş hali. Favicon ve `apple-touch-icon` aynı fotoğrafın yüz kısmından üretilir.

## Yerelde önizleme

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Yayınlama

`main` dalına push etmek yeterli: GitHub Pages bu depoyu `main / (root)` üzerinden yayınlar. Özel alan adı repo kökündeki `CNAME` dosyasında (`keremdurgut.me`) tanımlıdır.

- `@` A kayıtları GitHub Pages IP'lerine (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) bakar.
- `www` CNAME kaydı `keremdurgut.github.io` adresine yönlendirilir (www, GitHub tarafından apex'e çevrilir).
- `ssh`, `git`, `mail`, `panel`, `sifre` gibi alt alan adları ayrı sunucuda (Caddy) kalır; `*` wildcard onları karşılar.

## Teşekkür ve lisanslar

- **Kod:** MIT — bkz. [LICENSE](LICENSE).
- **Departure Mono:** Helena Zhang tarafından tasarlanan yazı tipi, SIL Open Font License 1.1 — lisans metni `assets/fonts/DepartureMono-LICENSE.txt` içinde.
- **Tasarım ilhamı:** [Gianmarco Cavallo](https://gianmarcocavallo.com/) — [Ladvace/astro-bento-portfolio](https://github.com/Ladvace/astro-bento-portfolio) (MIT). GitHub, kopyala, onay, yıldız ve ok ikonlarının piksel yolları bu projeden uyarlanmıştır.
- **Yapım:** Apollo ile yapıldı.
