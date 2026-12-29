// yer-tutucu
// Ana sayfanın ilk bölümü: sizin bulgunuz. Bu dosyanın tamamı, AI asistanınızın yazdığı kodla değişir (panel/istek.md).
// Dosya bu haliyle dururken ana sayfada bölüm görünmez.

bulgu(async () => {
  const hat = (await yukle("hat_detay")).M2;
  const gunler = (await yukle("sehir")).gunler;

  const rekorIndeks = gunler.findIndex(
    g => g.gun === "2024-02-29"
  );

  const martYedisiIndeks = gunler.findIndex(
    g => g.gun === "2024-03-07"
  );

  if (rekorIndeks < 0 || martYedisiIndeks < 0) {
    throw new Error("Bulgu için gerekli tarihler bulunamadı.");
  }

  const rekor = hat.g[rekorIndeks];
  const olaganHaftaIci = toplam(hat.s[0]);
  const martYedisi = hat.g[martYedisiIndeks];

  const artis = Math.round(
    ((rekor - olaganHaftaIci) / olaganHaftaIci) * 100
  );

  return {
    baslik: "M2'de rekor, olağan günün üstünde",

    metin: [
      `29 Şubat 2024 tarihinde M2 hattında ${sayi(rekor)} yolculuk gerçekleşti. Olağan bir hafta içi gününde ${okunur(olaganHaftaIci)} yolculuk yapılırken, bu değer yüzde ${artis} daha yüksek oldu.`,

      `Aynı akşam saat 20.45'te RAMS Park'ta Galatasaray-Fatih Karagümrük maçı oynandı. 7 Mart'ta da statta maç olmamasına rağmen ${okunur(martYedisi)} yolculuk gerçekleşti. Bu durum, o haftalardaki genel yoğunluğun da etkili olduğunu; maçın artışın bir bölümünü açıklıyor olabileceğini düşündürüyor.`
    ],

    cubuk: {
      etiketler: gunler.map(g => tarih(g.gun)),
      veri: hat.g,
      birim: "yolculuk",

      renk: hat.g.map((n, i) => {
        if (i === rekorIndeks) return RENK.karayolu;
        if (i === martYedisiIndeks) return RENK.rayli;
        return "#c3cbe0";
      }),

      aciklama: [
        ["29 Şubat – Maç günü", RENK.karayolu],
        ["7 Mart – Maç olmayan gün", RENK.rayli],
        ["Diğer günler", "#c3cbe0"]
      ]
    },

    not: "Kaynak: Ocak-Mart 2024 M2 günlük yolculuk verileri ve olağan hafta içi yolculuk profili. Galatasaray-Fatih Karagümrük karşılaşması, 29 Şubat 2024, saat 20.45, RAMS Park."
  };
});