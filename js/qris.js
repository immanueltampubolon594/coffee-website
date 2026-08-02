// QRIS POPUP
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-order-now')) {
        const menuCard = e.target.closest('.menu-card');
        const namaMenu = menuCard.querySelector('h3').textContent;
        const harga = menuCard.querySelector('.price').textContent;

        const popup = document.createElement('div');
        popup.id = 'qris-popup';
        popup.innerHTML = `
            <div class="qris-overlay" id="qrisOverlay">
                <div class="qris-box">
                    <button class="qris-close" id="qrisClose">✕</button>

                    <div id="viewForm">
                        <h3>Data Pemesanan</h3>
                        <p class="qris-menu">${namaMenu} — <strong>${harga}</strong></p>
                        <div class="order-form">
                            <div class="form-group">
                                <label>Nama Lengkap</label>
                                <input type="text" id="inputNama" placeholder="Masukkan nama kamu">
                            </div>
                            <div class="form-group">
                                <label>Alamat Pengiriman</label>
                                <textarea id="inputAlamat" placeholder="Masukkan alamat lengkap"></textarea>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button class="btn-batal" id="btnBatal">Batal</button>
                            <button class="btn-wa" id="btnWa">Kirim ke WhatsApp</button>
                        </div>
                        <button class="btn-qris-link" id="btnShowQris">💳 Bayar via QRIS</button>
                    </div>

                    <div id="viewQris" style="display:none;">
                        <h3>Pembayaran QRIS</h3>
                        <p class="qris-menu">${namaMenu} — <strong>${harga}</strong></p>
                        <div class="qris-code">
                            <canvas id="qrisCanvas" width="200" height="200"></canvas>
                        </div>
                        <p class="qris-info">Scan QR ini untuk membayar</p>
                        <p class="qris-note">⚠️ Ganti dengan QRIS asli saat sudah terdaftar</p>
                        <button class="btn-batal" id="btnBackForm">← Kembali</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(popup);

        // Tutup popup
        document.getElementById('qrisClose').addEventListener('click', () => {
            document.body.removeChild(popup);
        });
        document.getElementById('qrisOverlay').addEventListener('click', (ev) => {
            if (ev.target.id === 'qrisOverlay') document.body.removeChild(popup);
        });
        document.getElementById('btnBatal').addEventListener('click', () => {
            document.body.removeChild(popup);
        });

        // Kirim ke WA
        document.getElementById('btnWa').addEventListener('click', () => {
            const nama = document.getElementById('inputNama').value.trim();
            const alamat = document.getElementById('inputAlamat').value.trim();
            if (!nama || !alamat) {
                alert('Mohon isi nama dan alamat terlebih dahulu.');
                return;
            }
            const pesan = `*Nama:* ${nama}\n*Alamat:* ${alamat}\n\n*Daftar Pesanan:*\n- ${namaMenu} (1 cup) = ${harga}\n\n*Total: ${harga}*`;
            const url = `https://wa.me/6285358485016?text=${encodeURIComponent(pesan)}`;
            window.open(url, '_blank');
            document.body.removeChild(popup);
        });

        // Tampil QRIS
        document.getElementById('btnShowQris').addEventListener('click', () => {
            document.getElementById('viewForm').style.display = 'none';
            document.getElementById('viewQris').style.display = 'block';

            const canvas = document.getElementById('qrisCanvas');
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, 200, 200);
            ctx.fillStyle = '#000';
            const size = 10;
            for (let y = 0; y < 200; y += size) {
                for (let x = 0; x < 200; x += size) {
                    if (Math.random() > 0.5) ctx.fillRect(x, y, size, size);
                }
            }
            const drawFinder = (x, y) => {
                ctx.fillStyle = '#000'; ctx.fillRect(x, y, 70, 70);
                ctx.fillStyle = '#fff'; ctx.fillRect(x+10, y+10, 50, 50);
                ctx.fillStyle = '#000'; ctx.fillRect(x+20, y+20, 30, 30);
            };
            drawFinder(0, 0); drawFinder(130, 0); drawFinder(0, 130);
        });

        // Kembali ke form
        document.getElementById('btnBackForm').addEventListener('click', () => {
            document.getElementById('viewQris').style.display = 'none';
            document.getElementById('viewForm').style.display = 'block';
        });
    }
});