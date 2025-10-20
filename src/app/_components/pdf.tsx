'use client';
import { DownloadOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Flex } from 'antd';
import { useEffect, useState } from 'react';
import { Document, Page } from 'react-pdf';
import { pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.mjs';

const PDFViewer = ({ pdfLink }: { pdfLink: string | undefined }) => {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const render = async () => {
    setIsLoading(true);
    const loadingTask = pdfjs.getDocument(pdfLink);

    try {
      const pdf = await loadingTask.promise;
      setTotalPages(pdf.numPages);
      setNumPages(pdf.numPages);
      setPageNumber(1);
    } catch (error) {
      console.error('Error rendering PDF:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!pdfLink) return;
  };

  const handlePrint = async () => {
    if (!pdfLink) return;
    try {
      const response = await fetch(pdfLink);
      const blob = await response.blob();

      const blobUrl = URL.createObjectURL(blob);
      const printWindow = window.open(blobUrl, '_blank');
      if (!printWindow) {
        throw new Error('Failed to open print window');
      }
      printWindow.onload = () => {
        printWindow.print();
        printWindow.onafterprint = () => {
          URL.revokeObjectURL(blobUrl);
          printWindow.close();
        };
      };
    } catch (error) {
      console.error('Error printing PDF:', error);
    }
  };

  useEffect(() => {
    render();
  }, [pdfLink]);

  return (
    <Flex vertical gap={10}>
      <Flex justify="end" align="center" gap={10}>
        <Button
          icon={<DownloadOutlined />}
          title="Download File"
          onClick={handleDownload}
          hidden
        />
        <Button
          icon={<PrinterOutlined />}
          title="Print File"
          onClick={handlePrint}
        />
      </Flex>
      <Document file={pdfLink}>
        <Page
          pageNumber={pageNumber}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>
      <Flex justify="space-evenly" align="center" style={{ marginTop: '10px' }}>
        <Button
          type="primary"
          disabled={pageNumber <= 1}
          onClick={() => setPageNumber(pageNumber - 1)}
        >
          Previous
        </Button>
        <p>
          Page {pageNumber} of {numPages}
        </p>
        <Button
          type="primary"
          disabled={pageNumber >= totalPages}
          onClick={() => setPageNumber(pageNumber + 1)}
        >
          Next
        </Button>
      </Flex>
    </Flex>
  );
};

export default PDFViewer;
