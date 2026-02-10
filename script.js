// Ambil elemen dari HTML
const deployBtn = document.getElementById('deployBtn');
const fileInput = document.getElementById('fileUpload');
const nameInput = document.getElementById('websiteName');
const statusMsg = document.getElementById('statusMessage');
const resultCard = document.getElementById('resultCard');
const deployedUrl = document.getElementById('deployedUrl');

// MASUKKAN TOKEN KAMU DI SINI (Hati-hati, jangan disebar!)
const VERCEL_TOKEN = 'vcp_3NnfEKTyRx3MELeLOaeEAX0dKKF4F0hVh1PVIVUZG0q64JHqdN2ErMky';

deployBtn.addEventListener('click', async () => {
    const file = fileInput.files[0];
    const projectName = nameInput.value;

    if (!file || !projectName) {
        alert("Isi nama website dan pilih file dulu!");
        return;
    }

    statusMsg.classList.remove('hidden');
    statusMsg.innerText = "Sedang mengunggah ke Vercel...";

    try {
        // 1. Membaca isi file (asumsi file HTML tunggal)
        const fileContent = await file.text();

        // 2. Kirim Request ke API Vercel
        const response = await fetch('https://api.vercel.com/v13/deployments', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${VERCEL_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: projectName,
                files: [
                    {
                        file: 'index.html', // Nama file di server nanti
                        data: fileContent
                    }
                ],
                projectSettings: { framework: null }
            })
        });

        const data = await response.json();

        if (response.ok) {
            statusMsg.classList.add('hidden');
            resultCard.classList.remove('hidden');
            deployedUrl.href = `https://${data.url}`;
            deployedUrl.innerText = data.url;
        } else {
            statusMsg.innerText = "Error: " + data.error.message;
        }
    } catch (err) {
        statusMsg.innerText = "Gagal deploy: " + err.message;
    }
});
