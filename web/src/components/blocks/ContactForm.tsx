import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useFrappeCreateDoc, useFrappeGetDoc } from 'frappe-react-sdk';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';  // Import Card components

const ContactForm = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    message: ''
  });

  const [openDialog, setOpenDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { createDoc, isSubmitting } = useFrappeCreateDoc();
  const { data: settings, error: settingsError } = useFrappeGetDoc('Contact Us Settings', 'Contact Us Settings');
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (fieldname: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldname]: value }));
    if (fieldname === 'email') {
      setErrorMessage(validateEmail(value) ? "" : "Please enter a valid email address");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    try {
      await createDoc('Contact Form', formData);
      setFormData({
        full_name: '',
        email: '',
        message: ''
      });
      setOpenDialog(true); // Open dialog after submission
    } catch (error) {
      console.error('Error submitting contact form:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  if (settingsError) return <div>Error loading Contact Us Settings</div>;

  return (
    <>
    
      <Card className="max-w-lg mx-auto shadow-lg rounded-lg custom-gradient">
        <CardHeader>
         
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {settings && (
              <>
                <h1 className="text-xl font-bold">{settings.heading}</h1>
                <div
                  dangerouslySetInnerHTML={{ __html: settings.introduction }}
                  className="prose"
                />
              </>
            )}

            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={formData.full_name}
                onChange={(e) => handleInputChange('full_name', e.target.value)}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Your email"
                type="email"
                required
              />
              {errorMessage && <p className="text-red-600">{errorMessage}</p>}
            </div>

            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Your message"
                required
              />
            </div>

            <Button type="submit" disabled={isSubmitting || !!errorMessage} className="w-full">
              {isSubmitting ? 'Sending...' : 'Submit'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Thank You Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="text-center">
          <DialogHeader>
            <DialogTitle>Thank You!</DialogTitle>
            <DialogDescription>
              Your message has been successfully sent. We will respond as soon as possible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="primary" onClick={() => navigate('/')}>Go to Home</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ContactForm;
