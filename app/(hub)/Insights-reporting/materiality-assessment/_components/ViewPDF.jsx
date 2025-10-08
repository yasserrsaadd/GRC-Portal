// import { Viewer, Worker } from '@react-pdf-viewer/core';
// import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
// import { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { MdOutlineRemoveRedEye } from 'react-icons/md';
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import '@react-pdf-viewer/core/lib/styles/index.css';
// import '@react-pdf-viewer/default-layout/lib/styles/index.css';

// const ViewPDF = ({ pdfUrl, btnStyle, text, disabled }) => {
//   const { t } = useTranslation();
//   const defaultLayoutPluginInstance = defaultLayoutPlugin();
//   const [open, setOpen] = useState(false);

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button className={btnStyle} disabled={disabled}>
//           <span>{t(text)}</span>
//           <span>
//             <MdOutlineRemoveRedEye className="text-2xl ms-1" />
//           </span>
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="!max-w-none !w-[90vw] !h-[90vh] !max-h-none bg-white dark:bg-[#2d2d2d] p-2 m-0">
//         <DialogHeader className="pb-2">
//           <DialogTitle className="dark:text-white text-black text-lg">
//             View Report
//           </DialogTitle>
//         </DialogHeader>
//         <div className="flex-1 overflow-hidden h-full">
//           <div className="w-full h-[calc(99vh-80px)] overflow-auto rounded-md border">
//             <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
//               <Viewer
//                 fileUrl={pdfUrl}
//                 plugins={[defaultLayoutPluginInstance]}
//               />
//             </Worker>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ViewPDF;

export default function ViewPDF() {
  return (
    <div>ViewPDF</div>
  )
}
