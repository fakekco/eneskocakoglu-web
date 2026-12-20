import sqlite3
from flask import Flask, jsonify, request, session
from werkzeug.security import generate_password_hash, check_password_hash
from secret import SECRET_KEY

app=Flask(__name__, static_folder="Public",static_url_path="")
app.secret_key= SECRET_KEY

def baglan():
    baglanti= sqlite3.connect("veritabani.db")
    baglanti.row_factory= sqlite3.Row
    return baglanti


@app.route("/")
def ana_sayfa():
    return app.send_static_file("Mainpage.html")

@app.route("/api/yazilar")
def yazilari_getir():
    baglanti=baglan()
    satirlar = baglanti.execute("SELECT * FROM yazilar ORDER BY id DESC").fetchall()
    baglanti.close()

    yazilar = [dict(satir) for satir in satirlar]
    return jsonify(yazilar)

#signup

@app.route("/api/kayit", methods=["POST"])
def kayit():
    veri = request.get_json()

    kullanici_adi = veri.get("kullanici_adi","").strip()
    email = veri.get("email","").strip().lower()
    ad_soyad = veri.get("ad_soyad", "").strip()
    sifre = veri.get("sifre", "")

    if not kullanici_adi or not email or not sifre:
        return jsonify({"hata":"Kullanıcı adı, e-posta veya şifre zorunlu"}), 400
    if len(sifre)<8:
        return jsonify({"hata": "Şifre en az 8 karakter olmalıdır"}), 400
    sifre_hash = generate_password_hash(sifre)
    baglanti = baglan()
    try:
        baglanti.execute(
            "INSERT INTO kullanicilar (kullanici_adi, email, ad_soyad, sifre_hash) VALUES (?, ?, ?, ?)",
            (kullanici_adi, email, ad_soyad, sifre_hash)
        )
        baglanti.commit()
    except sqlite3.IntegrityError:
        return jsonify({"hata": "Kullanıcı adı veya e-posta zaten kayıtlı"}), 409
    finally:
        baglanti.close()
    return jsonify({"mesaj": "Kayıt başarılı"}), 201
#signin
@app.route("/api/giris", methods=["POST"])
def giris():
    veri = request.get_json()
    kullanici_adi = veri.get("kullanici_adi", "").strip()
    sifre = veri.get("sifre", "")

    baglanti = baglan()
    kullanici = baglanti.execute(
        "SELECT * FROM kullanicilar WHERE kullanici_adi = ?", (kullanici_adi,)
    ).fetchone()
    baglanti.close()

    if kullanici is None or not check_password_hash(kullanici["sifre_hash"],sifre):
        return jsonify({"hata":"Kullanıcı adı veya şifre hatalı."}),401

# oturum ac

    session["kullanici_id"]= kullanici["id"]
    session["kullanici_adi"]=kullanici["kullanici_adi"]
    session["rol"] = kullanici["rol"]
    return jsonify({"mesaj": "Giriş başarılı!"})

#oturumu bilgisi
@app.route("/api/ben")
def ben():
    if "kullanici_id" not in session:
        return jsonify({"giris_yapti": False})
    return jsonify({
        "giris_yapti": True,
        "kullanici_adi": session["kullanici_adi"],
        "rol": session["rol"]}
    )
#log out
@app.route("/api/cikis", methods=["POST"])
def cikis():
    session.clear()
    return jsonify({"mesaj": "Çıkış yapıldı."})


if __name__=="__main__":
    app.run(debug=True)
