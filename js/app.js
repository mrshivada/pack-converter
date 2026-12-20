import { ALLOWED_EXTENSIONS, REPORT_FILENAME } from './config.js';
import { elements, log, clearLog, showNotice, setProgress, renderTable } from './ui.js';
import { resolveHashes, getProjectVersions, downloadFileBlob } from './api.js';
import { sha1Hex, parseModpackArchive, triggerDownload } from './archive.js';

const state = {
  file: null,
  entries: [],
  detectedVersion: null,
  detectedLoader: null,
  modResults: [],
  filter: 'all',
  zipBlob: null,
  outputName: 'converted-modpack.zip',
};

function bindEvents() {
  elements.dropzone.addEventListener('click', () => elements.fileInput.click());
  elements.dropzone.addEventListener('dragover', e => {
    e.preventDefault();
    elements.dropzone.classList.add('dragover');
  });
  elements.dropzone.addEventListener('dragleave', () => elements.dropzone.classList.remove('dragover'));
  elements.dropzone.addEventListener('drop', e => {
    e.preventDefault();
    elements.dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });
  elements.fileInput.addEventListener('change', e => {
    if (e.target.files.length) handleFile(e.target.files[0]);
  });

  document.querySelectorAll('.chip[data-ver]').forEach(btn => {
    btn.addEventListener('click', () => {
      elements.targetVersion.value = btn.dataset.ver;
    });
  });

  document.querySelectorAll('.tab[data-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.filter = tab.dataset.filter;
      renderTable(state.modResults, state.filter);
    });
  });

  elements.downloadBtn.addEventListener('click', () => {
    if (state.zipBlob) triggerDownload(state.zipBlob, state.outputName);
  });

  elements.convertBtn.addEventListener('click', runConversion);
}

async function handleFile(file) {
  showNotice('');
  state.file = file;
  state.entries = [];
  state.detectedVersion = null;
  state.detectedLoader = null;
  state.zipBlob = null;

  elements.downloadBtn.disabled = true;
  elements.convertBtn.disabled = true;
  elements.resultsSection.classList.remove('active');

  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'rar') {
    showNotice('RAR arşivleri tarayıcı içinde açılamaz. Lütfen dosyayı .zip formatına çevirip tekrar yükleyin.');
    return;
  }
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    showNotice('Sadece .mrpack veya .zip dosyaları desteklenir.');
    return;
  }

  clearLog();
  log(`Dosya okunuyor: ${file.name}`);

  try {
    const parsed = await parseModpackArchive(file);
    state.entries = parsed.entries;
    state.detectedVersion = parsed.detectedVersion;
    state.detectedLoader = parsed.detectedLoader;

    if (parsed.detectedVersion) elements.currentVersion.value = parsed.detectedVersion;
    if (parsed.detectedLoader) elements.loaderSelect.value = parsed.detectedLoader;

    if (state.entries.length === 0) {
      showNotice('Arşiv içinde herhangi bir mod (.jar) bulunamadı.');
      return;
    }

    elements.infoName.textContent = file.name;
    elements.infoMods.textContent = `${state.entries.length} mod`;
    elements.infoDetected.textContent = state.detectedVersion
      ? `Algılanan: ${state.detectedVersion} (${state.detectedLoader || '?'})`
      : 'Sürüm manuel girilmeli';

    elements.fileInfo.classList.add('active');
    elements.convertBtn.disabled = false;
    log(`${state.entries.length} mod hazır.`);
  } catch (err) {
    log(`Hata: ${err.message}`);
    showNotice(`Dosya okunamadı: ${err.message}`);
  }
}

