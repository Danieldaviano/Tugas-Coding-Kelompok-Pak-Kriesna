// Menunggu sampai seluruh DOM (elemen HTML) selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
  
  const buttonJelajah = document.getElementById('btnJelajah');
  const sectionWisata = document.getElementById('wisata');

  // Cek apakah tombol ada di halaman untuk menghindari error
  if (buttonJelajah) {
    buttonJelajah.addEventListener('click', function() {
      // Mengarahkan tampilan ke section wisata secara halus
      sectionWisata.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    });
  }
});