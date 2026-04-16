function hitungIPK() {
  const ipk = parseFloat(document.getElementById('ipk').value);
  const totalSksLama = parseFloat(document.getElementById('totalSks').value);
  const ipBaru = parseFloat(document.getElementById('ipBaru').value);
  const sks = parseFloat(document.getElementById('sks').value);
 
  if (isNaN(ipk) || isNaN(totalSksLama) || isNaN(ipBaru) || isNaN(sks)) {
    document.getElementById('hasil').innerText = 'Isi semua data dulu!';
    return;
  }

  const totalNilaiLama = ipk * totalSksLama;
  const NilaiBaru = ipBaru * sks;
  const ipkBaru = (totalNilaiLama + NilaiBaru) / (totalSksLama + sks);

  document.getElementById('hasil').innerText = 'IPK Baru: ' + ipkBaru.toFixed(3);
}