// degiskenler burada
// api en fazla 50 veriyor o yuzden 50 yazdim
const adres = 'https://dog.ceo/api/breeds/image/random/50'; 
let kopekler = []; 

// html sayfasindaki kutulari ve butonlari seciyorum
const kartAlani = document.getElementById('kartAlani');
const araButon = document.getElementById('araButon');
const aramaInput = document.getElementById('aramaInput');
const durumMesaji = document.getElementById('durumMesaji');
const detayKutusu = document.getElementById('detayKutusu');
const detayYazilari = document.getElementById('detayYazilari');
const siralaSelect = document.getElementById('siralaSelect');


// olaylar burada
// sayfa açilinca verileri çeksin diye
window.addEventListener('DOMContentLoaded', verileriGetir);

// arama butonuna basınca calışsın diye
araButon.addEventListener('click', aramaYap);


// fonksiyonlar

// verileri çeken fonksiyon
function verileriGetir() {
    // yükleniyor yazısını gösterdim
    durumMesaji.innerHTML = "Köpekler toplanıyor...";
    
    // adrese istek attım
    fetch(adres)
        .then(cevap => {
            // gelen cevabı kontrol edip jsona çeviriyorum
            if (!cevap.ok) {
                throw new Error("Hata oluştu") //cevap gelmezse hata oluştu de
            }
            return cevap.json()
        })
        .then(veri => {
            // veriyi çektim şimdi listeye ekledim
            let gelenLinkler = veri.message
            
            // listeyi her ihtimale karşi temizliyorum
            kopekler = []

            // gelen linkleri tek tek dönüp listeye ekliyorum
            gelenLinkler.forEach((link, sira) => {
                // linkin iinden cins ismini buluyoruz
                let cinsIsmi = cinsiBul(link)
                
                // bilgileri birlestirip listeye atiyorum
                kopekler.push({
                    id: sira,
                    gorsel: link,
                    isim: cinsIsmi
                })
            })
            
            // yükleniyor yazısını siliyorum
            durumMesaji.innerHTML = ""
            // listeyi ekrana basiyorum
            ekranaBas(kopekler)
        })
        .catch(hata => {
            // hata yakalamak için
            console.log(hata)
            durumMesaji.innerHTML = "Bir sorun oldu"
        });
}

// ekrana basma fonksiyonu
function ekranaBas(liste) {
    // önceki kartları siliyorum karışmasın
    kartAlani.innerHTML = ""; 

    // eğer liste boşsa uyari versin
    if (liste.length === 0) {
        durumMesaji.innerHTML = "Hiçbir sonuç bulunamadı.";
        return;
    }

    // listedeki her köpek icin kart yaptım
    liste.forEach(kopek => {
        kartAlani.innerHTML += kartHtmlOlustur(kopek);
    });
}

//  html kodunu kısmı
function kartHtmlOlustur(veri) {
    // isimleri büyük harf yaptım
    let buyukIsim = veri.isim.toUpperCase();

    // html kodunu geri gonderiyorum
    return `
        <div class="kart">
            <img src="${veri.gorsel}" alt="${buyukIsim}" style="object-fit: cover;">
            <h3>${buyukIsim}</h3>
            <p>${buyukIsim}</p>
            <button class="detay-buton" onclick="detayAc(${veri.id})">İncele</button>
        </div>
    `;
}

// yardımcı fonksiyon linkten isim alma
function cinsiBul(url) {
    // linki parcalara ayirip cins isimlerini aliyoruz
    let parcalar = url.split('/');
    return parcalar[4]; 
}

//arama yapma fonksiyonu
function aramaYap() {
    // yazılan yazıyı küçük harfe çevirdim
    let aranacak = aramaInput.value.toLowerCase();
    let siralama = siralaSelect.value;

    // filtreleme yapiyoruz
    let sonuc = kopekler.filter(kopek => {
        return kopek.isim.includes(aranacak);
    });

    // sıralamayı kontrol ediyoruz
    if (siralama === 'az') {
        // a dan z ye sıralama
        sonuc.sort((a, b) => a.isim.localeCompare(b.isim));
    } else if (siralama === 'za') {
        // z den a ya sıralama
        sonuc.sort((a, b) => b.isim.localeCompare(a.isim));
    }

    // sıralanmış listeyi ekrana gönerdim
    ekranaBas(sonuc);
}

// detay penceresini aciyoruz
function detayAc(id) {
    // tıklanan köpeği buluyoruz
    let secilen = kopekler.find(k => k.id === id);

    if (secilen) {
        // kutunun içini doldurdum
        detayYazilari.innerHTML = `
            <h3>${secilen.isim.toUpperCase()}</h3>
            <p>API'den gelen görsel:</p>
            <img src="${secilen.gorsel}" style="width:100%; max-height:400px; object-fit:contain; border-radius:10px;">
        `;

        // gizli classını kaldırıp gösterdim
        detayKutusu.classList.remove('gizli');
    }
}

// detayı kapatma fonksiyonu
function kapatDetay() {
    // gizli classını ekleyip kapatıyoruz
    detayKutusu.classList.add('gizli');
}