-- Hat başına kayıtlı gün sayısı
select hat, count(gun) as gun_sayisi --sum(gun) degistirildi
from {{ ref('hat_gunluk_ornek') }}
group by hat
