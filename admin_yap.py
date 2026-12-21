import sqlite3

kullanici_adi = input("Admin kullanıcı adını girin: ")

baglanti = sqlite3.connect("veritabani.db")
imlec = baglanti.execute(
    "UPDATE kullanicilar SET rol ='admin' WHERE kullanici_adi = ?",
    (kullanici_adi,)
)
baglanti.commit()
baglanti.close()

if imlec.rowcount == 0:
    print("Kullanıcı bulunamadı")
else:
    print(kullanici_adi,"artık admin")
