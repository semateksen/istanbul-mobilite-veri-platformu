-- Hat başına toplam yolcu
select hat, sum(yolcu) as toplam_yolcu --sum(yolcu_sayisi degistirildi)
from {{ ref('hat_gunluk_ornek') }}
group by hat
