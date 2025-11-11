function hitungNilai() {
  const tugas = parseFloat(document.getElementById("tugas").value) || 0;
  const uts = parseFloat(document.getElementById("uts").value) || 0;
  const uas = parseFloat(document.getElementById("uas").value) || 0;

  const nilaiAkhir = (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
  let grade = "";

  if (nilaiAkhir >= 85) grade = "A";
  else if (nilaiAkhir >= 75) grade = "B";
  else if (nilaiAkhir >= 65) grade = "C";
  else if (nilaiAkhir >= 50) grade = "D";
  else grade = "E";

  document.getElementById("hasil").innerHTML = `
    Nilai Akhir Anda: <span class="grade">${nilaiAkhir.toFixed(2)}</span><br>
    Grade: <span class="grade">${grade}</span>
  `;
}
