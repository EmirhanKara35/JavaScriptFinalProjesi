# Web Tasarım Final Ödevi - Köpek Uygulaması

Bu projeyi Web Tasarımı dersi finali için hazırladım. Siteye girince rastgele köpek resimleri geliyor.

## Kullandığım API
* **API Adı:** Dog CEO API
* **Link:** `https://dog.ceo/api/breeds/image/random/50`

## Uygulama Nasıl Çalışıyor?
1. Sayfa açılınca `fetch` komutuyla API'den 50 tane resim çekiyorum.
2. API sadece resim veriyor, isim vermiyor. O yüzden ben de kodun içine bir isim listesi (array) yaptım. Her köpeğe oradan rastgele isim veriyorum.
3. Arama kutusuna bir şey yazınca `filter` kullanıp listeyi süzüyorum.
4. İncele butonuna basınca da `find` ile o köpeği bulup detayını gösteriyorum.

## Kullandığım JavaScript Konuları
* fetch
* forEach
* filter
* find
* addEventListener
* if - else
* HTML değiştirme (innerHTML)