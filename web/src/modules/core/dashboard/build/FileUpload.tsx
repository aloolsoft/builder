import React from 'react';
import { Input } from '@/components/ui/input';
import { useFrappeFileUpload } from 'frappe-react-sdk';
import { toast } from 'react-hot-toast';

interface FileUploadProps {
  fieldname: string;
  onFileUpload: (url: string) => void;
  accept?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ fieldname, onFileUpload, accept }) => {
  const { upload } = useFrappeFileUpload();
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const uploadedFile = await upload(file, {});
        onFileUpload(uploadedFile.file_url);
        toast.success('File uploaded successfully.');
       
      } catch (error) {
        console.error('File upload failed', error);
        toast.error('File upload failed.');
      }
    }
  };

  return (
    <Input
      id={fieldname}
      type="file"
      onChange={handleFileChange}
      accept={accept}
       className='bg-accent'
    />
  );
};

export default FileUpload;