async function runConversion() {
  const curVer = elements.currentVersion.value.trim();
  const tgtVer = elements.targetVersion.value.trim();
  const loader = elements.loaderSelect.value;

  if (!curVer || !tgtVer) {
    showNotice('Lütfen hem mevcut sürümü hem de hedef sürümü girin.');
    return;
  }

  if (state.detectedVersion && state.detectedVersion !== curVer) {
    showNotice(`Uyarı: Modpack manifest sürümü (${state.detectedVersion}) girdiğiniz sürümle (${curVer}) uyuşmuyor. Devam ediliyor.`);
  } else {
    showNotice('');
  }

  elements.convertBtn.disabled = true;
  elements.downloadBtn.disabled = true;
  state.modResults = [];
  elements.resultsSection.classList.add('active');
  elements.logDetails.open = true;

  try {
    // 1. SHA-1 Hashing
    setProgress(0, state.entries.length, 'SHA-1 hash değerleri hesaplanıyor...');
    for (let i = 0; i < state.entries.length; i++) {
      const entry = state.entries[i];
      if (!entry.sha1 && entry.fileObj) {
        const buf = await entry.fileObj.async('arraybuffer');
        entry.sha1 = await sha1Hex(buf);
      }
      if ((i + 1) % 5 === 0 || i === state.entries.length - 1) {
        setProgress(i + 1, state.entries.length, `Hash hesaplandı (${i + 1}/${state.entries.length})`);
      }
    }

    // 2. Bulk Modrinth Lookup
    const hashes = state.entries.map(e => e.sha1).filter(Boolean);
    log(`Modrinth API v2 üzerinden ${hashes.length} hash sorgulanıyor...`);
    const versionMap = await resolveHashes(hashes);

    // 3. Download & Package
    const outZip = new JSZip();
    const modsFolder = outZip.folder('mods');
    const reportLines = [
      'Modpack Version Converter Raporu',
      `Kaynak Dosya : ${state.file.name}`,
      `Mevcut Sürüm : ${curVer}`,
      `Hedef Sürüm  : ${tgtVer}`,
      `Loader       : ${loader}`,
      `Tarih        : ${new Date().toLocaleString('tr-TR')}`,
      '----------------------------------------',
      '',
    ];

    let okCount = 0;
    let errCount = 0;

    for (let i = 0; i < state.entries.length; i++) {
      const entry = state.entries[i];
      setProgress(i + 1, state.entries.length, `İşleniyor: ${entry.name}`);

      const matchedVer = entry.sha1 ? versionMap[entry.sha1] : null;
      if (!matchedVer) {
        errCount++;
        state.modResults.push({ name: entry.name, status: 'err', detail: 'Modrinth hash eşleşmesi yok' });
        reportLines.push(`[YOK] ${entry.name} -> Modrinth üzerinde bulunamadı`);
        renderTable(state.modResults, state.filter);
        continue;
      }

      try {
        const versions = await getProjectVersions(matchedVer.project_id, loader, tgtVer);
        if (!versions.length) {
          errCount++;
          state.modResults.push({ name: entry.name, status: 'err', detail: `${tgtVer} (${loader}) sürümü yok` });
          reportLines.push(`[YOK] ${entry.name} (${matchedVer.project_id}) -> ${tgtVer} / ${loader} sürümü bulunamadı`);
          renderTable(state.modResults, state.filter);
          continue;
        }

        const primaryFile = versions[0].files.find(f => f.primary) || versions[0].files[0];
        const jarBlob = await downloadFileBlob(primaryFile.url);

        modsFolder.file(primaryFile.filename, jarBlob);
        okCount++;
        state.modResults.push({ name: entry.name, status: 'ok', detail: primaryFile.filename });
        reportLines.push(`[OK]  ${entry.name} -> ${primaryFile.filename}`);
      } catch (err) {
        errCount++;
        state.modResults.push({ name: entry.name, status: 'warn', detail: err.message });
        reportLines.push(`[HATA] ${entry.name} -> ${err.message}`);
      }

      renderTable(state.modResults, state.filter);
    }

    reportLines.push('');
    reportLines.push('----------------------------------------');
    reportLines.push(`Toplam: ${state.entries.length} | Dönüştürülen: ${okCount} | Bulunamayan/Hatalı: ${errCount}`);
    outZip.file(REPORT_FILENAME, reportLines.join('\n'));

    setProgress(state.entries.length, state.entries.length, 'ZIP paketi oluşturuluyor...');
    state.zipBlob = await outZip.generateAsync({ type: 'blob' });
    const baseName = state.file.name.replace(/\.(mrpack|zip)$/i, '');
    state.outputName = `${baseName}-${tgtVer}-${loader}.zip`;

    elements.downloadBtn.disabled = false;
    setProgress(state.entries.length, state.entries.length, `Tamamlandı — ${okCount} dönüştürüldü, ${errCount} eksik`);
    log(`Bitti. ${state.outputName} indirilmeye hazır.`);
  } catch (err) {
    log(`Kritik hata: ${err.message}`);
    showNotice(`İşlem başarısız: ${err.message}`);
  } finally {
    elements.convertBtn.disabled = false;
  }
}

bindEvents();
