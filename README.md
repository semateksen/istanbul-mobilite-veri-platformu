# İstanbul Mobilite Veri Platformu

[![Yayın](https://github.com/semateksen/istanbul-mobilite-veri-platformu/actions/workflows/yayin.yml/badge.svg)](https://github.com/semateksen/istanbul-mobilite-veri-platformu/actions/workflows/yayin.yml)

İstanbul'daki toplu ulaşım ve trafik verilerini bir araya getirerek insanların hatların, istasyonların ve köprülerin hangi gün ve saatlerde yoğunlaştığını keşfetmesini sağlıyor.

**Canlı panel:** https://semateksen.github.io/istanbul-mobilite-veri-platformu/

Hazırlayan: [Sema Tekşen](https://www.linkedin.com/in/sema-teksen), Endüstri Mühendisi | AI & Otomasyon

## Neler Var

- Ocak-Mart 2024'ün 644.870.949 yolculuğu ve 2024'ün 19.080.773 trafik ölçümü: hat hat, istasyon istasyon, köprü köprü, saat saat.
- Herkesin kullanabileceği bir panel: hattınızı ya da köprünüzü seçip sakin saatini bulabilir, veri setlerini indirebilirsiniz.
- Gece zinciri: o gecenin verisini alıyor, sınıyor, raporları kuruyor ve paneli yeniden yazıyor. Yedi gecenin kaydıyla çalıştırıldı.
- Panelin tablolarında 17 test. Dosyalardaki yolculuk sayısı ile paneldeki sayı tutmazsa panel yayına çıkmıyor.
- Zincir durunca telefona gelen uyarı ve ne yapılacağını yazan bir [runbook](RUNBOOK.md).

## Mimari

```mermaid
flowchart LR
    A["Aylık dosyalar<br>toplu ulaşım, trafik"] --> B[("Bronze<br>geldiği gibi")]
    G1["Gece gelen veri<br>API ve üç dosya"] --> B
    B --> K{"Kalite<br>sayılar tutuyor mu?"}
    K --> S[("Silver<br>temiz, tekil")]
    S --> G[("Gold<br>sorulara hazır")]
    G --> D{"Denetim<br>testler, GitHub Actions"}
    D --> W["Canlı panel<br>GitHub Pages"]
    K -. "sayı tutmazsa" .-> U["Telegram uyarısı<br>ve runbook"]
```

Tabloların tek tek yolu panelin [Nasıl Yapıldı](https://semateksen.github.io/istanbul-mobilite-veri-platformu/nasil.html#mimari) sayfasında.

| Katman | Araç |
|---|---|
| Depolama | Apache Iceberg tabloları, Apache Polaris kataloğu |
| İşleme | DuckDB, dbt, Apache Spark |
| Olay akışı | Apache Kafka, Spark Structured Streaming |
| Orkestrasyon | Apache Airflow 3 |
| Denetim ve yayın | dbt testleri, GitHub Actions, GitHub Pages |

## Beni En Çok Uğraştıran

Gece veri işleme sürecinde raporlar hatasız oluşmasına rağmen yolculuk sayılarının kaynak verilerle uyuşmadığını fark ettim. Sorunun yanlış alanın toplanmasından kaynaklandığını belirleyip sorguyu düzelttim ve sonuçları kaynak verilerle karşılaştırarak doğruladım.

## Verdiğim Bir Karar

Veri işleme sürecini tek bir zamanlamaya bağlı bırakmak yerine, görevlerin birbirini tamamlamasına göre kurgulamaya önem verdim. Böylece önceki veri hazırlama adımları tamamlanmadan sonraki raporların çalışmasını ve eksik veriyle sonuç üretilmesini önlemeyi hedefledim.

## Nereden Başlanır

| Dosya | İçerik |
|---|---|
| [panel/dbt/models](panel/dbt/models) | Panelin tabloları |
| [panel/dbt/tests](panel/dbt/tests) | Testler: yolculuk kayboldu mu, bir gün iki kez mi yüklendi? |
| [dags/platform.py](dags/platform.py) | Gece zincirinin bütünü |
| [panel/site](panel/site) | Panelin sayfaları |
| [.github/workflows/yayin.yml](.github/workflows/yayin.yml) | Denetim ve yayın hattı |
| [lab/KURULUM.md](lab/KURULUM.md) | Ortamın kurulması |

## Veri Ve Lisans

Kaynak: İstanbul Büyükşehir Belediyesi Açık Veri Portalı (data.ibb.gov.tr), İBB Açık Veri Lisansı. Veri eğitim için yeniden düzenlendi.

Bu platform Tech Istanbul Data Engineering Bootcamp'in bitirme projesi olarak kuruldu.
