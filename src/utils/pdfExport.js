import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Safely inlines all images in the container to base64 data URLs.
 * If an external image cannot be loaded via CORS, it is replaced with an in-memory
 * SVG data URI so html2canvas NEVER taints the canvas element.
 */
async function inlineImages(container) {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.src || img.src.startsWith('data:')) return;
      try {
        const dataUrl = await new Promise((resolve) => {
          const testImg = new Image();
          testImg.crossOrigin = 'anonymous';
          testImg.onload = () => {
            try {
              const canvas = document.createElement('canvas');
              canvas.width = testImg.naturalWidth || 200;
              canvas.height = testImg.naturalHeight || 200;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(testImg, 0, 0);
              resolve(canvas.toDataURL('image/jpeg', 0.95));
            } catch {
              resolve(null);
            }
          };
          testImg.onerror = () => resolve(null);
          testImg.src = img.src;
          setTimeout(() => resolve(null), 2000);
        });

        if (dataUrl) {
          img.src = dataUrl;
        } else {
          // Safe SVG avatar fallback to prevent canvas tainting
          img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%23e2e8f0"/><path d="M50 48a16 16 0 1 0 0-32 16 16 0 0 0 0 32zm0 8c-18 0-34 10-34 24v4h68v-4c0-14-16-24-34-24z" fill="%2394a3b8"/></svg>';
        }
      } catch (err) {
        img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%23e2e8f0"/></svg>';
      }
    })
  );
}

/**
 * Export resume canvas directly into a pristine standard A4 PDF file (210mm x 297mm).
 * Guaranteed direct file download without opening print dialog.
 */
export async function exportResumeToPdf(
  elementId = 'resume-print-area',
  fileName = 'DeepGya_Resume.pdf',
  expectedPages = 1,
  onProgress
) {
  let tempContainer = null;
  try {
    if (onProgress) onProgress('preparing');

    // Wait for all web fonts to load
    if (document.fonts) {
      await document.fonts.ready;
    }

    const sourceElement = document.getElementById(elementId);
    if (!sourceElement) {
      console.error("Resume element not found.");
      return false;
    }

    // 1. Create a dedicated clone rendered on-screen with zero opacity (prevents html2canvas negative coordinate bugs)
    tempContainer = sourceElement.cloneNode(true);
    tempContainer.id = 'resume-pdf-temp-clone';
    tempContainer.style.position = 'fixed';
    tempContainer.style.left = '0';
    tempContainer.style.top = '0';
    tempContainer.style.width = '794px'; // 210mm at 96 DPI
    tempContainer.style.transform = 'none';
    tempContainer.style.margin = '0';
    tempContainer.style.boxShadow = 'none';
    tempContainer.style.border = 'none';
    tempContainer.style.zIndex = '-99999';
    tempContainer.style.opacity = '0';
    tempContainer.style.pointerEvents = 'none';
    tempContainer.style.backgroundColor = '#ffffff';

    // Remove preview markers and boundary buttons
    tempContainer.querySelectorAll('.no-print').forEach((el) => el.remove());

    document.body.appendChild(tempContainer);

    // Pre-inline images to guarantee canvas is never tainted
    await inlineImages(tempContainer);

    if (onProgress) onProgress('rendering');

    // 2. Render canvas at high-res 2x scale with allowTaint: false (guarantees toDataURL always succeeds)
    const canvas = await html2canvas(tempContainer, {
      scale: 2.0,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: '#ffffff',
      width: 794,
      windowWidth: 794,
      scrollX: 0,
      scrollY: 0
    });

    if (onProgress) onProgress('generating');

    // 3. Create jsPDF in standard A4 portrait format (210mm x 297mm)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = 210; // mm
    const pdfHeight = 297; // mm
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Convert pixel height to mm
    const imgHeightInMm = (canvasHeight * pdfWidth) / canvasWidth;

    // Calculate total pages (minimum 1, or expectedPages)
    const totalPages = expectedPages > 0
      ? expectedPages
      : Math.max(1, Math.round(imgHeightInMm / pdfHeight));

    // Convert canvas to image data safely
    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    for (let p = 0; p < totalPages; p++) {
      if (p > 0) {
        pdf.addPage('a4', 'portrait');
      }

      const yOffset = -(p * pdfHeight);

      pdf.addImage(
        imgData,
        'JPEG',
        0,
        yOffset,
        pdfWidth,
        imgHeightInMm,
        undefined,
        'FAST'
      );
    }

    if (onProgress) onProgress('saving');

    // 4. Trigger direct browser file download (never opens print dialog)
    const blob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    }, 1500);

    return true;
  } catch (err) {
    console.error("Direct canvas PDF generation error:", err);
    alert("Could not generate direct PDF. Please ensure all content is loaded and try again.");
    return false;
  } finally {
    if (tempContainer && tempContainer.parentNode) {
      tempContainer.parentNode.removeChild(tempContainer);
    }
  }
}
