-- Deneme dosyası | İleri görevlerin sorgularını buraya yapıştırıp çalıştırın:
-- bash oturumlar/07/akis.sh akis/deneme.sql

--SELECT window(zaman, '10 minutes', '5 minutes').start AS pencere,
--       durak,
--       count(*) AS gecis
--FROM gecisler
--WHERE durak = 'TAKSIM'
--GROUP BY window(zaman, '10 minutes', '5 minutes'), durak;


SELECT turnike,
       olay_id,
       min(zaman) AS zaman,
       count(*) AS kac
FROM gecisler
GROUP BY turnike, olay_id
HAVING count(*) > 1;