import React, { useState } from 'react';
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { ArrowTag } from "./ui/arrowTag";
import { supabase } from '../pages/supabaseClient';
import { useTranslation } from '../utils/translations';
import GoogleMap from './GoogleMap';

export function ContactSection({ language = 'FR' }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { t } = useTranslation(language);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    console.log('Envoi du message:', formData);
    try {
      // Préparer les données pour insertion directe dans Supabase
      const contactData = {
        name: `${formData.firstName} ${formData.lastName}`.substring(0, 100),
        email: formData.email.substring(0, 255),
        phone: formData.phone?.substring(0, 20) || null,
        company: formData.company?.substring(0, 100) || null,
        subject: 'Nouveau message depuis le site web'.substring(0, 255),
        message: formData.message,
        source: 'Site web - LinkAfrica'.substring(0, 100)
      };

      // Validation des champs requis
      if (!contactData.name || !contactData.email || !contactData.message) {
        throw new Error('Les champs nom, email et message sont obligatoires');
      }

      console.log('Données à insérer:', contactData);

      // Vérifier l'état d'authentification
      const { data: { session } } = await supabase.auth.getSession();
      console.log('Session actuelle:', session);

      // Insertion directe dans Supabase
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([contactData]);

      if (error) {
        console.error('Erreur Supabase:', error);
        throw new Error(`Erreur base de données: ${error.message}`);
      }

      console.log('Message envoyé avec succès:', data);
      setSubmitStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });

    } catch (error) {
      console.error('Erreur:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div id="contact" className="py-20 bg-neutral-50 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl special1 font-bold text-foreground mb-6">
                {t('contactTitle')}
              </h2>
              <p className=" text-foreground text-lg">
                {t('contactSubtitle')}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-foreground mb-1">{t('contactPhone')}</h3>
                <p className="text-muted-foreground">+221 33 123 45 67</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">{t('contactEmail')}</h3>
                <p className="text-muted-foreground">dakar@linkafrica.com</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">{t('contactOffice')}</h3>
                <p className="text-muted-foreground">
                  {t('contactAddress').split('\n').map((line, index) => (
                    <React.Fragment key={index}>
                      {line}
                      {index < t('contactAddress').split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>





          {/* Right Column - Form */}
          <div className="bg-card with-left-bar shadow-md  p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">{t('contactFormTitle')}</h3>
              <p className="text-muted-foreground">
                {t('contactFormSubtitle')}
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    {t('firstName')}
                  </label>
                  <Input 
                    className="shadow-sm" 
                    placeholder={t('firstName')} 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium select-none text-foreground mb-2 block">
                    {t('lastName')}
                  </label>
                  <Input
                    className="shadow-sm"
                    placeholder={t('lastName')}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium select-none  text-foreground mb-2 block">
                  {t('email')}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder="votre.email@entreprise.com"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t('phone')}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder="+221 XX XX XX XX"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t('company')}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder={language === 'FR' ? 'Nom de votre entreprise' : 'Your company name'}
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t('message')}
                </label>
                <Textarea
                  placeholder={language === 'FR' ? 'Décrivez votre projet ou vos besoins...' : 'Describe your project or needs...'}
                  className="min-h-[120px] resize-none shadow-sm"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                  {t('successMessage')}
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                  {t('errorMessage')}
                </div>
              )}

              <div className="flex justify-center items-center">
                <ArrowTag 
                type="submit"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-auto backdrop-blur-md select-none text-black hover:bg-green-800 hover:text-white">

                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full select-none h-5 w-5 border-b-2 border-current mr-3"></div>
                      {t('sending')}
                    </>
                  ) : (
                    t('sendMessage')
                  )}
                </ArrowTag>
              </div>


            </form>
          </div>
        </div>
        <div className="mt-16">
          <GoogleMap 
            latitude={6.148250}
            longitude={1.207583}
            className="w-full h-96 rounded-md"
          />
        </div>
      </div>
    </div>
  );
};


